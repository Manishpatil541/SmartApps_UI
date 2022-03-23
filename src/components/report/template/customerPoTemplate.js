import { useState } from "react";
import { Panel } from "primereact/panel";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Link } from "react-router-dom";

export default function CustomerPoTemplate(props) {
  const { header, data } = props;
  const [collapsed, setCollapsed] = useState(true);

  const customerPoLinkTemplate = (rowData) => {
    return (
      <>
        <Link
          to={{
            pathname: `/customerpo/${rowData.id}`,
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
            field="customername"
            header="Customer Name"
            body={customerPoLinkTemplate}
            sortable
          ></Column>
          <Column
            field="po_confirm_date"
            header="Confirm Date"
            sortable
          ></Column>
          <Column
            field="quotation_date"
            header="Quotation Date"
            sortable
          ></Column>
        </DataTable>
      )}
    </Panel>
  );
}
