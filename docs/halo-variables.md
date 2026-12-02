# Halo Invoice Template Variables

Halo's variable list for invoice PDF templates, as supplied in Dec 2026, grouped as Halo groups them.
Date variables accept a format: `$INVOICEDATE{MM/dd/yyyy}`.

## PDF Templates
- `$DETAILSTABLE`: the entire line table, without the `<table>` element
- `$DETAILSTABLEHEADER`: the table's column header row
- `$DETAILSTABLEHEADERNONRECURRING`: the header row without recurring-item columns
- `$INVOICELINES`: prints the invoice lines (PDF templates only)
- `$PAGEBREAK`: forces a new page

## Invoices
- `$INVOICEID`: the Invoice's ID. `$INVOICETYPEID`: ID per document type. `$RECURRINGINVOICEID`: Recurring Invoice display ID
- `$INVOICEDATE{}`: created date. `$INVDATESENT{}`: sent date. `$DUEDATE`: due date
- `$CUSTOMERPONUMBER`: Customer PO. `$ORDERNUMBER`: Order Number. `$REFERENCE`: Invoice Reference. `$THIRDPARTYINVOICENUMBER`: third-party invoice number
- `$INVOICENOTE`: notes on the order. `$INVOICEINTERNALNOTE`: internal notes
- `$INVOICESUBTOTAL`: total excluding tax. `$INVOICETAXTOTAL`: total tax. `$INVOICETOTAL`: total including tax. `$INVOICETOTALNOCURRENCY` / `$INVOICETOTALNUMBER`: total with no currency symbol or separators
- `$INVOICEDISCOUNTPERCENT`, `$INVOICEDISCOUNTTOTAL`: discounts
- `$INVOICEPAIDTOTAL`: total paid. `$CREDITTOTAL`: total credited. `$INVOICEPAIDANDCREDITTOTAL`: paid plus credits. `$INVOICEDUETOTAL`: total due
- `$INVOICEPAIDSTATUS`, `$INVOICEPAIDSTATUSID`: payment status
- `$TAXBREAKDOWN`: per-tax breakdown, for the sub-totals area
- `$CURRENCY_CODE`, `$CURRENCY_SYMBOL`, `$CONVERSIONRATE`
- `$INVOICESITE`: the invoice's site. `$FAULTID`: linked ticket ID
- `$ORIGINALCUSTOMERINVOICEADDRESS`, `$ORIGINALCUSTOMERDELIVERYADDRESS`
- `$GENERICINVOICEURL`, `$XEROINVOICEURL`, `$PAYMENTMETHOD`
- XML templates only: `$INVOICEXMLLINES`, `$INVOICE_PERRATE_SUBTOTAL`, `$INVOICE_PERRATE_TAXTOTAL`, `$TAXXMLDETAIL`

