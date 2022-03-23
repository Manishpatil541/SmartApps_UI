import { Button } from "primereact/button";
import { useState } from "react";
import ReminderCalendar from "./ReminderCalendar";

export default function ReminderButton({ onSubmit, disabled }) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <ReminderCalendar
        onSubmit={onSubmit}
        visible={visible}
        onHide={() => setVisible(false)}
      />
      <Button
        label="Add Reminder"
        className="p-button-raised p-button-secondary"
        icon="pi pi-calendar"
        onClick={() => setVisible(true)}
        disabled={disabled}
      />
    </>
  );
}
