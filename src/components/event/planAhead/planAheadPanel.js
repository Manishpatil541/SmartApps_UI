import { Panel } from "primereact/panel";
import PanelItem from "./PanelItem";

export default function PlanAheadPanel({ header, value }) {
  return (
    <Panel header={header}>
      <div className="block">
        {value !== undefined && value.length !== 0
          ? value.map((v, _id) => <PanelItem key={_id} item={v} />)
          : "No Plan To Show"}
      </div>
    </Panel>
  );
}
