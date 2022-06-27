import { useState, useRef, useEffect, useContext } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Link } from "react-router-dom";
import { Card } from "primereact/card";


import CustomerPoService from "../service"
import { ToastContext } from "../../../providers/ToastProvider";

const customerPoService = new CustomerPoService();

export function ListRejectedPo() {
    const [customerPo, setCustomerPo] = useState(null);
    const dt = useRef(null);

    const toast = useContext(ToastContext);

    useEffect(() => {
        customerPoService
            .getCustomerPoList("/api/customer_po/po/?po_rejected=true")
            .then((data) => setCustomerPo(data))
            .catch((_) => toast.showWarning("There was an error fetching data"));
    }, []);

    const customerNameTemplate = (rowData) => {
        return (
            <Link
                to={{
                    pathname: `/customerpo/${rowData.id}`,
                }}
            >
                {rowData.customer}
            </Link>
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
        <div className ="card">
            <DataTable
                ref={dt}
                value={customerPo}
                emptyMessage="No Rejected PO's"
                paginator
                rows={2}
                // className="data-table-y-scroll"
            >
                <Column header="PO Number" field="po_no" />
                <Column header="Customer Name"
                    field="customer_name"
                    body={customerNameTemplate}
                    sortable
                />
                <Column header="Region"
                    field="region_name"
                    filterField="region_name"
                    body={regionBodyTemplate}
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
            </DataTable>
        </div>
    );
}


