import { WidthProvider, Responsive } from "react-grid-layout";
import { jsData } from "./defaultLayoutdata";

import ReactGridCard from "./ReactGridCard";

// import WidgetService from "./services";
import { staticWidgetList } from "./WidgetList";

const ResponsiveReactGridLayout = WidthProvider(Responsive);

export default function StaticSection() {
  return (
    <>
      <hr />
      <ResponsiveReactGridLayout
        className="layout"
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        rowHeight={25}
        layouts={jsData}
      >
        {Object.entries(staticWidgetList).map(([name, widget]) => {
          return (
            <div key={name}>
              <ReactGridCard header={name} staticWidget>
                {widget}
              </ReactGridCard>
            </div>
          );
        })}
      </ResponsiveReactGridLayout>
      <hr />
    </>
  );
}
