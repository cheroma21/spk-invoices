/* SPK Invoice - Payments To Date
   Prints "Total payments to date" and "Balance due" under the invoice total, only once a payment has been
   recorded (as on today's re-printed invoices). Returns nothing on an unpaid invoice.
   Amounts are formatted US$1,234.56 to match the SuiteProjectsPro-style layouts. */
select [Label], [Value] from (
  select 1 as [s], 'Total payments to date' as [Label], 'US' + format(isnull(ih.IHAmountPaid, 0), 'C', 'en-US') as [Value]
  from invoiceheader ih
  where ih.IHid = $InvoiceId and isnull(ih.IHAmountPaid, 0) > 0
  union all
  select 2, 'Balance due', 'US' + format(isnull(ih.IHAmountDue, 0), 'C', 'en-US')
  from invoiceheader ih
  where ih.IHid = $InvoiceId and isnull(ih.IHAmountPaid, 0) > 0
) x
