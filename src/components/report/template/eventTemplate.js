import { useState } from "react";
import { Panel } from "primereact/panel";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Link } from "react-router-dom";

export default function EventPanel(props) {
  const { header, data } = props;
  const [collapsed, setCollapsed] = useState(true);

  const eventLinkTemplate = (rowData) => {
    return (
      <>
        <Link
          to={{
            pathname: `/event/${rowData.id}`,
          }}
        >
          {rowData.customer_name_value}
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
            field="customer_name_value"
            header="Customer Name"
            body={eventLinkTemplate}
            sortable
          ></Column>
          <Column field="contact_name" header="Contact Name" sortable></Column>
          <Column
            field="organization_type"
            header="Organization Type"
            sortable
          ></Column>
          <Column
            field="priority_type"
            header="Priority Type"
            sortable
          ></Column>
          <Column field="start_date" header="Start Date" sortable></Column>
          <Column field="start_time" header="Start Time" sortable></Column>
        </DataTable>
      )}
    </Panel>
  );
}
