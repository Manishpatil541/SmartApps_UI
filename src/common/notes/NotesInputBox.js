import { InputTextarea } from "primereact/inputtextarea";

export default function NotesInputBox({ value, onChange }) {
  return (
    <InputTextarea
      value={value}
      style={{ width: "100%" }}
      placeholder="Type your note here..."
      onChange={onChange}
    />
  );
}
