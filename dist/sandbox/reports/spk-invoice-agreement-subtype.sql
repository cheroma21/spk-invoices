/* SPK Invoice - Agreement Subtype
   Prints the invoice's agreement (contract) subtype, e.g. "Managed Service Desk", in the first column of the
   line table on the SPK - Recurring template.
   Agreement: the invoice header's contract, else the first line's contract.
   Subtype names are Halo lookup list 76 (Configuration > Contracts > Agreement Subtypes). */
select top 1 l.fvalue as [Agreement Subtype]
from invoiceheader ih
outer apply (select top 1 d.IDCHID from invoicedetail d where d.IDIHid = ih.IHid and d.IDCHID > 0 order by d.IDSeq) dl
join contractheader ch on ch.CHid = case when ih.IHchid > 0 then ih.IHchid else dl.IDCHID end
join lookup l on l.fid = 76 and l.fcode = ch.chsubtype
where ih.IHid = $InvoiceId
