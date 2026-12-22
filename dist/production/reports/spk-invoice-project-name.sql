/* SPK Invoice - Project Name
   Prints the project name as the group row at the top of the line table (the "Project" column on today's invoices).
   Same source as the Project line in Header Facts: linked ticket/project summary, else invoice Reference. */
select coalesce(nullif(f.symptom, ''), nullif(ih.IHReference, '')) as [Project]
from invoiceheader ih
left join faults f on f.faultid = ih.IHFaultid
where ih.IHid = $InvoiceId
  and coalesce(nullif(f.symptom, ''), nullif(ih.IHReference, '')) is not null
