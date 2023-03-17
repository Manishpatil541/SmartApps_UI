import { Panel } from "primereact/panel";
import PanelItem from "./PanelItem";

export default function PlanAheadPanel({ header, value }) {
  return (
    <div style={{position:"relative",top:"40px"}}> 
    <Panel header={header}>
      <div className="block">
        {value !== undefined && value.length !== 0
          ? value.map((v, _id) => <PanelItem key={_id} item={v} />)
          : "No Plan To Show"}
      </div>
    </Panel>
    </div>
  );
}
