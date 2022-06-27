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

import EventService from "../service";
import AddEventDialog from "./AddEventDialog";
import DataTableSkeleton from "../../../common/DataTableSkeleton";

import { ToastContext } from "../../../providers/ToastProvider";
import { url as splitUrl } from "../../../axiosInstance";

const tableHeaderStyle = {
  display: "flex",
  alignItem: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
};

const eventService = new EventService();

export function ListEvent(props) {
  const [events, setEvents] = useState(null);
  const [deleteEventsDialog, setDeleteEventsDialog] = useState(false);
  const [selectedEvents, setSelectedEvents] = useState(null);
  const [showAddEventDialog, setShowAddEventDialog] = useState(false);
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(20);
  const [last, setLast] = useState(rows);
  const [nextUrl, setNextUrl] = useState("");
  const [prevUrl, setPrevUrl] = useState("");
  const [totalCount, setTotalCount] = useState();
  const [prevDisable, setPrevDisable] = useState(false);
  const [nextDisable, setNextDisable] = useState(false);
  const [loading, setLoading] = useState(true);
  const toast = useContext(ToastContext);
  const dt = useRef(null);

  const getEvent = (params) => {
    setLoading(true);
    eventService
      .getEventList(params)
      .then((data) => {
        setTotalCount(data.count);
        setNextUrl(data.next);
        setPrevUrl(data.previous);
        data.next == null ? setNextDisable(true) : setNextDisable(false);
        data.previous === null ? setPrevDisable(true) : setPrevDisable(false);
        setEvents(data.results);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response.status === 404) {
          toast.showError("Data Not found");
        }
        toast.showWarning("There was an error fetching data");
      });
  };

  useEffect(() => {
    getEvent(`api/events/?ordering=-start_date&limit=${rows}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows]);

  const searchEvents = (term) => {
    const searchUrl = `api/events/?ordering=-start_date&limit=${rows}&search=${term}`;
    eventService
      .getEventList(searchUrl)
      .then((data) => {
        setTotalCount(data.count);
        setNextUrl(data.next);
        setPrevUrl(data.previous);
        data.next == null ? setNextDisable(true) : setNextDisable(false);
        data.previous === null ? setPrevDisable(true) : setPrevDisable(false);
        setEvents(data.results);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response.status === 404) {
          toast.showError("Data Not found");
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
        getEvent(url);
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
        getEvent(url);
      };

      return (
        <button type="button" onClick={onNextClick} disabled={nextDisable}>
          <span className="p-3">Next</span>
        </button>
      );
    },
  };

  const contactBodyTemplate = (rowData) => {
    return <div>{rowData.contact_name}</div>;
  };

  const startOnBodyTemplate = (rowData) => {
    return (
      <>
        <span>{new Date(rowData.start_date).toDateString()}</span>
      </>
    );
  };

  const endOnBodyTemplate = (rowData) => {
    return (
      <>
        <span>{new Date(rowData.end_date).toDateString()}</span>
      </>
    );
  };

  const customerNameTemplate = (rowData) => {
    return (
      <>
        <Link
          to={{
            pathname: `/crm/event/${rowData.id}`,
          }}
        >
          {rowData.customer_name_value}
        </Link>
      </>
    );
  };

  const confirmDeleteSelected = () => {
    setDeleteEventsDialog(true);
  };

  const deleteSelectedevents = () => {
    eventService.deleteEvent(selectedEvents);

    let _events = events.filter((val) => !selectedEvents.includes(val));
    setEvents(_events);
    setDeleteEventsDialog(false);
    setSelectedEvents(null);
    toast.current.show({
      severity: "success",
      summary: "Successful",
      detail: "Events Deleted",
      life: 3000,
    });
    getEvent();
  };

  const exportCSV = () => {
    dt.current.exportCSV();
  };

  const leftToolbarTemplate = () => {
    return (
      <div className="inline-flex">
        <Button
          label="New"
          icon="pi pi-plus"
          className="p-button-success mr-2 left-btn"
          onClick={() => setShowAddEventDialog(true)}
        />
        {/* <Button
          label="Delete"
          icon="pi pi-cog"
          className="p-button-danger left-btn"
          onClick={confirmDeleteSelected}
          disabled
        /> */}
      </div>
    );
  };

  const rightToolbarTemplate = () => {
    return (
      <div className="inline-flex">
        <Link to="/event/plan-ahead">
          <Button
            label="Plan Ahead"
            className="mr-2 p-button-info right-btn"
          ></Button>
        </Link>
        <Button
          label="Export"
          icon="pi pi-upload"
          className="p-button-help right-btn"
          onClick={exportCSV}
        />
      </div>
    );
  };

  const hideDeleteEventsDialog = () => {
    setDeleteEventsDialog(false);
  };

  const deleteEventsDialogFooter = (
    <React.Fragment>
      <Button
        label="No"
        icon="pi pi-times"
        className="p-button-text"
        onClick={hideDeleteEventsDialog}
      />
      <Button
        label="Yes"
        icon="pi pi-check"
        className="p-button-text"
        onClick={deleteSelectedevents}
      />
    </React.Fragment>
  );

  const header = (
    <div className="table-header" style={tableHeaderStyle}>
      <h5 className="m-0">List of Events</h5>
      <span className="p-input-icon-left">
        <i className="pi pi-search" />
        <InputText
          type="search"
          onInput={(e) => searchEvents(e.target.value)}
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
      {events ? (
        <DataTable
          ref={dt}
          paginator
          paginatorTemplate={customTemplate}
          first={first}
          rows={rows}
          onPage={onCustomPage}
          value={events}
          rowHover
          header={header}
          selection={selectedEvents}
          onSelectionChange={(e) => setSelectedEvents(e.value)}
          dataKey="id"
          // className="data-table-y-scroll"
          loading={loading}
        >
          <Column
            selectionMode="multiple"
            headerStyle={{ width: "3em" }}
          ></Column>
          <Column
            field="customer_name_value"
            header="Customer"
            body={customerNameTemplate}
            sortable
          ></Column>
          <Column
            field="contact_name"
            header="ContactPerson"
            body={contactBodyTemplate}
            sortable
          ></Column>
          <Column
            field="activity_type"
            header="Activity Type"
            sortable
          ></Column>
          <Column field="status_type" header="Status Type" sortable></Column>
          <Column
            field="priority_type"
            header="Priority Type"
            sortable
          ></Column>
          <Column
            field="start_date"
            header="Start Date"
            body={startOnBodyTemplate}
            sortable
          ></Column>
          <Column
            field="end_date"
            header="End Date"
            body={endOnBodyTemplate}
            sortable
          ></Column>
          <Column
            field="created_by_email"
            header="Created By"
            sortable
          ></Column>
          <Column field="start_time" header="Start Time" sortable></Column>
          <Column field="end_time" header="End Time" sortable></Column>
        </DataTable>
      ) : (
        <DataTableSkeleton columnCount={5} />
      )}

      <AddEventDialog
        isVisible={showAddEventDialog}
        hideDialog={() => setShowAddEventDialog(false)}
      />

      <Dialog
        visible={deleteEventsDialog}
        style={{ width: "450px" }}
        header="Confirm"
        modal
        footer={deleteEventsDialogFooter}
        onHide={hideDeleteEventsDialog}
      >
        <div className="confirmation-content">
          <i
            className="pi pi-exclamation-triangle mr-3"
            style={{ fontSize: "2rem" }}
          />
          {events && (
            <span>Are you sure you want to delete the selected events?</span>
          )}
        </div>
      </Dialog>
    </div>
  );
}
export default ListEvent;
