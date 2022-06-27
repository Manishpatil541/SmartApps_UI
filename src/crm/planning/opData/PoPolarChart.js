import ReactApexCharts from "react-apexcharts";
import { useState, useEffect } from "react";
import PlanningService from "../service"
import ReactApexChart from "react-apexcharts";

const chartService = new PlanningService();

const PoPolarchart = ({ selectedBdeId, bdeName, filteredData, graphData, selectedTitle }) => {

  const [chartData, setChartData] = useState([]);
  const [name, setName] = useState("");
  const [options, setOptions] = useState({})

  // const [filteredData, setfilteredData] = useState([]);

  // console.log(selectedBdeId)
  // useEffect(() => {
  //   chartService
  //     .getChartDetails()
  //     .then((data) => setfilteredData(data));
  // }, [])


  useEffect(() => {
    setChartData([])
    setName("")
    
    if (selectedBdeId) {
      let data
      if (selectedTitle.name === "BDE") {
        data = graphData.filter(bde => bde.created_by_id === Number(selectedBdeId))
        setName("Customer")
      } else if (selectedTitle.name === "Customer") {
        data = graphData.filter(bde => bde.customer_name === Number(selectedBdeId))
        setName("Bde")
      } else if (selectedTitle.name === "Department") {
        data = graphData.filter(bde => bde.industry_id === Number(selectedBdeId))
        setName("Customer")
      } else if (selectedTitle.name === "Region") {
        data = graphData.filter(bde => bde.region === (selectedBdeId))
        setName("Customer")
      }

      if (data) {

        let CustomerData = {}

        for (let index = 0; index < data.length; index++) {
          const d = data[index];

          if (selectedTitle.name === "BDE") {
            {
              if (CustomerData[d.customer]) {
                CustomerData[d.customer] = CustomerData[d.customer] + Number(d.total_amount)
              } else {
                CustomerData[d.customer] = Number(d.total_amount)
              }
            }
          } else if (selectedTitle.name === "Customer") {
            {
              if (CustomerData[d.created_by_name]) {
                CustomerData[d.created_by_name] = CustomerData[d.created_by_name] + Number(d.total_amount)
              } else {
                CustomerData[d.created_by_name] = Number(d.total_amount)
              }
            }
          } else if (selectedTitle.name === "Department") {

            {
              if (CustomerData[d.customer]) {
                CustomerData[d.customer] = CustomerData[d.customer] + Number(d.total_amount)
              } else {
                CustomerData[d.customer] = Number(d.total_amount)
              }
            }
          } else if (selectedTitle.name === "Region") {
            {
              if (CustomerData[d.customer]) {
                CustomerData[d.customer] = CustomerData[d.customer] + Number(d.total_amount)
              } else {
                CustomerData[d.customer] = Number(d.total_amount)
              }
            }
          }
        }

        let _chartData = Object.values(CustomerData)
        let _options = {
          chart: {
            width: 380,
            type: 'pie',
          },
          labels: Object.keys(CustomerData),
          responsive: [{
            breakpoint: 480,
            options: {
              chart: {
                width: 200
              },
              legend: {
                // position: 'bottom',
                show: 'false',
                // show: true
              }
            }
          }]
        }

        setChartData(_chartData)
        setOptions(_options)
        
      }
    }

  },[selectedBdeId, filteredData]);

  return (
    <div id="chart">
      <h6 style={{ paddingLeft: "80px" }}> {bdeName} Data {name}-Wise</h6>

      {/* <ReactApexCharts
        options={options}
        series={chartData}
        type="treemap"
        // type="polarArea"

        width={450}
        height={300}
      /> */}
       <ReactApexChart options={options} series={chartData}
      //  type="pie"
       type="polarArea"
        width={520} 
        height={300}
         />
    </div>
  );
};
export default PoPolarchart;
