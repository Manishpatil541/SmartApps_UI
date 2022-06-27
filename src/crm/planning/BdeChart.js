import React from "react";
import { Chart } from "primereact/chart";

const BdeChart = ({ bdeData }) => {
  
 
  // if (bdeData.length === 0) return null
  // let dd = Object.keys(bdeData.revenue_data).map((key) => {
  let dd = Object.keys(bdeData).map((key) => {
    return {
      type: "bar",
      label: key,
      backgroundColor: "#42A5F5",
      data: Object.values(bdeData.revenue_data[key]),
    };
  });
  // console.log(bdeData)
  const stackedData = {
    labels:
      bdeData.length !== 0 ? bdeData.industries.map((md) => md.industry) : [],
    datasets: dd,
  };

  const getLightTheme = () => {
    let stackedOptions = {
      maintainAspectRatio: false,
      aspectRatio: 0.9,
      plugins: {
        tooltips: {
          mode: "index",
          intersect: false,
        },
        legend: {
          labels: {
            color: "#495057",
          },
        },
      },
      scales: {
        x: {
          stacked: true,
          ticks: {
            color: "#495057",
          },
          grid: {
            color: "#ebedef",
          },
        },
        y: {
          stacked: true,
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
      stackedOptions,
    };
  };
  const { stackedOptions } = getLightTheme();

  return (
    <div className="grid">
      <div className="col-1">
        <div className="col">
          <span></span>
        </div>
      </div>
      <div className="col-11">
        <Chart
          type="bar"
          data={stackedData}
          options={stackedOptions}
          style={{ width: 700 }}
        />
      </div>
    </div>
  );
};

export default BdeChart;
