import ReactApexCharts from "react-apexcharts";
import { useState, useEffect } from "react";

const DepartmentTreeMap = ({ departmentData }) => {
  console.log(departmentData);
  const [options, setOptions] = useState({});
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    let dd = [
      {
        data: departmentData.map((md) => {
          return {
            x: md.industry__industry,
            y: md.y,
          };
        }),
      },
    ];

    setOptions({
      legend: {
        show: false,
      },
      chart: {
        event: {
          click: (event, chartContext, config) => {
            let x = config.dataPointIndex;
            //console.log(config.globals)
            //console.log(config.globals.initialSeries[0].data[x].bde)
            console.log(
              config.globals.initialSeries[0].data[x].industry__industry
            );
            // console.log(config.globals.initialSeries[0].data[x].x)
          },
        },

        height: 350,
        type: "treemap",
      },
      title: {
        text: "",
      },
      toolbar: false,
    });

    setChartData(dd);
  }, [departmentData]);
  return (
    <div id="chart">
      <h5 className="text-center">Department Data</h5>
      <ReactApexCharts
        options={options}
        series={chartData}
        type="treemap"
        width={800}
        height={350}
      />
    </div>
  );
};
export default DepartmentTreeMap;

