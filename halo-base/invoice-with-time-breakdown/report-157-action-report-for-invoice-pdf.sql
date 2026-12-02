-- Halo Report Center report 157: "Action report for invoice pdf"
-- Embedded on page 2 of "Invoice with Time Breakdown" as $REPORT157DATA.
-- $InvoiceId is substituted by Halo with the invoice being rendered.
select *,
RIGHT('0' + CAST (FLOOR(COALESCE ([Time], 0) / 60) AS VARCHAR (8)), 2) + ':' +
RIGHT('0' + CAST (FLOOR(COALESCE ([Time], 0) % 60) AS VARCHAR (2)), 2) + ':' +
RIGHT('0' + CAST (FLOOR(([Time]* 60) % 60) AS VARCHAR (2)), 2) as [Time Spent]
from (
select
faults.faultid as [Ticket ID],
whe_ as [Date],
uname as [Technician],
category2 as [Category],
substring(note,0,200) as [Note],
cast(isnull(timetaken,0)+isnull(timetakenadjusted,0) as decimal) as [Time]
from faults
join actions on actions.faultid=faults.faultid
join uname on unum=whoagentid
where actioninvoicenumber=$InvoiceId)n
