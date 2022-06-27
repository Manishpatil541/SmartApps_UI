import { WidthProvider, Responsive } from "react-grid-layout";
import "./style.css";
import ReactGridCard from "./ReactGridCard";

import { staticWidgetList } from "./WidgetList";

const ResponsiveReactGridLayout = WidthProvider(Responsive);

export default function StaticSection() {
  return (
    <>
      <hr />
      <div className="static-widget-container" style={{ display: "flex" }}>
        {Object.entries(staticWidgetList).map(([name, widget]) => {
          return (
            <div key={name} style={{ width: 650, height: 400, padding: 8 }}>
              <ReactGridCard header={name} staticWidget>
                {widget}
              </ReactGridCard>
            </div>
          );
        })}
      </div>
      <hr />
    </>
  );
}
