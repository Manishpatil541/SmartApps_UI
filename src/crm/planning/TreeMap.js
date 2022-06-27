import ReactApexCharts from "react-apexcharts";
import { useState, useEffect } from "react";
// import Data from "./bdeData.json"

const ApexChart = ({ graphData }) => {
  const [options, setOptions] = useState({});
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    let dd = [
      {
        data: graphData,
      },
    ];

    setOptions({
      legend: {
        show: false,
      },
      chart: {
        // events: {
        //     click:  (event, chartContext, config) => {
        //         let x = config.dataPointIndex
        //        //console.log(config.globals)
        //         //console.log(config.globals.initialSeries[0].data[x].bde)
        //         //console.log(config.globals.initialSeries[0].data[x].y)
        //        // console.log(config.globals.initialSeries[0].data[x].x)
        //     }
        // },
        height: 350,
        type: "treemap",
      },
      title: {
        text: "",
      },
      toolbar: false,
    });

    setChartData(dd);
  }, [graphData]);

  return (
    <div id="chart">
      <ReactApexCharts
        options={options}
        series={chartData}
        type="treemap"
        width={700}
        height={350}
      />
    </div>
  );
};
export default ApexChart;
