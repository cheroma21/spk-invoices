/* SPK Invoice - Header Facts
   Prints the Terms / Project / Customer PO lines under Invoice # and Date.
   Halo has no template variables for payment terms or project name, and no way to hide an empty
   Customer PO, so this report supplies them. A row that doesn't apply returns nothing and prints nothing.
   Terms: the QBO term name if synced, otherwise derived from due date minus invoice date.
   Project: the linked ticket/project summary, falling back to the invoice Reference field.
   Halo substitutes $InvoiceId with the invoice being rendered. */
select [Label], [Value] from (
  select 1 as [s], 'Terms:' as [Label],
         coalesce(nullif(ih.IHQBOTermName, ''),
                  case when ih.IHDue_Date is null or datediff(day, ih.IHInvoice_Date, ih.IHDue_Date) <= 0 then 'Due on Receipt'
                       else 'Net ' + cast(datediff(day, ih.IHInvoice_Date, ih.IHDue_Date) as varchar(5)) end) as [Value]
  from invoiceheader ih
  where ih.IHid = $InvoiceId
  union all
  select 2, 'Project:', coalesce(nullif(f.symptom, ''), nullif(ih.IHReference, ''))
  from invoiceheader ih
  left join faults f on f.faultid = ih.IHFaultid
  where ih.IHid = $InvoiceId
    and coalesce(nullif(f.symptom, ''), nullif(ih.IHReference, '')) is not null
  union all
  select 3, 'Customer PO:', ih.IHCust_Order_Number
  from invoiceheader ih
  where ih.IHid = $InvoiceId
    and nullif(ltrim(rtrim(ih.IHCust_Order_Number)), '') is not null
) x
