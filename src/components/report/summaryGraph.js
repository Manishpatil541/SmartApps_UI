import { useRef, useEffect } from "react";
import Chart from "chart.js/auto";

export default function SummaryReportGraph(props) {
  const {
    customers,
    converted_customers,
    events,
    inquirys,
    customerpos,
    planaheads,
  } = props;

  const chartRef = useRef(null);
  const chart = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current.getContext("2d");

    // destroy old chart
    if (chart.current) chart.current.destroy();

    chart.current = new Chart(ctx, {
      type: "polarArea",
      data: {
        labels: [
          "Prospect Added",
          "Converted Customer",
          "Events",
          "Inquirys",
          "Customer PO",
          "Plans Completed",
        ],
        datasets: [
          {
            data: [
              customers,
              converted_customers,
              events,
              inquirys,
              customerpos,
              planaheads,
            ],
            backgroundColor: [
              "#003f5c",
              "#444e86",
              "#955196",
              "#dd5182",
              "#ff6e54",
              "#FF0000",
            ],
            borderColor: [
              "#003f5c",
              "#444e86",
              "#955196",
              "#dd5182",
              "#ff6e54",
              "#FF0000",
            ],
            borderWidth: 1,
          },
        ],
      },
      options: {
        scales: false,
        plugins: {
          legend: {
            display: false,
          },
        },
      },
    });
  }, [
    customers,
    converted_customers,
    events,
    inquirys,
    customerpos,
    planaheads,
  ]);

  return <canvas ref={chartRef}></canvas>;
}