## Invoice Lines (inside line rows / detail columns)
- Identity and order: `$ID`, `$ITEM_ID`, `$SEQUENCE`, `$SEQUENCEID`, `$ITEM_GROUP`, `$NOMINALCODE`, `$INTERNAL_REF`, `$EXTERNAL_REF`
- Text: `$NAME` (item name/description), `$DESCRIPTION` (long description), `$CHARGERATEDESC` (charge rate description; Halo's own label for it says "Invoice ID"), `$ACTIONNOTE`, `$ACTIONDATE`
- Quantity and price: `$QUANTITY`, `$PRICE`, `$BASEPRICE`, `$NETAMOUNT` (unit price + unit tax), `$TAX`, `$DISCOUNT`, `$DISCOUNT_PERCENTAGE`
- Line totals: `$SUM_PRICE` (excluding tax), `$SUM_TAX`, `$SUM_DISCOUNT`, `$SUM_NETAMOUNT` (total to pay for the line)
- Tax: `$TAXRATE`, `$TAXDESCRIPTION`, `$TAXCATEGORYCODE`
- Periods: `$STARTDATE`, `$ENDDATE`, `$PERIODSTARTDATE`, `$PERIODENDDATE`, `$PREVIOUSPERIODSTARTDATE`, `$PREVIOUSPERIODENDDATE`, `$NEXTPERIODSTARTDATE`, `$NEXTPERIODENDDATE`, `$PRORATADATE`
- Assets: `$ASSETTAG`, `$ASSETTYPE`, `$ASSETSITE`, `$ASSETVALUE`, `$SALESDESCRIPTION`, `$PURCHASEDESCRIPTION`
- Azure/CSP: `$AZURENAME`, `$AZURESUBSCRIPTIONID`, `$AZURERESOURCEGROUP`, `$AZURERESERVEDINSTANCE`, `$AZUREENTITLEMENTID`, `$AZUREENTITLEMENTNAME`
- `$INVOICEFORCUSTOMER`: client the invoice was created on behalf of

## Client details
- `$AREA`: client name. `$AREASITE`: client and site name. `$TOPLEVELNAME`: top level. `$CLIENT_ID`, `$CLIENT_REFERENCE`, `$CLIENT_TAX_NUMBER`
- `$INVOICENUMBER`: invoice number
- `$ACCOUNTSEMAILADDRESS`, `$ACCOUNTSFIRSTNAME`, `$ACCOUNTSLASTNAME`: client's accounts contact
- `$PRIMARYAGENT`, `$SECONDARYAGENT`, `$THIRDPARTYCUSTOMERNAME`
- `$TOTALAMOUNTDUE`: amount due across all of the client's invoices

## Site details
- Invoice address: `$INVOICEADDRESS1`–`$INVOICEADDRESS4`, `$INVOICEPOSTCODE`
- Delivery address: `$DELIVERYADDRESS1`–`$DELIVERYADDRESS4`, `$DELIVERYPOSTCODE`
- `$SITE`, `$SITEPHONENUMBER`, `$ACCOUNTNUMBER`, `$COUNTRY`, `$COUNTRYCODE1`, `$COUNTRYCODE2`, `$REGION`, `$SITETIMEZONENAME`, `$SITETIMEZONEOFFSET`

## User details
- `$USERNAME`, `$TITLE`, `$MIDDLENAME`, `$PREFERREDNAME`, `$NETWORKLOGIN`
- `$INVADDRESS`: invoice address as one variable. `$USERADDRESS`: the end user's primary address
- `$USEREMAILADDRESS`, `$USEREMAILADDRESS2`, `$USEREMAILADDRESS3`, `$USERPHONENUMBER`
- `$USEROTHER1`–`$USEROTHER5`

## Organization (Sparkhound)
- `$ORNAME`, `$ORADDRESS` (full), `$ORADDRESS1`–`$ORADDRESS4`, `$ORADDRESS5` (ZIP), `$ORPHONE`, `$OREMAIL`, `$ORWEBSITE`, `$ORTAXNUMBER`
- `$ORLOGO`, `$ORLOGOSRC` (logo URL), `$ORCOLOUR`, `$ORTEXTCOLOUR`
- `$ORBANKDETAILS1`–`$ORBANKDETAILS5` (Halo's own labels for 2–5 look mislabelled)
- `$ACCOUNTMANAGER`, `$ACCOUNTMANAGEREMAIL`, `$ACCOUNTMANAGERFIRSTNAME`, `$ACCOUNTMANAGERLASTNAME`, `$ACCOUNTMANAGERPHONE`, `$ACCOUNTMANAGERTITLE`
- `$LINKTOWEBAPP`

## Not in the list (to resolve during the build)
- No "project name" variable. Candidates: `$REFERENCE`, `$ORDERNUMBER`, or a line-level field.
- No payment-terms variable. Candidates: derive it from `$DUEDATE`, or use a client custom field.
- No conditional / show-if syntax. Hiding Customer PO or "payments to date" when empty may need CSS tricks or a report.
