import { useState, useEffect, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { UserContext } from "../../../providers/UserProvider";

import CustomerService from "../service";
import { ToastContext } from "../../../providers/ToastProvider";
import { ApproveRejectCustomerButton, ChangeAssignedTo } from "../compare";

const customerService = new CustomerService();
export function ListProspectApproval() {
  const [customers, setCustomers] = useState(null);
  const navigate = useNavigate();

  const user = useContext(UserContext);

  const toast = useContext(ToastContext);

  const dt = useRef(null);

  useEffect(() => {
    customerService
      .getCustomerList("/api/customer/?confirmed_addition=False&outcome=Waiting+for+Approval")
      .then((data) => setCustomers(data))
      .catch((_) => toast.showWarning("There was an error fetching data"));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const assignToBodyTemplate = (rowData) => {
    return <ChangeAssignedTo customer={rowData} />;
  };

  const actionBodyTemplate = (rowData) => {
    return (
      <>
        {user.hasPermission(["CEO", "Admin"]) ? (
          <ApproveRejectCustomerButton customer={rowData} />
        ) : null}
        <Button
          type="button"
          onClick={(_) => navigate(`/crm/customer/${rowData.id}`)}
          className="p-button-secondary mr-2 mb-2 p-button-sm"
        >
          View Customer
        </Button>
      </>
    );
  };

  return (
    <Card title="Prospects waiting for approval">
      <DataTable
        ref={dt}
        value={customers}
        emptyMessage="No customers for approval"
        paginator
        rows={10}
        // className="data-table-y-scroll"
      >
        <Column header="Customer Name" field="customer" />
        <Column header="Country" field="country" />
        <Column header="Location" field="location" />
        <Column header="Contact Person" field="contact_person" />
        <Column
          header="Area of specialization"
          field="area_of_specialization"
        />
        {/* {user.hasPermission(["CEO", "Admin"]) ? (
          <Column header="Assigned To" body={assignToBodyTemplate} />
        ) : null} */}
        <Column body={actionBodyTemplate} />
      </DataTable>
    </Card>
  );
}
