import { useState, useEffect, useContext } from "react";
import moment from "moment";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";

import { getNotification } from "./service";
import { ToastContext } from "../../../providers/ToastProvider";

export default function NotificationPage() {
  const [messages, setMessages] = useState();
  const [globalFilter, setGlobalFilter] = useState(null);

  const toast = useContext(ToastContext);

  const messageTemplate = (rowData) => {
    return (
      <>
        <span>{rowData.message}</span>
        <span className="time-since">
          {moment(rowData.created_on).fromNow()}
        </span>
      </>
    );
  };

  useEffect(() => {
    getNotification()
      .then((data) => setMessages(data))
      .catch((_) => toast.showWarning("There was an error fetching data"));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const header = (
    <div className="table-header" style={{ minHeight: 50 }}>
      Notifications
      <span className="p-input-icon-right" style={{ float: "right" }}>
        <i className="pi pi-search" />
        <InputText
          type="search"
          onInput={(e) => setGlobalFilter(e.target.value)}
          placeholder="search"
        />
      </span>
    </div>
  );

  return (
    <div className="notification-card">
      <DataTable
        header={header}
        globalFilter={globalFilter}
        value={messages}
        className="p-datatable-striped notification-table p-datatable-gridlines"
      >
        <Column field="message" body={messageTemplate} />
      </DataTable>
    </div>
  );
}
