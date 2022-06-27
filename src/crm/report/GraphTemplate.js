import React, { useState } from "react";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { Chart } from "primereact/chart";

export default function GraphTemplate({
  header,
  date,
  value,
  label,
  isAvailable,
}) {
  const [showHoverGraph, setShowHoverGraph] = useState(false);

  const basicData = {
    labels: date,
    datasets: [
      {
        label: label,
        backgroundColor: "#42A5F5",
        data: value,
      },
    ],
  };

  let basicOptions = {
    legend: false,
    scales: {
      xAxes: [
        {
          ticks: {
            fontColor: "#495057",
            min: 0,
          },
        },
      ],
      yAxes: [
        {
          ticks: {
            fontColor: "#495057",
            min: 0,
          },
        },
      ],
    },
  };

  return (
    <>
      <Button
        icon="pi pi-chart-bar"
        className="p-button-success p-button-text"
        onClick={() => setShowHoverGraph(true)}
        onMouseOver={() => setShowHoverGraph(true)}
      />
      <Dialog
        header={header || "Header"}
        visible={showHoverGraph}
        style={{ width: "50vw" }}
        onHide={() => setShowHoverGraph(false)}
      >
        <div onMouseLeave={() => setShowHoverGraph(false)}>
          {isAvailable ? (
            <Chart type="bar" data={basicData} options={basicOptions} />
          ) : (
            <p>No Data to visualize</p>
          )}
        </div>
      </Dialog>
    </>
  );
}
