import { useState } from "react";
import { Panel } from "primereact/panel";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Link } from "react-router-dom";

export default function InquiryTemplate(props) {
  const { header, data } = props;
  const [collapsed, setCollapsed] = useState(true);

  const inquiryLinkTemplate = (rowData) => {
    return (
      <>
        <Link
          to={{
            pathname: `/inquiry/${rowData.id}`,
          }}
        >
          {rowData.customername}
        </Link>
      </>
    );
  };

  return (
    <Panel
      header={header}
      toggleable
      collapsed={collapsed}
      onCollapse={(e) => setCollapsed(false)}
    >
      {data === null ? (
        <p>No Data to Show</p>
      ) : (
        <DataTable value={data} sortMode="multiple">
          <Column
            field="customername"
            header="Customer Name"
            body={inquiryLinkTemplate}
            sortable
          ></Column>
          <Column field="types" header="Types" sortable></Column>
          <Column
            field="customeremail_id"
            header="Customer Email"
            sortable
          ></Column>
          <Column field="contactperson" header="Contact Name" sortable></Column>
          <Column field="dateofinquiry" header="Inquiry Date" sortable></Column>
        </DataTable>
      )}
    </Panel>
  );
}
