# SPK Invoices: Halo invoice templates

Sparkhound-branded HaloPSA invoice PDF templates, replacing the NetSuite / SuiteProjectsPro invoice layouts.
Everything that gets pasted into Halo lives here. No real customer or invoice data: preview samples are fictional.

## Layout

| Path | What it is |
|---|---|
| `shared/brand.css` | Shared Sparkhound styles, inlined into every template |
| `shared/footer.html` | Shared footer (website, phone, AR email, page X of Y) |
| `shared/partials/` | Shared HTML blocks (e.g. To / From) |
| `config.json` | Remit-to block, footer text, and each shared report's Halo id per environment (sandbox / production) |
| `reports/*.sql` | Shared Report Center reports that fill gaps in Halo's variables (terms, project, period banner, conditional PO and payments) |
| `templates/<name>/` | Template source: `page-N.html` plus `template.json` (Halo settings, detail columns, row HTML) |
| `dist/<env>/` | **Paste-ready output** per Halo environment: `reports/*.sql` plus one folder per template with files named after the Halo template (e.g. `SPK - Software Resale - Main HTML.html`, `… - Halo Import.json` for Import from JSON, `… - SETUP.md`). Generated, don't edit |
| `halo-exports/<env>/` | Halo's own **Export to JSON** of templates as they work in that environment (reference snapshots) |
| `preview/samples/` | Fictional data for previews |
| `halo-base/` | Unmodified stock Halo templates we started from |
| `docs/halo-variables.md` | Halo's invoice variable list |

## Templates

| # | Template | Status |
|---|---|---|
| 1 | Fixed / Milestone / Recurring | Built: ready for test in Halo |
| 2 | Hardware Resale (incl. Sublease) | **Done: tested in sandbox.** No reports. Qty, Description, Unit Price, Amount |
| 2a | Software Resale | **Done: tested in sandbox (template id 31).** No reports. License Start / End split out of the line description by script |
| 1a | Recurring (managed services) | **Done: tested in sandbox.** No reports. Item column from `$CONTRACTSUBTYPE`; Terms, period banner, hidden empty rows and payment rows by script |
| 1b | Milestone | Built: ready for sandbox test. No reports. Project from `$CONTRACTREF` (falls back to Reference); Terms and payment rows by script |
| 4a | T&M Daily Summary (customer-specific) | **Done: tested in sandbox** (Phase still shows the project until a milestone variable is found). No reports. Page 1 Phase / Task summary, page 2 daily totals (all agents) by script |
| 4b | T&M Phase Detail (customer-specific) | Built, not tested in Halo. No reports. Page 1 Task summary (hours, rate, amount), page 2 time entries (task, date, notes, hours, rate, amount) under each Phase. Phase comes from an invoice custom field ($CFinvoicephase), since Halo has no milestone variable |
| 3 | T&M Detail with Notes (generic) | Built, not tested in Halo. No reports. One table: Task header, User row, then entries (date, notes, hours, total). User needs an Agent part in the Charge Rate description |
| 4 | LA Division of Admin | Covered by 4b (T&M Phase Detail) |
| 5 | T&M Summary (generic) | Built, not tested in Halo. No reports. One row per Task and User: hours, rate, total; no notes. User needs an Agent part in the Charge Rate description |

## Workflow

```bash
node tools/build.js --env sandbox        # regenerate dist/sandbox/ for all templates (default env)
node tools/build.js --env production     # same, for production, once sandbox testing passes
node tools/preview.js <template> [sample] # render preview/out/<sample>.pdf with fictional data
```

Templates are loaded into Halo by hand, sandbox first: follow `dist/sandbox/<template>/SETUP.md`. The first time, create the shared reports in that environment's Report Center, put their ids in `config.json` under that environment, and rebuild so the page HTML references the real `$REPORT<id>DATA`.

## Conventions (all templates)

- Quantity columns are centred, header and values: header `<th class="ctr">Qty</th>`, Halo detail column align `center`.
- The invoice's Reference field (`$REFERENCE`) is labelled **Reference**, never Project.

## Halo PDF findings (from sandbox testing)

- Halo's PDF renderer **runs JavaScript**. Plain ES5 inline scripts at the end of the page can rearrange or hide content.
- Line variables (e.g. `$SUM_PRICE`, `$STARTDATE`) work in the row HTML (Sub HTML). Custom detail columns print variables as literal text.
- `$CONTRACTSUBTYPE` prints the invoice's agreement subtype name (e.g. Managed Service Desk). Works in Main HTML, no report needed.
- Time-entry variables (`$ACTIONWHEN`, `$PARENT_SYMPTOM`, `$SYMPTOM`) are **not** filled on invoice lines in the PDF. Put them in the Charge Rate invoice description instead (Configuration → Billing → Charge Rates); that text becomes the line description, which a template script can read.
- `$PAGEBREAK` works in Main HTML and starts a new PDF page.
- Time must be **reviewed** (Ready for Invoicing → Awaiting Review → Review) before it can be invoiced.
- `$PERIODSTARTDATE` / `$PERIODENDDATE` are not recognised in invoice PDFs. Generated recurring invoices leave line Start/End dates empty and append the period to the description as `{M/d/yyyy - M/d/yyyy}`.
- Halo applies its Margin setting to the body only; the footer has its own inset. Page size defaults to A4 unless overridden (8.5 x 11).

The Halo MCP connection used during development points at production and is used read-only. Nothing is written to Halo from here.

## Go-live checklist (Halo configuration)

- [ ] Halo's home currency is **GBP (£)**. Switch it to USD, or every invoice total prints in pounds.
- [ ] Currency display: today's project invoices show `US$1,234.56`. Confirm how Halo prints `$INVOICETOTAL` once USD is set.
- [ ] Organisation logo (`$ORLOGOSRC`) is the Sparkhound logo.
- [ ] Invoice numbering set to auto-generate from go-live (so numbers don't overlap NetSuite).
- [ ] Shared reports created and ids set in `config.json`.
