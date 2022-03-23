import { Button } from "primereact/button";
import moment from "moment";
import { useEffect, useRef } from "react";

function NotesItemTemplate({ note, innerRef = null }) {
  return (
    <li ref={innerRef}>
      <div>
        {note.message}
        <div className="bottom-chips">
          {note.customer_name && (
            <span className="customer-name">{note.customer_name}</span>
          )}
        </div>
      </div>
      {note.is_reminder & !note.reminded ? (
        <div className="notes-item-right">
          <Button
            className="p-button-rounded p-button-outlined"
            icon="pi pi-clock"
            tooltip={moment(note.remind_on).format("MMMM Do YYYY h:mm:ss a")}
          />
        </div>
      ) : null}
    </li>
  );
}

function LastNotesItem({ note }) {
  const ref = useRef(null);

  useEffect(() => {
    // last item will get focus
    ref.current.scrollIntoView({
      behavior: "smooth",
      block: "end",
      inline: "end",
    });
  }, []);

  return <NotesItemTemplate note={note} innerRef={ref} />;
}

export default function NotesItem({ note, lastElement = false }) {
  if (lastElement) {
    return <LastNotesItem note={note} />;
  }
  return <NotesItemTemplate note={note} />;
}
