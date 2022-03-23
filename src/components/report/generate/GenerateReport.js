import { useState, useEffect, useRef, useContext } from "react";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { Toolbar } from "primereact/toolbar";
import { Button } from "primereact/button";
import { MultiSelect } from "primereact/multiselect";
import { InputText } from "primereact/inputtext";
import { inquiryColumns, customerColumns, customerPOColumns } from "./columns";
import { ToastContext } from "../../../providers/ToastProvider";
import ReportService from "../service";
import "../report.scss";

const reportService = new ReportService();

export default function GenerateReport() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useContext(ToastContext);
  const [globalFilter, setGlobalFilter] = useState(null);

  const dt = useRef(null);

  const columns = inquiryColumns
    .concat(customerColumns)
    .concat(customerPOColumns);

  useEffect(() => {
    setLoading(true);
    reportService
      .getGenerateExportData()
      .then((res) => {
        setReports(res);
        setLoading(false);
      })
      .catch((_) => toast.showError("There was an error fetching data"));
  }, [toast]);

  const [selectedColumns, setSelectedColumns] = useState(columns);

  const dynamicColumns = selectedColumns.map((col) => {
    let width = "100px";
    if (
      col.field === "inquiries.dateofinquiry" ||
      col.field === "inquiries.targetdate" ||
      col.field === "inquiries.owner"
    ) {
      width = "120px";
    } else if (
      col.field === "inquiries.contactperson" ||
      col.field === "inquiries.customername" ||
      col.field === "inquiries.customeremail_id"
    ) {
      width = "220px";
    } else if (col.field === "inquiries.briefinquirydescription") {
      width = "250px";
    } else if (
      col.field === "inquiries.irr_no" ||
      col.field === "inquiries.types" ||
      col.field === "inquiries.country_name"
    ) {
      width = "100px";
    }
    return (
      <Column
        key={col.header}
        field={col.field}
        header={col.header}
        style={{ width: width }}
        sortable
      ></Column>
    );
  });

  const exportCSV = () => {
    dt.current.exportCSV();
  };

  const onColumnToggle = (event) => {
    let selectedColumns = event.value;
    let orderedSelectedColumns = columns.filter((col) =>
      selectedColumns.some((sCol) => sCol.header === col.header)
    );
    setSelectedColumns(orderedSelectedColumns);
  };

  const headerStyle = {
    marginLeft: "20px",
  };

  const leftToolbarTemplate = () => {
    return <h4 className="mr-4 mb-2 heading">Generate Report</h4>;
  };

  const rightToolbarTemplate = () => {
    return (
      <>
        <Button
          label="Export"
          icon="pi pi-upload"
          className="p-button-help"
          onClick={exportCSV}
        />
      </>
    );
  };

  const leftSecondToolbarTemplate = () => {
    return (
      <>
        <div className="flex flex-column lg:flex-row justify-content-center">
          <MultiSelect
            className="mr-2 mb-2 multiSelect"
            value={selectedColumns}
            options={inquiryColumns}
            optionLabel="header"
            onChange={onColumnToggle}
            placeholder="Include Inquiry fields"
            fixedPlaceholder={true}
            showSelectAll={false}
          />
          <MultiSelect
            className="mr-2 mb-2 multiSelect"
            value={selectedColumns}
            options={customerColumns}
            optionLabel="header"
            onChange={onColumnToggle}
            placeholder="Include Customer fields"
            fixedPlaceholder={true}
            showSelectAll={false}
          />
          <MultiSelect
            className="mr-2 mb-2 multiSelect"
            value={selectedColumns}
            options={customerPOColumns}
            optionLabel="header"
            onChange={onColumnToggle}
            placeholder="Include Customer PO fields"
            fixedPlaceholder={true}
            showSelectAll={false}
          />
          <div className="table-header" style={headerStyle}>
            <span className="p-input-icon-left">
              <i className="pi pi-search" />
              <InputText
                type="search"
                onInput={(e) => setGlobalFilter(e.target.value)}
                placeholder="Search..."
              />
            </span>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="mx-3 my-3">
      <Toolbar
        className="mb-4"
        left={leftToolbarTemplate}
        right={rightToolbarTemplate}
      ></Toolbar>
      <Toolbar className="mb-4" left={leftSecondToolbarTemplate}></Toolbar>
      <DataTable
        value={reports}
        resizableColumns
        columnResizeMode="expand"
        ref={dt}
        className="data-table-y-scroll"
        loading={loading}
        rowsPerPageOptions={[10, 20, 50]}
        paginator
        rows={10}
        globalFilter={globalFilter}
      >
        {dynamicColumns}
      </DataTable>
    </div>
  );
}
