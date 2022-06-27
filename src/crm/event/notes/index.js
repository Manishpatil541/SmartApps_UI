import { useCallback, useState, useEffect, useContext } from "react";
import { NotesPanelSideBar } from "../../../common/notes";
import { ToastContext } from "../../../providers/ToastProvider";
import EventService from "../service";

const eventService = new EventService();
export default function EventNotes({ visible, onHide }) {
  const [notes, setNotes] = useState([]);

  const toast = useContext(ToastContext);

  const getNotes = useCallback(() => {
    eventService
      .getAllNotes()
      .then((data) => setNotes(data))
      .catch((_) => toast.showWarning("There was an error fetching data"));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (visible) {
      // refresh notes when visible
      getNotes();
    }
  }, [getNotes, visible]);

  const addNewNote = (newNote, date = null) => {
    eventService
      .addEventNotes(newNote, date)
      .then((data) => {
        getNotes();
      })
      .catch((_) => toast.showWarning("There was an error adding notes"));
  };

  return (
    <NotesPanelSideBar
      title="Event Notes"
      visible={visible}
      notes={notes}
      addNewNote={addNewNote}
      onHide={onHide}
      showCustomerFilter
    />
  );
}
