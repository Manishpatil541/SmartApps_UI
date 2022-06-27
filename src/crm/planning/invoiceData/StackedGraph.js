import React, { useEffect, useState } from 'react';
import { Chart } from 'primereact/chart';
import PlanningService from '../service';
import { Dropdown } from "primereact/dropdown";

const chartService = new PlanningService();

const BarChartDemo = () => {
  const [graphData, setGraphData] = useState([]);
  const [bdeData, setBdeData] = useState([]);
  const [plannedData, setPlannedData] = useState([]);
  const [stackedData, setStackedData] = useState([]);
  const [bdeNamesMap, setBdeNamesMap] = useState([]);
  const [ target, setTarget] = useState([])
  const [selectedYear, setSelectedYear] = useState("");


  const [options, setOptions] = useState({
    year: { choices: [] },
  });

  useEffect(() => {
    chartService
        .getBdePlanning()
        .then((data) => {
          setTarget(data)
        });
}, [])

  useEffect(() => {
    chartService
      .getRevenuePlanningOptions()
      .then((res) => setOptions(res.options))
      .catch((err) => console.error(err));
    
  }, []);

  useEffect(() => {
    chartService
      .getChartDetails()
      .then((data) => {
        setGraphData(data)
      });
  }, [])

  useEffect(() => {
    let bdeData = {}
    let bdeNamesMap = {}
    // console.log(bdeNamesMap)
    let data
    data = graphData.filter(yr => Number(yr.invoice_date.split("-")[0]) === selectedYear)
   

    for (let index = 0; index < data.length; index++) {
      const d = data[index];

      bdeNamesMap[d.created_by_id] = d.created_by_name

      if (bdeData[d.created_by_id]) {
        bdeData[d.created_by_id] = bdeData[d.created_by_id] + Number(d.total_amount)
      } else {
        bdeData[d.created_by_id] = Number(d.total_amount)
      }
    }
    setBdeData(bdeData)

    setBdeNamesMap(bdeNamesMap)

  }, [graphData,selectedYear]);


  useEffect(() => {
    let plannedData = {}
    // console.log(bdeNamesMap)
    let data
    data = target.filter(yr => yr.year === selectedYear)
    for (let index = 0; index < data.length; index++) {

      const d = data[index];

      if (plannedData[d.bde_name]) {
        plannedData[d.bde_name] = plannedData[d.bde_name] + Number(d.target_value)
      } else {
        plannedData[d.bde_name] = Number(d.target_value)
      }
    }
    setPlannedData(plannedData)
  }, [selectedYear,target]);


  useEffect(() => {
    const stackedData = ({
      labels: Object.keys(bdeData).map(k => bdeNamesMap[k]),
      datasets: [{
        type: 'bar',
        label: 'Bde Revenue',
        backgroundColor: '#42A5F5',
        data: Object.values(bdeData)
      }, {
        type: 'bar',
        label: 'Planned Revenue',
        backgroundColor: '#FFA726',
        data: Object.keys(bdeData).map(bdeId => plannedData[bdeId] || 0)
      }
      ]
    }); 
    setStackedData(stackedData)
  }, [bdeData, plannedData, bdeNamesMap])

  const getLightTheme = () => {
    let stackedOptions = {
      maintainAspectRatio: false,
      aspectRatio: .8,
      plugins: {
        tooltips: {
          mode: 'index',
          intersect: false
        },
        legend: {
          labels: {
            color: '#495057'
          }
        }
      },
      scales: {
        x: {
          stacked: true,
          ticks: {
            color: '#495057'
          },
          grid: {
            color: '#ebedef'
          }
        },
        y: {
          stacked: true,
          ticks: {
            color: '#495057'
          },
          grid: {
            color: '#ebedef'
          }
        }
      }
    };

    return {
      stackedOptions,
    }
  }
  const { stackedOptions } = getLightTheme();

  return (
    <div className="grid">
      <div className="col-2">
        <Dropdown
          value={selectedYear}
          options={options?.year?.choices}
          optionLabel="display_name"
          optionValue="value"
          filter
          filterBy="display_name"
          onChange={(e) => setSelectedYear(e.target.value)}
          placeholder=" Select Year"
          style={{ width: "180px" }}
        />
      </div>
      <h5 style={{ marginLeft: "170px" }}>Bde Contribution</h5>
      <div className="card">
        {/* <h5>Bde Contribution</h5> */}
        <Chart type="bar" data={stackedData} options={stackedOptions}
          style={{ height: "18em" }}
          width={700}
          height={320}
        />
      </div>
    </div>
  )
}

export default BarChartDemo

