import React from "react";
import { Chart } from "primereact/chart";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";

const BdeDataComparison = () => {
  const basicData = {
    labels: ["Vaibhav", "John", "Gokul", "Manish", "Vivek", "Pavan"],
    datasets: [
      {
        label: "Planned ",
        backgroundColor: "#78909C",
        data: [65, 59, 80, 81, 56, 55],
      },
      {
        label: "Achieved",
        backgroundColor: "#66BB6A",
        data: [28, 48, 40, 19, 86, 27],
      },
    ],
  };

  const getLightTheme = () => {
    let basicOptions = {
      indexAxis: "y",
      maintainAspectRatio: false,
      aspectRatio: 0.9,
      plugins: {
        legend: {
          labels: {
            color: "#495057",
          },
        },
      },
      scales: {
        x: {
          ticks: {
            color: "#495057",
          },
          grid: {
            color: "#ebedef",
          },
        },
        y: {
          ticks: {
            color: "#495057",
          },
          grid: {
            color: "#ebedef",
          },
        },
      },
    };
    return {
      basicOptions,
    };
  };

  const { basicOptions } = getLightTheme();

  return (
    <div className="grid">
      <div className="col-2">
        <div
          className="grid p-dir-col justify-content-between"
          style={{ margin: "2rem", height: "30em" }}
        >
          <div className="col">
            <div className="col">
              {/* <Dropdown
                            optionLabel="display_name"
                            optionValue="value"
                            filter
                            filterBy="display_name"
                            placeholder="Select Year"
                            className="quarter-item"
                        /> */}
            </div>
            {/* <div>
                            <div className="col"
                            >
                                <h5>Select Date Range</h5>
                                <h6>Start Date*</h6>
                                <InputText
                                    type="date"
                                    id="start_date"
                                    name="start_date"
                                />
                            </div>
                            <div className="col">
                                <h6>End Date*</h6>
                                <InputText
                                    type="date"
                                    id="start_date"
                                    name="start_date"
                                />
                            </div>
                        </div> */}
          </div>
        </div>
      </div>
      <div className="col-10">
        {/* <h5 className="text-center" style={{ margin: 25 }}>
                    BDE Data - Planned vs Achieved Graph
                </h5> */}

        <Chart type="bar" data={basicData} options={basicOptions} />
      </div>
    </div>
  );
};
export default BdeDataComparison;
