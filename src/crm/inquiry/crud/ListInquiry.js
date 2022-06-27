import { useEffect, useState, useRef, useContext } from "react";
import React from "react";
import { Link } from "react-router-dom";
import { DataTable } from "primereact/datatable";
import { Button } from "primereact/button";
import { Column } from "primereact/column";
import { Toolbar } from "primereact/toolbar";
import { InputText } from "primereact/inputtext";
import { Dialog } from "primereact/dialog";
import { Dropdown } from "primereact/dropdown";

import InquiryService from "../service";
import AddInquiryDialog from "./AddInquiryDialog";
import DataTableSkeleton from "../../../common/DataTableSkeleton";
import { ToastContext } from "../../../providers/ToastProvider";
import { url as splitUrl } from "../../../axiosInstance";

const tableHeaderStyle = {
  display: "flex",
  alignItem: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
};

const inquiryService = new InquiryService();

export function ListInquiry(props) {
  const [inquirys, setInquirys] = useState(null);
  const [deleteInquirysDialog, setDeleteInquirysDialog] = useState(false);
  const [selectedInquirys, setSelectedInquirys] = useState(null);
  const [showAddInquiryDialog, setShowAddInquiryDialog] = useState(false);
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(10);
  const [last, setLast] = useState(rows);
  const [nextUrl, setNextUrl] = useState("");
  const [prevUrl, setPrevUrl] = useState("");
  const [totalCount, setTotalCount] = useState();
  const [prevDisable, setPrevDisable] = useState(false);
  const [nextDisable, setNextDisable] = useState(false);
  const [loading, setLoading] = useState(true);
  const toast = useContext(ToastContext);
  const dt = useRef(null);

  const getInquiry = (params) => {
    setLoading(true);
    inquiryService
      .getInquiryList(params)
      .then((data) => {
        setTotalCount(data.count);
        setNextUrl(data.next);
        setPrevUrl(data.previous);
        data.next == null ? setNextDisable(true) : setNextDisable(false);
        data.previous === null ? setPrevDisable(true) : setPrevDisable(false);
        setInquirys(data.results);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response.status === 404) {
          toast.showError("There was an error fetching data");
        }
        toast.showWarning("There was an error fetching data");
      });
  };

  useEffect(() => {
    getInquiry(`/api/inquiry/?ordering=-dateofinquiry&limit=${rows}`);
  }, [rows]); // eslint-disable-line react-hooks/exhaustive-deps

  const searchInquiry = (term) => {
    const searchUrl = `/api/inquiry/?ordering=-dateofinquiry&limit=${rows}&search=${term}`;
    inquiryService
      .getInquiryList(searchUrl)
      .then((res) => {
        setTotalCount(res.count);
        setNextUrl(res.next);
        setPrevUrl(res.previous);
        res.next == null ? setNextDisable(true) : setNextDisable(false);
        res.previous === null ? setPrevDisable(true) : setPrevDisable(false);
        setInquirys(res.results);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response.status === 404) {
          toast.showError("There was an error fetching data");
        }
        toast.showWarning("There was an error fetching data");
      });
  };

  const onCustomPage = (event) => {
    setFirst(event.first);
    setRows(event.rows);
  };

  const customTemplate = {
    layout: "RowsPerPageDropdown PrevPageLink NextPageLink",

    RowsPerPageDropdown: (options) => {
      const dropdownOptions = [
        { label: 5, value: 5 },
        { label: 10, value: 10 },
        { label: 20, value: 20 },
        { label: 50, value: 50 },
        { label: "All", value: totalCount },
      ];
      return (
        <Dropdown
          value={options.value}
          options={dropdownOptions}
          onChange={options.onChange}
          appendTo={document.body}
        />
      );
    },

    PrevPageLink: () => {
      const onPrevClick = () => {
        let url = prevUrl.split(splitUrl)[1];
        first - rows < 0 ? setFirst(1) : setFirst(first - rows);
        setLast(last - rows);
        getInquiry(url);
      };

      return (
        <button type="button" onClick={onPrevClick} disabled={prevDisable}>
          <span className="p-3">Previous</span>
        </button>
      );
    },

    NextPageLink: () => {
      const onNextClick = () => {
        let url = nextUrl.split(splitUrl)[1];
        setFirst(first + rows);
        last + rows > totalCount ? setLast(totalCount) : setLast(last + rows);
        getInquiry(url);
      };

      return (
        <button type="button" onClick={onNextClick} disabled={nextDisable}>
          <span className="p-3">Next</span>
        </button>
      );
    },
  };

  const countryBodyTemplate = (rowData) => {
    return (
      <>
        <span
          className={`flag-icon flag-icon-${rowData.region.toLowerCase()}`}
          width={30}
        ></span>
        <span className="image-text"> {rowData.country_name}</span>
      </>
    );
  };

  const contactBodyTemplate = (rowData) => {
    return <div>{rowData.contactperson}</div>;
  };

  const dateOfInquiryTemplate = (rowData) => {
    return (
      <>
        <span>{new Date(rowData.dateofinquiry).toDateString()}</span>
      </>
    );
  };

  const targetDateTemplate = (rowData) => {
    return (
      <>
        <span>{new Date(rowData.targetdate).toDateString()}</span>
      </>
    );
  };

  const NameTemplate = (rowData) => {
    return (
      <>
        <Link
          to={{
            pathname: `/crm/inquiry/${rowData.id}`,
          }}
        >
          {rowData.irr_no}
        </Link>
      </>
    );
  };

  const confirmDeleteSelected = () => {
    setDeleteInquirysDialog(true);
  };

  const deleteSelectedinquirys = () => {
    inquiryService.deleteInquiry(selectedInquirys);

    let _inquirys = inquirys.filter((val) => !selectedInquirys.includes(val));
    setInquirys(_inquirys);
    setDeleteInquirysDialog(false);
    setSelectedInquirys(null);
    toast.showSuccess("Successful", "Inquiry Deleted");
    getInquiry();
  };

  const exportCSV = () => {
    dt.current.exportCSV();
  };

  const leftToolbarTemplate = () => {
    return (
      <>
        <Button
          label="New"
          icon="pi pi-plus"
          className="p-button-success mr-2"
          onClick={() => setShowAddInquiryDialog(true)}
        />
        {/* <Button
          label="Delete"
          icon="pi pi-cog"
          className="p-button-danger"
          onClick={confirmDeleteSelected}
          disabled
        /> */}
      </>
    );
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

  const hideDeleteInquirysDialog = () => {
    setDeleteInquirysDialog(false);
  };

  const deleteInquirysDialogFooter = (
    <React.Fragment>
      <Button
        label="No"
        icon="pi pi-times"
        className="p-button-text"
        onClick={hideDeleteInquirysDialog}
      />
      <Button
        label="Yes"
        icon="pi pi-check"
        className="p-button-text"
        onClick={deleteSelectedinquirys}
      />
    </React.Fragment>
  );

  const header = (
    <div className="table-header" style={tableHeaderStyle}>
      <h5 className="m-0">List of Inquirys</h5>
      <span className="p-input-icon-left">
        <i className="pi pi-search" />
        <InputText
          type="search"
          onInput={(e) => searchInquiry(e.target.value)}
          placeholder="Global Search"
          className="mt-2 mt-md-0"
        />
      </span>
    </div>
  );

  return (
    <div className="card">
      <Toolbar
        className="mb-0"
        left={leftToolbarTemplate}
        right={rightToolbarTemplate}
      ></Toolbar>
      {inquirys ? (
        <DataTable
          ref={dt}
          paginator
          paginatorTemplate={customTemplate}
          first={first}
          rows={rows}
          onPage={onCustomPage}
          value={inquirys}
          rowHover
          header={header}
          selection={selectedInquirys}
          onSelectionChange={(e) => setSelectedInquirys(e.value)}
          dataKey="id"
          // className="data-table-y-scroll"
          loading={loading}
        >
          <Column
            selectionMode="multiple"
            headerStyle={{ width: "3em" }}
          ></Column>
          <Column
            field="irr_no"
            header="IRR No"
            body={NameTemplate}
            sortable
          ></Column>
          <Column field="ref_no" header="Ref No" sortable></Column>
          <Column field="types" header="Types" sortable></Column>
          <Column field="owner" header="Responsible" sortable></Column>
          <Column field="customername" header="Customer Name" sortable></Column>
          <Column
            field="contactperson"
            header="Contact Person"
            body={contactBodyTemplate}
            sortable
          ></Column>
          <Column
            field="customeremail_id"
            header="Customer Email"
            sortable
          ></Column>
          <Column
            field="region"
            filterField="country_name"
            header="Region"
            body={countryBodyTemplate}
            sortable
          />
          <Column
            field="dateofinquiry"
            header="Date of Inquiry"
            body={dateOfInquiryTemplate}
            sortable
          ></Column>
          <Column
            field="targetdate"
            header="Target Date"
            body={targetDateTemplate}
            sortable
          ></Column>
          <Column
            field="briefinquirydescription"
            header="Brief Inquiry Description"
            sortable
          ></Column>
        </DataTable>
      ) : (
        <DataTableSkeleton columnCount={5} />
      )}

      <AddInquiryDialog
        isVisible={showAddInquiryDialog}
        hideDialog={() => setShowAddInquiryDialog(false)}
      />

      <Dialog
        visible={deleteInquirysDialog}
        style={{ width: "450px" }}
        header="Confirm"
        modal
        footer={deleteInquirysDialogFooter}
        onHide={hideDeleteInquirysDialog}
      >
        <div className="confirmation-content">
          <i
            className="pi pi-exclamation-triangle mr-3"
            style={{ fontSize: "2rem" }}
          />
          {inquirys && (
            <span>Are you sure you want to delete the selected inquirys?</span>
          )}
        </div>
      </Dialog>
    </div>
  );
}
export default ListInquiry;
