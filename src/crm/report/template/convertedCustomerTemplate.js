import { useState } from "react";
import { Panel } from "primereact/panel";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Link } from "react-router-dom";

export default function ConvertedCustomerPanel(props) {
  const { header, data } = props;
  const [collapsed, setCollapsed] = useState(true);

  const customerLinkTemplate = (rowData) => {
    return (
      <>
        <Link
          to={{
            pathname: `/customer/${rowData.id}`,
          }}
        >
          {rowData.customer}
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
            field="customer"
            header="Customer Name"
            body={customerLinkTemplate}
            sortable
          ></Column>
          <Column field="contact_email" header="Email" sortable></Column>
          <Column field="website" header="Website" sortable></Column>
        </DataTable>
      )}
    </Panel>
  );
}
