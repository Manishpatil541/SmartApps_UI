import { useEffect, useState, useRef, useContext } from "react";
import { Toolbar } from "primereact/toolbar";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { Link } from "react-router-dom";
import { InputText } from "primereact/inputtext";
import { Column } from "primereact/column";
import { Dialog } from "primereact/dialog";
import { InputTextarea } from "primereact/inputtextarea";


import CustomerInvoiceService from "../service";
import { DataTable } from "primereact/datatable";
import DataTableSkeleton from "../../../common/DataTableSkeleton";
import { ToastContext } from "../../../providers/ToastProvider";
import { url as splitUrl } from "../../../axiosInstance";

import AddCustomerInvoiceDialog from "./AddCustomerInvoiceDialog";

import ForeignTemplate from "../utils/pdfForeignTemplate";
import IndiaTemplate from "../utils/India/pdfIndiaTemplate";
import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer";

const tableHeaderStyle = {
  display: "flex",
  alignment: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
};

const customerInvoiceService = new CustomerInvoiceService();

export function ListCustomerInvoice() {
  const [customerInvoiceList, setCustomerInvoiceList] = useState(null);
  const [selectedCustomerInvoice, setSelectedCustomerInvoice] = useState({});
  const [
    showAddCustomerInvoiceDialog,
    setShowAddCustomerInvoiceDialog,
  ] = useState(false);

  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(20);
  const [last, setLast] = useState(rows);
  const [nextUrl, setNextUrl] = useState("");
  const [prevUrl, setPrevUrl] = useState("");
  const [nextDisable, setNextDisable] = useState(false);
  const [prevDisable, setPrevDisable] = useState(false);
  const [displayBasic, setDisplayBasic] = useState(false);

  const [countryName, setCountryName] = useState("India");
  const [extraNotes, setExtraNotes] = useState("");
  const [poDetails, setPoDetails] = useState({});
  const [bankdetails, setBankDetails] = useState([]);

  const [bankOptions, setBankOptions] = useState({
    country: {
      choices: [],
    },
  });

  const getBankOptions = () => {
    customerInvoiceService
      .getCustomerBankDetailOptions()
      .then((data) => {
        setBankOptions(data.options);
      })
      .catch((err) => console.log(err));
  };

  const dt = useRef(null);
  const toast = useContext(ToastContext);

  const getCustomerInvoice = (params) => {
    setLoading(true);
    customerInvoiceService
      .getCustomerInvoiceList(params)
      .then((data) => {
        setTotalCount(data.count);
        setNextUrl(data.next);
        setPrevUrl(data.previous);
        data.next == null ? setNextDisable(true) : setNextDisable(false);
        data.previous === null ? setPrevDisable(true) : setPrevDisable(false);
        setCustomerInvoiceList(data.results);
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
    getCustomerInvoice(
      `/api/invoice/invoice/?ordering=-created_on&limit=${rows}`
    );
  }, [rows]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    customerInvoiceService
      .getBankDetail().then((res) => {
        setBankDetails(res);
      });
    getBankOptions();
  }, []);

  const searchCustomerInvoice = (term) => {
    const searchUrl = `/api/invoice/invoice/?ordering=-dateofinquiry&limit=${rows}&search=${term}`;
    customerInvoiceService
      .getCustomerInvoiceList(searchUrl)
      .then((data) => {
        setTotalCount(data.count);
        setNextUrl(data.next);
        setPrevUrl(data.previous);
        data.next == null ? setNextDisable(true) : setNextDisable(false);
        data.previous === null ? setPrevDisable(true) : setPrevDisable(false);
        setCustomerInvoiceList(data.results);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response.status === 404) {
          toast.showError("There was an Error in Fetching data");
        }
        toast.showWarning("There was an Error in Fetching data");
      });
  };

  const onCustomPage = (event) => {
    setFirst(event.first);
    setRows(event.rows);
  };

  const customTemplate = {
    layout: "RowsPerPageDropDown PrevPageLink NextPageLink",

    RowsPerPageDropDown: (options) => {
      const dropdownOptions = [
        { label: 5, value: 5 },
        { label: 20, value: 20 },
        { label: 50, value: 50 },
        { label: 100, value: 100 },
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
        getCustomerInvoice(url);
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
        getCustomerInvoice(url);
      };

      return (
        <button type="button" onClick={onNextClick} disabled={nextDisable}>
          <span className="p-3">Next</span>
        </button>
      );
    },
  };

  const customerInvoiceTemplate = (rowData) => {
    return (
      <>
        <Link
          to={{
            pathname: `/crm/invoice/${rowData.id}`,
          }}
        >
          {rowData.invoice_number}
        </Link>
      </>
    );
  };

  const leftToolbarTemplate = () => {
    return (
      <Button
        label="New"
        icon="pi pi-plus"
        className="p-button-success mr-2"
        onClick={() => setShowAddCustomerInvoiceDialog(true)}
      />
    );
  };

  const regionBodyTemplate = (rowData) => {
    return (
      <>
        <span
          className={`flag-icon flag-icon-${rowData.region.toLowerCase()}`}
          width={30}
        ></span>
        <span className="image-text"> {rowData.region}</span>
      </>
    );
  };

  const header = (
    <div className="table-header" style={tableHeaderStyle}>
      <h5 className="m-0">List of Customer Invoice</h5>
      <span className="p-input-icon-left">
        <i className="pi pi-search" />
        <InputText
          type="search"
          onInput={(e) => searchCustomerInvoice(e.target.value)}
          placeholder="Global Search"
          className="mt-2 mt-md-0"
        />
      </span>
    </div>
  );

  const onHide = (name) => {
    dialogFuncMap[`${name}`](false);
  };

  const getCustomerPoNumber = (po_id) => {
    customerInvoiceService
      .getCustomerPoDetail(po_id)
      .then((res) => setPoDetails(res));
  };

  const renderFooter = (name) => {
    return (
      <div>
        <Button
          label="Cancel"
          icon="pi pi-times"
          onClick={() => onHide(name)}
          className="p-button-text"
        />
        {selectedCustomerInvoice?.region === "India" &&
          selectedCustomerInvoice?.invoice_type === "Domestic" ? (
          <PDFDownloadLink
            document={
              <IndiaTemplate
                invoiceData={selectedCustomerInvoice}
                poDetails={poDetails}
                bankDetails={bankdetails}
              />
            }
            fileName={`${selectedCustomerInvoice.invoice_number}.pdf`}
          >
            {({ blob, url, loading, error }) =>
              loading ? "Loading..." : <Button label="Download"></Button>
            }
          </PDFDownloadLink>
        ) : (
          <PDFDownloadLink
            document={
              <ForeignTemplate
                countryName={countryName}
                extraNotes={extraNotes}
                invoiceData={selectedCustomerInvoice}
                poDetails={poDetails}
                bankDetails={bankdetails}
              />
            }
            fileName={`${selectedCustomerInvoice.invoice_number}.pdf`}
          >
            {({ blob, url, loading, error }) =>
              loading ? "Loading..." : <Button label="Download"></Button>
            }
          </PDFDownloadLink>
        )}
      </div>
    );
  };

  const dialogFuncMap = {
    displayBasic: setDisplayBasic,
  };

  const onClick = (name, position) => {
    dialogFuncMap[`${name}`](true);
  };

  const onCountryChange = (e) => {
    setCountryName(e.value);
  };

  const handleDownloadButton = (rowData) => {
    setSelectedCustomerInvoice(rowData);
    getCustomerPoNumber(rowData.po_number);
    onClick("displayBasic");
  };

  const downloadActionTemplate = (rowData) => {
    return (
      <div>
        <Button
          label="DownLoad"
          onClick={() => handleDownloadButton(rowData)}
        />
      </div>
    );
  };

  return (
    <div className="card">
      {/* <PDFViewer width={800} height={1200} showToolbar={true}>
        <IndiaTemplate
          rowData={
            customerInvoiceList
              ? customerInvoiceList?.find((el) => el.id === "1")
              : {}
          }
          poDetails={poDetails}
          bankDetails={bankdetails}
        />
      </PDFViewer> */}
      {/* <PDFViewer width={800} height={1200} showToolbar={true}>
        <ForeignTemplate
          rowData={customerInvoiceList?.find((el) => el.id === "17")}
          bankDetails={bankdetails}
          countryName={countryName}
          poDetails={poDetails}
        />
      </PDFViewer> */}

      <Toolbar className="mb-0" left={leftToolbarTemplate}></Toolbar>
      {customerInvoiceList ? (
        <DataTable
          ref={dt}
          paginator
          paginatorTemplate={customTemplate}
          first={first}
          rows={rows}
          onPage={onCustomPage}
          value={customerInvoiceList}
          rowHover
          header={header}
          dataKey="id"
          // className="data-table-y-scroll"
          loading={loading}
        >
          <Column
            selectionMode="multiple"
            headerStyle={{ width: "3em" }}
          ></Column>
          <Column
            field="invoice_number"
            header="Invoice Number"
            body={customerInvoiceTemplate}
            sortable
          ></Column>
          <Column field="customer" header="Customer" sortable></Column>
          <Column
            field="region_name"
            filterField="region_name"
            header="Region"
            body={regionBodyTemplate}
            sortable
          ></Column>
          <Column field="invoice_date" header="Invoice Date" sortable></Column>
          <Column
            field="created_by_name"
            header="Created By (BDE)"
            sortable
          ></Column>
          <Column
            header="Action"
            headerStyle={{ textAlign: "center" }}
            bodyStyle={{ textAlign: "center", overflow: "visible" }}
            body={downloadActionTemplate}
          />
        </DataTable>
      ) : (
        <DataTableSkeleton columnCount={6} />
      )}
      <AddCustomerInvoiceDialog
        isVisible={showAddCustomerInvoiceDialog}
        hideDialog={() => setShowAddCustomerInvoiceDialog(false)}
      />

      <Dialog
        header="Invoice Details"
        visible={displayBasic}
        style={{ width: "50vw" }}
        footer={renderFooter("displayBasic")}
        onHide={() => onHide("displayBasic")}
      >
        <div className="field">
          <h6 style={{ marginTop: 1 }}>Extra Notes</h6>
          <InputTextarea
            style={{ width: 600 }}
            cols={100}
            rows={3}
            value={extraNotes}
            onChange={(e) => setExtraNotes(e.target.value)}
            placeholder="Extra Notes"
          />
          <h6 style={{ marginTop: 15 }}>Select Country</h6>

          <Dropdown
            id="Country"
            name="Country"
            value={countryName}
            options={bankOptions?.country?.choices}
            onChange={onCountryChange}
            optionLabel="display_name"
            optionValue="value"
            placeholder="Select Country "
          />
        </div>
      </Dialog>
    </div>
  );
}

export default ListCustomerInvoice;
