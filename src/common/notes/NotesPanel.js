import { useCallback, useEffect, useState } from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import NotesItem from "./NotesItem";
import NotesInputBox from "./NotesInputBox";
import ReminderButton from "./ReminderButton";
import { Checkbox } from "primereact/checkbox";
import { InputText } from "primereact/inputtext";

export default function NotesPanel({
  title,
  notes,
  addNewNote,
  showCustomerFilter = false,
}) {
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [onlyReminder, setOnlyReminder] = useState(false);
  const [filterCustomer, setFilterCustomer] = useState("");

  const filterNotes = useCallback(() => {
    if (onlyReminder) {
      setFilteredNotes(notes.filter((n) => n.is_reminder && !n.reminded));
    } else {
      setFilteredNotes(notes);
    }

    // filter for customer name
    if (filterCustomer) {
      setFilteredNotes((fn) => {
        return fn.filter((n) => {
          if (n.customer_name) {
            return (
              n.customer_name
                .toLowerCase()
                .search(filterCustomer.toLowerCase()) > -1
            );
          }
          return false;
        });
      });
    }
  }, [onlyReminder, notes, filterCustomer]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    filterNotes();
  }, [onlyReminder, filterNotes]);

  useEffect(() => {
    // reset notes
    setNewNote("");
  }, [notes]);

  const notesItems = filteredNotes.map((note, i, arr) => {
    if (i + 1 === arr.length) {
      // last element
      return <NotesItem key={note.id} note={note} lastElement />;
    } else {
      return <NotesItem key={note.id} note={note} />;
    }
  });

  const add = (date = null) => {
    addNewNote(newNote, date);
  };

  const footer = (
    <span className="p-buttonset">
      <Button
        label="Add Note"
        className="p-button-raised p-button-primary mr-2"
        icon="pi pi-plus"
        disabled={!newNote}
        onClick={() => addNewNote(newNote)}
      />
      <ReminderButton onSubmit={add} disabled={!newNote} />
    </span>
  );

  return (
    <div className="notes_section">
      <Card title={title} footer={footer}>
        <div className="p-fluid formgrid grid">
          <div className="field-checkbox col">
            <Checkbox
              inputId="binary"
              checked={onlyReminder}
              onChange={(e) => setOnlyReminder(e.checked)}
            />
            <label htmlFor="binary">Show Only Reminder</label>
          </div>

          {showCustomerFilter && (
            <div className="field col">
              <InputText
                placeholder="Search Customer"
                value={filterCustomer}
                onChange={(e) => setFilterCustomer(e.target.value)}
              />
            </div>
          )}
        </div>

        <div>
          <ul>{notesItems}</ul>

          <NotesInputBox
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
          />
        </div>
      </Card>
    </div>
  );
}
