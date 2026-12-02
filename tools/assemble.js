// Assembles a template's page HTML from its source plus the shared pieces.
// Tokens in template sources:
//   {{CSS}}                 -> shared/brand.css
//   {{PARTIAL:<name>}}      -> shared/partials/<name>.html
//   {{REMIT_BLOCK}}         -> config.remitBlock, one <div> per line
//   {{REMIT_ADDRESS}}       -> config.remitAddress (address lines only), one <div> per line
//   {{REPORT:<slot>}}       -> whatever reportToken(slot) returns
//                              (build: $REPORT<id>DATA, preview: sample rows)
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

function loadConfig() {
  return JSON.parse(read('config.json'));
}

function loadTemplate(name) {
  const dir = path.join('templates', name);
  const def = JSON.parse(read(path.join(dir, 'template.json')));
  return { name, dir, def };
}

function assemble(source, config, reportToken) {
  let html = source;
  // Partials first, so their own tokens are expanded below.
  html = html.replace(/\{\{PARTIAL:([\w-]+)\}\}/g, (_, n) => read(path.join('shared', 'partials', `${n}.html`)).trim());
  html = html.replace(/\{\{CSS\}\}/g, read('shared/brand.css').trim());
  html = html.replace(/\{\{REMIT_ADDRESS\}\}/g, (config.remitAddress ?? []).map((l) => `<div>${l}</div>`).join("\n        "));
  html = html.replace(/\{\{REMIT_BLOCK\}\}/g, config.remitBlock.map((l) => `<div>${l}</div>`).join('\n      '));
  html = html.replace(/\{\{REPORT:(\w+)\}\}/g, (_, slot) => {
    if (!config.reports[slot]) throw new Error(`Unknown report slot "${slot}" (add it to config.json)`);
    return reportToken(slot);
  });
  const left = html.match(/\{\{[^}]+\}\}/g);
  if (left) throw new Error(`Unexpanded tokens: ${[...new Set(left)].join(', ')}`);
  return html;
}

function assembleFooter(config) {
  return read('shared/footer.html')
    .replace('{{FOOTER_TEXT}}', config.footer.text)
    .replace('{{PAGE_LABEL}}', config.footer.pageLabel)
    .trim();
}

module.exports = { ROOT, read, loadConfig, loadTemplate, assemble, assembleFooter };
