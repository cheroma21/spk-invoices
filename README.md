# SPK Invoices: Halo invoice templates

Sparkhound-branded HaloPSA invoice PDF templates, replacing the NetSuite / SuiteProjectsPro invoice layouts.
Everything that gets pasted into Halo lives here. No real customer or invoice data: preview samples are fictional.

## Layout

| Path | What it is |
|---|---|
| `shared/brand.css` | Shared Sparkhound styles, inlined into every template |
| `shared/footer.html` | Shared footer (website, phone, AR email, page X of Y) |
| `shared/partials/` | Shared HTML blocks (e.g. To / From) |
| `config.json` | Remit-to block, footer text, and the Halo id of each shared report |
| `reports/*.sql` | Shared Report Center reports that fill gaps in Halo's variables (terms, project, period banner, conditional PO and payments) |
| `templates/<name>/` | Template source: `page-N.html` plus `template.json` (Halo settings, detail columns, row HTML) |
| `dist/<name>/` | **Paste-ready output** for Halo, with `SETUP.md` step-by-step. Generated, don't edit |
| `preview/samples/` | Fictional data for previews |
| `halo-base/` | Unmodified stock Halo templates we started from |
| `docs/halo-variables.md` | Halo's invoice variable list |

## Templates

| # | Template | Status |
|---|---|---|
| 1 | Fixed / Milestone / Recurring | Built: ready for test in Halo |
| 2 | Resale (incl. Sublease) | Not started |
| 3 | T&M Detailed | Not started |
| 4 | LA Division of Admin | Not started |
| 5 | T&M Summarized | Not started |

## Workflow

```bash
node tools/build.js                      # regenerate dist/ for all templates
node tools/preview.js <template> [sample] # render preview/out/<sample>.pdf with fictional data
```

To load a template into Halo, follow `dist/<template>/SETUP.md`. The first time, create the shared reports in Report Center, put their ids in `config.json`, and rebuild so the page HTML references the real `$REPORT<id>DATA`.

## Go-live checklist (Halo configuration)

- [ ] Halo's home currency is **GBP (£)**. Switch it to USD, or every invoice total prints in pounds.
- [ ] Currency display: today's project invoices show `US$1,234.56`. Confirm how Halo prints `$INVOICETOTAL` once USD is set.
- [ ] Organisation logo (`$ORLOGOSRC`) is the Sparkhound logo.
- [ ] Invoice numbering set to auto-generate from go-live (so numbers don't overlap NetSuite).
- [ ] Shared reports created and ids set in `config.json`.
