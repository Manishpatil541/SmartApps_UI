import React, { useEffect, useState } from 'react';
import { Chart } from 'primereact/chart';
// import bdeData from "../bdeData2"
import PlanningService from "../service"
import ReactApexChart from 'react-apexcharts';

const chartService = new PlanningService();

const BdeDonutChart = ({ selectedBdeId, bdeName, selectedTitle, filteredData }) => {

  // console.log(selectedTitle)
  const [options, setOptions] = useState({})

  const [chartData, setChartData] = useState([]);
  const [name, setName] = useState("Customer");

  // useEffect(() => {
  //   chartService
  //     .getChartDetails()
  //     .then((data) => setfilteredData(data));
  // }, [])

  useEffect(() => {
    setChartData([])

    if (selectedBdeId) {
      let data
      if (selectedTitle.name === "BDE") {
        data = filteredData.filter(bde => bde.created_by_id === Number(selectedBdeId))
        setName("Department")
      } else if (selectedTitle.name === "Customer") {
        data = filteredData.filter(bde => bde.customer_name === Number(selectedBdeId))
        setName("Department")
      } else if (selectedTitle.name === "Department") {
        data = filteredData.filter(bde => bde.industry_id === Number(selectedBdeId))
        setName("   BDE")
      } else if (selectedTitle.name === "Region") {
        data = filteredData.filter(bde => bde.region === (selectedBdeId))
        setName("Department")
        
      }

      if (data) {

        let industry_nameData = {}
        // console.log(industry_nameData)
        for (let index = 0; index < data.length; index++) {
          const d = data[index];
          if (selectedTitle.name === "Department") {
            {
              if (industry_nameData[d.created_by_name]) {
                industry_nameData[d.created_by_name] = industry_nameData[d.created_by_name] + Number(d.total_amount)
              } else {
                industry_nameData[d.created_by_name] = Number(d.total_amount)
              }
            }
          } else if (selectedTitle.name === "BDE") {
            {
              if (industry_nameData[d.industry_name]) {
                industry_nameData[d.industry_name] = industry_nameData[d.industry_name] + Number(d.total_amount)
              } else {
                industry_nameData[d.industry_name] = Number(d.total_amount)
              }
            }
          } else if (selectedTitle.name === "Region") {
            {
              if (industry_nameData[d.industry_name]) {
                industry_nameData[d.industry_name] = industry_nameData[d.industry_name] + Number(d.total_amount)
              } else {
                industry_nameData[d.industry_name] = Number(d.total_amount)
              }
            }
          } else if (selectedTitle.name === "Customer") {
            {
              if (industry_nameData[d.industry_name]) {
                industry_nameData[d.industry_name] = industry_nameData[d.industry_name] + Number(d.total_amount)
              } else {
                industry_nameData[d.industry_name] = Number(d.total_amount)
              }
            }
          }
        }

        let _chartData = Object.values(industry_nameData)
        let _options = {
          chart: {
            width: 380,
            type: 'pie',
          },
          labels: Object.keys(industry_nameData),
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

  }, [selectedBdeId, selectedTitle]);


  return (
    <div className="justify-content-center">
      <h6 style={{ paddingLeft: "80px" }}> {bdeName}  :-- {"  "} {name}</h6>
      <ReactApexChart options={options} series={chartData}
        type="pie"
        width={520}
        height={300}
      />
    </div>
  )
}
export default BdeDonutChart




