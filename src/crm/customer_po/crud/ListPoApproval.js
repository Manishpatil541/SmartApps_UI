import { useContext, useState, useRef, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useNavigate} from "react-router-dom";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { ApproveRejectPoButton } from "../ApprovalRejectPo";


import CustomerPoService from "../service"
import { ToastContext } from "../../../providers/ToastProvider";
import { UserContext } from "../../../providers/UserProvider";


const customerPoService = new CustomerPoService();

export function ListPoApproval() {
    const [customerPo, setCustomerPo] = useState(null);
    const navigate = useNavigate();

    const user = useContext(UserContext);

    const toast = useContext(ToastContext);

    const dt = useRef(null);

    useEffect(() => {
        customerPoService
            .getCustomerPoList("/api/customer_po/po/?po_confirmation=false&po_rejected=false")
            .then((data) => setCustomerPo(data))
            .catch((_) => toast.showWarning("There was an error fetching data"));
    }, []);

    const actionBodyTemplate = (rowData) => {
        return (
            <>
                {user.hasPermission(["CEO", "Admin"]) ? (
                    <ApproveRejectPoButton customerPo={rowData} />
                ) : null}
                <Button
                    type="button"
                    onClick={(_) => navigate(`/crm/customerpo/${rowData.id}`)}
                    className="p-button-secondary mr-2 mb-2 p-button-sm"
                >
                    View Customer PO
                </Button>
            </>
        );
    };
    const customerNameTemplate = (rowData) => {
        return (
            <>
                <span> {rowData.customer}</span>
            </>
        );
    }
    const regionBodyTemplate = (rowData) => {
        return (
            <>
                <span
                    className={`flag-icon flag-icon-${rowData.region.toLowerCase()}`}
                    width={30}
                ></span>
                <span className="image-text"> {rowData.region_name}</span>
            </>
        );
    };

    return (
        <div className="card" title="Po's waiting for Approval">
            <DataTable
                ref={dt}
                value={customerPo}
                emptyMessage="No PO's for Approval"
                paginator
                rows={10}
                // className="data-table-y-scroll"
            >
                <Column header="PO Number" field="po_no" />
                <Column header="Customer Name" field="customer_name"
                    sortable
                    body={customerNameTemplate}
                />
                <Column header="Region"
                    field="region_name"
                    body={regionBodyTemplate}
                    filterField="region_name"
                    sortable
                />
                <Column header="Issue Date" field="issue_date" />
                <Column header="Quotation No" field="quotation_no" />
                <Column header="Expiry Date" field="expiry_date" />
                <Column
                    header="Created By"
                    field="created_by_email"
                    sortable
                />

                <Column body={actionBodyTemplate} />
            </DataTable>
            </div>
    )
}