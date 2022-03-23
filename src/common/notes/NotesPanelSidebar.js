import { Sidebar } from "primereact/sidebar";
import NotesPanel from "./NotesPanel";

export default function NotesPanelSideBar({
  title,
  visible,
  onHide,
  notes,
  addNewNote,
  showCustomerFilter,
}) {
  return (
    <div className="notes_section__customer">
      <Sidebar
        visible={visible}
        position="right"
        style={{ width: "80%" }}
        onHide={onHide}
      >
        <NotesPanel
          title={title}
          notes={notes}
          addNewNote={addNewNote}
          showCustomerFilter={showCustomerFilter}
        />
      </Sidebar>
    </div>
  );
}
