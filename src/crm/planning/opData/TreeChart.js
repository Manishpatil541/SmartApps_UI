import ReactApexCharts from "react-apexcharts";
import { useState, useEffect } from "react";
import BdeDonutChart from "./PoDonutChart";
import PoBarGraph from "./PoBarGraph";
import PlanningService from "../service"
import { Calendar } from "primereact/calendar";
import Card from '@mui/material/Card';
import { Divider } from 'primereact/divider';
import { Dropdown } from "primereact/dropdown";
import dayjs from "dayjs"
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { CardContent, Typography } from '@mui/material';
import * as React from 'react';
import DeptStackedGraph from "./StackedGraph";


const chartService = new PlanningService();

const PoData = () => {

  const [chartData, setChartData] = useState([]);
  const [selectedBdeId, setSelectedBdeId] = useState([null]);
  const [graphData, setGraphData] = useState([]);
  const [plannedData, setPlannedData] = useState([]);
  const [bdeName, setBdeName] = useState([]);
  const [name, setName] = useState("");
  const [selectedTitle, setSelecteDTitle] = useState({ name: "BDE" });
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [filteredData, setfilteredData] = useState([]);

  // console.log(selectedBdeId)
  useEffect(() => {
    chartService
      .getPoDetails()
      .then((data) => {
        let _dt = (data[0].created_by_id)
        setSelectedBdeId(_dt)
        setGraphData(data)

      });
  }, [])

  useEffect(() => {
    chartService
      .getDepartmentDetails()
      .then((data) => {
        setPlannedData(data)
      });
  }, [])

console.log(plannedData)

  const handleFilterDate = () => {
    // console.log(graphData)
    let _filteredData = graphData
    if (fromDate[0]) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.po_confirm_date).isAfter(dayjs(fromDate[0])))
    }
    if (fromDate[1]) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.po_confirm_date).isBefore(dayjs(fromDate[1]))
      )
    }
    setfilteredData(_filteredData);
  };

  useEffect(() => {
    handleFilterDate()
  }, [graphData, fromDate, toDate])


  const options = {
    legend: {
      show: false,
    },
    chart: {
      height: 350,
      type: "treemap",

      events: {
        click(event, chartContext, config) {
          let _dt = config.config.series[config.seriesIndex].data[config.dataPointIndex]
          setSelectedBdeId(_dt.id)
          setBdeName(_dt.x)
        }
      }
    },
    title: {
      text: `${name} Data`,
    },
    toolbar: false,
  }

  useEffect(() => {

    let bdeData = {}
 

    for (let index = 0; index < filteredData.length; index++) {

      const d = filteredData[index];

      if (selectedTitle.name === "BDE") {
        {
          if (bdeData[d.created_by]) {
            bdeData[d.created_by] = bdeData[d.created_by] + (d.designer.length > 0 ? d.designer[0].amount : 0)
          } else {
            bdeData[d.created_by] = (d.designer.length > 0 ? d.designer[0].amount : 0)
          }
        }
      }
      else if (selectedTitle.name === "Customer") {
        {
          if (bdeData[d.customer_name]) {
            bdeData[d.customer_name] = bdeData[d.customer_name] + (d.designer.length > 0 ? d.designer[0].amount : 0)
          } else {
            bdeData[d.customer_name] = (d.designer.length > 0 ? d.designer[0].amount : 0)
          }
        }
      }
      else if (selectedTitle.name === "Region") {
        if (bdeData[d.region_alpha3]) {
          bdeData[d.region_alpha3] = bdeData[d.region_alpha3] + (d.designer.length > 0 ? d.designer[0].amount : 0)
        } else {
          bdeData[d.region_alpha3] = (d.designer.length > 0 ? d.designer[0].amount : 0)
        }
      }
    }

    let finalData = [{

      data: Object.keys(bdeData).map(c => {

        if (selectedTitle.name === "BDE") {
          let user = filteredData.find((item) => item.created_by === Number(c))
          // console.log(c)
          return {
            id: c,
            x: user.created_by_name,
            y: 10
          }
        }
        else if (selectedTitle.name === "Customer") {
          let user = filteredData.find((item) => item.customer_name === Number(c))
          // console.log(c)
          // console.log(filteredData)
          return {
            id: c,
            x: user.customer,
            y: bdeData[c]
          }
        }
        else if (selectedTitle.name === "Region") {
          let user = filteredData.find((item) => item.region_alpha3 === c)
          // console.log(c)
          return {
            id: c,
            x: user.region_name,
            y: bdeData[c]
          }
        }
      })
    }]
    setChartData(finalData)

  }, [filteredData, selectedTitle]);

  const titles = [
    { name: "BDE" },
    { name: "Customer"},
    { name: "Region"}
  ];

  const onTitleChange = (e) => {
    setSelecteDTitle(e.value);

    if (e.value.name === "Customer") {
      let _dt = (graphData[0].customer_name)
      setSelectedBdeId(_dt)
      setName("Customer")
    } else if (e.value.name === "Department") {
      let _dt = (graphData[0].industry_id)
      setSelectedBdeId(_dt)
      setName("Department")
    } else if (e.value.name === "Region") {
      let _dt = (graphData[0].region_alpha3)
      setSelectedBdeId(_dt)
      setName("Country")
    } else if (e.value.name === "BDE") {
      setName("Bde")
    }
  };


  let data = graphData.filter(dt => dt.po_confirmation == true)
  const sum = data.reduce((accumulator, object) => {
    return accumulator + (object.designer.length > 0 ? object.designer[0].amount : 0);
  }, 0)
  console.log(data)
 console.log(sum)
  let Invoice = 0;
  
  for (let i = 0; i < data.length; i++) {
    if (data[i].id) Invoice++;
  }

  const plannedRvn = plannedData.reduce((accumulator, object) => {
    return accumulator + Number(object.target_value);
  }, 0)

  return (
    <div className="card">
      
      <Box sx={{ flexGrow: 1, marginTop: 1.5, marginLeft: 1 }}>
        <Grid container>
          <Grid item xs={4} md={3}>
            <Card sx={{
              color: "orchid", width: 300,
              height: 90, backgroundColor: "#e91e63"
            }}>
              <CardContent sx={{ color: "black" }} >
                <div >
                  <Typography variant="h6"
                    sx={{
                      align: "center",
                      color: "#fafafa", marginLeft: 6, marginTop: 0
                    }}>
                    <h6>Select Date Range</h6>
                  </Typography>
                  <Calendar id="range" value={fromDate}
                    style={{ width: 400 }}
                    onChange={(e) => setFromDate(e.target.value)}
                    selectionMode="range" readOnlyInput />
                </div>

              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={4} md={2.5}>
            <Card sx={{
              color: "orchid", width: 220,
              height: 90, backgroundColor: "#2196f3",
            }}>
              <Typography variant="h6"
                sx={{
                  align: "center",
                  color: "#fafafa", marginLeft: 6, marginTop: 1
                }}>
                <h6>Graph Type</h6>
              </Typography>
              <Dropdown
                value={selectedTitle}
                marginLeft="202px"
                options={titles}
                onChange={onTitleChange}
                style={{ marginLeft: 4, marginTop: 2, width: 210, height: 40 }}
                optionLabel="name"
                placeholder="Select Graph"
              />
            </Card>
          </Grid>
          <Grid item xs={4} md={2}>
            <Card sx={{
              color: "orchid", width: 180,
              height: 90, backgroundColor: "#43a047"
            }}>
              <CardContent>
                <Typography variant="h6" sx={{
                  align: "center",
                  color: "#fafafa"
                }}>
                  <h5>{sum}</h5><h6>Total Revenue</h6>
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={4} md={2}>
            <Card sx={{
              color: "orchid", width: 180,
              height: 90, backgroundColor: "#ffb300"
            }}>
              <CardContent >
                <Typography variant="h6" sx={{
                  align: "center",
                  color: "#fafafa"
                }}>
                  <h5>{Invoice}</h5> <h6>Total Po's</h6>
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={4} md={2}>
            <Card sx={{
              color: "orchid", width: 180,
              height: 90, backgroundColor: "#ff5722"
            }}>
              <CardContent >
                <Typography variant="h6" sx={{
                  align: "center",
                  color: "#fafafa"
                }}>
                  <h5>{plannedRvn}</h5> <h6>Planned Revenue</h6>
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      <Divider />
      <div className="row">
        <div className="col-3"
          style={{ paddingLeft: "20px" }}>
          <ReactApexCharts
            options={options}
            series={chartData}
            type="treemap"
            width={340}
            height={300}
          />
        </div>
        <div className="col-5"
          style={{ paddingLeft: "30px" }}>
          <BdeDonutChart
            selectedBdeId={selectedBdeId}
            bdeName={bdeName}
            name={name}
            graphData={graphData}
            selectedTitle={selectedTitle}
          />
        </div>
        <div className="col-4"
          style={{ paddingLeft: "0px" }}>
          <PoBarGraph
            selectedBdeId={selectedBdeId}
            bdeName={bdeName}
            graphData={graphData}
            name={name}
            selectedTitle={selectedTitle}
          />
        </div>
      </div>
      <Divider />
      <div className="row">
        <div className="col-8"
          style={{ paddingLeft: "20px" }}>
          <DeptStackedGraph
            selectedBdeId={selectedBdeId}
            bdeName={bdeName}
            filteredData={filteredData}
            name={name}
            selectedTitle={selectedTitle}
          />
        </div>

      </div>
    </div>
  );
};
export default PoData;
