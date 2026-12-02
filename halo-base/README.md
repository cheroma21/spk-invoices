# Halo Base Invoice Templates

Unmodified copies of the two stock Halo invoice PDF templates our templates are built from, pulled from Halo's `/PdfTemplate` API in Dec 2026.
Reference only: don't edit these. Our templates live elsewhere in the repo.

## How a Halo invoice PDF template is put together

A template (`/PdfTemplate/{id}`, type 54 = invoice) has:

| Part | Where it is in Halo | Notes |
|---|---|---|
| Page settings | `orientation`, `margin` | Both bases: portrait (`0`), margin `10` |
| Header | `includeheader`, `headerishtml`, `headerhtml`, `headerheight` | Both bases: no header |
| Footer | `includefooter`, `footerishtml`, `footerhtml` or `footerl/c/r`, `footerheight` | Both bases: plain-text centre footer `{page} of {total-pages}`. Other templates in our Halo use HTML footers (e.g. "Formal Proposal") |
| Line-item columns | `detailcolumns[]` | Drive `$DETAILSTABLE` / `$DETAILSTABLEHEADER` / `$INVOICELINES`. Each has `sequence`, `sytemuse` (the line field), `title`, `textalign`, optional `html` |
| Pages | `pages[]` | Each page has `mainhtml` (full HTML document), `subhtml` (row template), `subhtml2` (alternate-row template), `subhtml3`, `istitlepage` |
| Reports | `reports[]` | Report Center reports embedded in page HTML as `$REPORT<id>DATA`. The report SQL receives `$InvoiceId` |

## 1. Basic Invoice Pdf (id 6): base for one-page templates

- Folder: `basic-invoice-pdf/`
- One page, "Invoice Details": `page-1-invoice-details.html`
- Line table: `<thead>$DETAILSTABLEHEADER</thead>` + `$INVOICELINES`
- Row templates:
  - `subhtml`: `<tr>$DETAILSLINE</tr>`
  - `subhtml2`: `<tr style="background-color:#fffaed">$DETAILSLINE</tr>`
- `colour`: `#0f1b31`, `pdf_media_type`: `0`
- Reports: none
- Detail columns:

| Seq | sytemuse | Title | Align |
|---|---|---|---|
| 1 | DESCRIPTION | Description | left |
| 2 | QUANTITY | Quantity | center |
| 3 | PRICE | Unit Price | right |
| 4 | TAX | Tax | right |
| 5 | SUM_NETAMOUNT | Price | right |

## 2. Invoice with Time Breakdown (id 13): base for two-page templates

- Folder: `invoice-with-time-breakdown/`
- Page 1, "Main Page": `page-1-main.html`. Line table: `<table class="styled-table">$DETAILSTABLE</table>`
- Page 2, "Time Breakdown": `page-2-time-breakdown.html`. Embeds `$REPORT157DATA` (time entries) and `$REPORT158DATA` (devices)
- Row templates (both pages):
  - `subhtml`: `<tr>$DETAILSLINE</tr>`
  - `subhtml2`: `<tr style="background-color:#ccc">$DETAILSLINE</tr>`
- `colour`: none, `pdf_media_type`: `1`
- Reports:
  - 157 "Action report for invoice pdf": `report-157-action-report-for-invoice-pdf.sql`. Time entries are matched to the invoice with `actions.actioninvoicenumber = $InvoiceId`
  - 158 "Device report for invoice pdf": `report-158-device-report-for-invoice-pdf.sql`
- Detail columns: the same five as Basic Invoice Pdf

## Things to note for our build

- Page 2 references `class="styled-table"` but only defines `.detail-table`, so the stock report table is unstyled.
- Report 157 truncates notes to 200 characters (`substring(note,0,200)`). Our LA Division of Admin layout prints full notes, so our report must not truncate.
- Both bases contain placeholder bank details. Our invoices print the remit-to PO box instead.
- Basic Invoice Pdf loads Google Fonts (Poppins). We're using Arial, so no external font is needed.
- The `$orBankDetails` / `$ORADDRESS` variables appear in mixed case in the stock HTML, so Halo variables are case-insensitive.
