import { Dialog } from "primereact/dialog";
import { Calendar } from "primereact/calendar";
import { Button } from "primereact/button";
import { useState } from "react";

export default function ReminderButton({ onSubmit, visible, onHide }) {
  const [date, setDate] = useState(null);

  const footer = (
    <span>
      <Button
        label="Cancel"
        icon="pi pi-times"
        onClick={onHide}
        className="p-button-text"
      />
      <Button
        label="Add Reminder"
        icon="pi pi-check"
        onClick={() => {
          onSubmit(date);
          onHide();
        }}
        className="p-button-text"
        disabled={!date}
      />
    </span>
  );

  return (
    <>
      <Dialog visible={visible} onHide={onHide} footer={footer}>
        <Calendar
          minDate={new Date()}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          showTime
          hourFormat="12"
          inline
        />
      </Dialog>
    </>
  );
}
