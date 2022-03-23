import { useState } from "react";
import { Panel } from "primereact/panel";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

import moment from "moment";

export default function PlanAheadTemplate({ header, data }) {
  const [collapsed, setCollapsed] = useState(true);

  const modifiedOnBody = (rowData) => {
    return <>{moment(rowData.modified_on).format("YYYY-MM-DD")}</>;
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
        <DataTable value={data} sortField="modified_on" sortOrder={-1}>
          <Column
            field="customer_name"
            header="Customer Name"
            sortable
          ></Column>
          <Column field="industry" header="Industry" sortable></Column>
          <Column field="country" header="Country" sortable></Column>
          <Column
            field="modified_on"
            header="Completed On"
            body={modifiedOnBody}
            sortable
          ></Column>
        </DataTable>
      )}
    </Panel>
  );
}
