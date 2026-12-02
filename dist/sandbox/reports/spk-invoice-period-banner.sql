/* SPK Invoice - Period Banner
   Prints "<Month> <Year> Services" above the line items on invoices generated from a recurring invoice.
   Uses the billing period start if Halo set one, otherwise the invoice date.
   Returns nothing (no banner) on one-off invoices such as milestones. */
select datename(month, coalesce(ih.IHPeriodStartDate, ih.IHInvoice_Date)) + ' '
     + datename(year, coalesce(ih.IHPeriodStartDate, ih.IHInvoice_Date)) + ' Services' as [Period]
from invoiceheader ih
where ih.IHid = $InvoiceId
  and isnull(ih.IHrecurringInvoiceId, 0) > 0
