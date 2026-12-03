#!/usr/bin/env node
// Renders a template to PDF (and a PNG of page 1) with fictional sample data, imitating Halo:
//   - $VARIABLES (and $VAR{format}) are replaced from the sample's "variables"
//   - $INVOICELINES repeats subhtml / subhtml2 (alternating) per line, with $DETAILSLINE -> one <td> per detail column
//   - report slots are rendered as a header row + data rows, the way Halo prints Report Center data
//   - the footer's {page} / {total-pages} become real page numbers
// Usage: node tools/preview.js <template-name> [sample-name]
// Output: preview/out/<sample-name>.pdf and .png (git-ignored)
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { ROOT, read, loadConfig, loadTemplate, assemble, assembleFooter } = require('./assemble');

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

(async () => {
  const [name, sampleName = name] = process.argv.slice(2);
  if (!name) throw new Error('Usage: node tools/preview.js <template-name> [sample-name]');
  const config = loadConfig();
  const { dir, def } = loadTemplate(name);
  const sample = JSON.parse(read(path.join('preview', 'samples', `${sampleName}.json`)));

  const reportToken = (slot) => {
    const r = sample.reports?.[slot];
    if (!r || !r.rows.length) return `<tr>${(r?.columns ?? ['Value']).map((c) => `<th>${esc(c)}</th>`).join('')}</tr>`;
    return `<tr>${r.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>` +
      r.rows.map((row) => `<tr>${row.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('');
  };

  const page = def.pages[0];
  let html = assemble(read(path.join(dir, page.source)), config, reportToken);

  const lines = sample.lines.map((cells, i) => {
    const tds = def.detailColumns.map((c, j) => `<td style="text-align:${c.align}">${esc(cells[j])}</td>`).join('');
    let row = (i % 2 === 0 ? page.subhtml : page.subhtml2).replace('$DETAILSLINE', tds);
    // Cells beyond the detail columns fill per-line variables used directly in the row HTML (sample.lineVars).
    (sample.lineVars ?? []).forEach((v, k) => {
      row = row.replace(new RegExp('\\$' + v + '(\\{[^}]*\\})?', 'g'), () => esc(cells[def.detailColumns.length + k]));
    });
    return row;
  }).join('\n');
  html = html.replace('$INVOICELINES', lines);

  const unknown = new Set();
  html = html.replace(/\$([A-Za-z_][A-Za-z0-9_]*)(\{[^}]*\})?/g, (m, v) => {
    const key = v.toUpperCase();
    // $PAGEBREAK is HTML that Halo inserts; every other sample value is plain text.
    if (key in sample.variables) return key === 'PAGEBREAK' ? sample.variables[key] : esc(sample.variables[key]);
    unknown.add(key);
    return m;
  });
  if (unknown.size) console.warn(`warning: no sample value for ${[...unknown].join(', ')}`);

  const footer = assembleFooter(config)
    .replace('{page}', '<span class="pageNumber"></span>')
    .replace('{total-pages}', '<span class="totalPages"></span>');

  const outDir = path.join(ROOT, 'preview', 'out');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, `${sampleName}.html`), html);

  const browser = await chromium.launch();
  const tab = await browser.newPage({ viewport: { width: 816, height: 1056 }, deviceScaleFactor: 2 });
  await tab.setContent(html, { waitUntil: 'networkidle' });
  await tab.pdf({
    path: path.join(outDir, `${sampleName}.pdf`),
    format: 'Letter',
    margin: { top: '0.14in', right: '0.14in', bottom: '0.9in', left: '0.14in' },
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: `<div style="width:100%; padding:0 0.53in; -webkit-print-color-adjust:exact;">${footer}</div>`,
    printBackground: true,
  });
  await tab.screenshot({ path: path.join(outDir, `${sampleName}.png`), fullPage: true });
  await browser.close();
  console.log(`preview/out/${sampleName}.pdf`);
})().catch((e) => { console.error(e.message); process.exit(1); });
