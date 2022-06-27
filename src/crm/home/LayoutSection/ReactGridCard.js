import { GrDrag } from "react-icons/gr";
import "./style.css";

export default function GridCard({ header, children, staticWidget = false }) {
  return (
    <div className="grid-card" style={{ height: "100%", overflowY: "scroll" }}>
      {staticWidget ? (
        <div className="grid-no-drag">
          <div style={{ padding: "10px" }}>
            <span>{header}</span>
          </div>
        </div>
      ) : (
        <div className="grid-drag-control">
          <div style={{ padding: "10px" }}>
            <span>{header}</span>
            <span style={{ float: "right" }}>
              <GrDrag />
            </span>
          </div>
        </div>
      )}
      
      <div className="grid-card-body">
        <div className="grid-card-children">{children}</div>
      </div>
    </div>
  );
}
