import { useCallback, useContext, useEffect, useState } from "react";
import { Button } from "primereact/button";
import { NotesPanelSideBar } from "../../../common/notes";
import CustomerService from "../service";
import { ToastContext } from "../../../providers/ToastProvider";

const customerService = new CustomerService();
export default function Notes({ customerId }) {
  const [notes, setNotes] = useState([]);
  const [visible, setVisible] = useState(false);

  const toast = useContext(ToastContext);

  const getNotes = useCallback(() => {
    customerService
      .getCustomerNotes(customerId)
      .then((data) => setNotes(data))
      .catch((_) => toast.showWarning("There was an error adding note"));
  }, [customerId, toast]);

  useEffect(() => {
    getNotes();
  }, [getNotes]);

  const addNewNote = (newNote, date = null) => {
    customerService
      .addCustomerNotes(customerId, newNote, date)
      .then((data) => {
        getNotes();
      })
      .catch((_) => toast.showWarning("There was an error adding note"));
  };

  return (
    <>
      <NotesPanelSideBar
        title="Customer Notes"
        visible={visible}
        onHide={() => setVisible(false)}
        notes={notes}
        addNewNote={addNewNote}
      />
      <Button label="Notes and Reminder" onClick={() => setVisible(true)} />
    </>
  );
}
