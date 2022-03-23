import React, { useState } from "react";
import PlanningService from "./service";
import { TabView, TabPanel } from "primereact/tabview";
import { SplitButton } from "primereact/splitbutton";
import QuarterlyPlanning from "./QuarterlyPlanning";
import BdeChart from "./BdeChart";
import DetailPlanning from "./DetailedPlanning";

const planningService = new PlanningService();

const Planning = () => {

  const [bdeData, setBdeData] = useState([]);
  
  const tabHeaderITemplate = (options) => {
    return (
      <button
        type="button"
        onClick={options.onClick}
        className={options.className}
      >
        <i className="pi pi-prime mr-2" />
        {options.titleElement}
      </button>
    );
  };

  const tabHeaderIIITemplate = (options) => {
    const items = [
      { label: "Update", icon: "pi pi-refresh" },
      { label: "Delete", icon: "pi pi-times" },
      { label: "Upload", icon: "pi pi-upload" },
    ];

    return (
      <SplitButton
        label="Header III"
        icon="pi pi-plus"
        onClick={options.onClick}
        className="px-2"
        model={items}
      ></SplitButton>
    );
  };

  return (
    <div className="tabview-demo">
      <div className="card">
        <TabView>
          <TabPanel header="Quarterly Chart">
            <QuarterlyPlanning />
          </TabPanel>
          {/* <TabPanel header="Detailed Planning">
            <DetailPlanning />
          </TabPanel>
          <TabPanel header="Stacked Graph">
            <BdeChart />
          </TabPanel> */}
        </TabView>
      </div>
    </div>
  );
};

export default Planning;
