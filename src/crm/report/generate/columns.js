export const inquiryColumns = [
  { field: "inquiries.irr_no", header: "Inquiry No" },
  { field: "inquiries.types", header: "Types" },
  { field: "inquiries.owner", header: "Responsible" },
  { field: "inquiries.customername", header: "Customer Name" },
  { field: "inquiries.contactperson", header: "Contact Person" },
  { field: "inquiries.customeremail_id", header: "Contact Email" },
  { field: "inquiries.country_name", header: "Region" },
  { field: "inquiries.dateofinquiry", header: "Date of Inquiry" },
  { field: "inquiries.targetdate", header: "Target Date" },
  {
    field: "inquiries.briefinquirydescription",
    header: "Brief Inquiry Description",
  },
];

export const customerColumns = [
  { field: "customer.current_stage", header: "Current Stage" },
  { field: "customer.outcome", header: "Outcome" },
  { field: "customer.remarks", header: "Remarks" },
];

export const customerPOColumns = [
  { field: "customer_po.currency", header: "Currency" },
  { field: "customer_po.po_no", header: "Po Reference No" },
  { field: "customer_po.po_confirm_date", header: "Po Generated on" },
];
