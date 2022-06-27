import ReactApexCharts from "react-apexcharts";
import { useState, useEffect } from "react";
import BdeCustomer from "./InvcPolarChart";
import BdeDonutChart from "./InvcDonutChart";
import BdeBarGraph from "./InvcBarGraph";
import PlanningService from "../service"
import { Calendar } from "primereact/calendar";
import Card from '@mui/material/Card';
import { Divider } from 'primereact/divider';
import { Dropdown } from "primereact/dropdown";
import dayjs from "dayjs"
import BarChartDemo from "./StackedGraph";
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { CardContent, Typography } from '@mui/material';
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';


const chartService = new PlanningService();

const ApexChart1 = () => {

  const [chartData, setChartData] = useState([]);
  const [plannedData, setPlannedData] = useState([]);
  const [selectedBdeId, setSelectedBdeId] = useState([null]);
  const [graphData, setGraphData] = useState([]);
  // const [filteredData, setfilteredData] = useState([]);
  const [bdeName, setBdeName] = useState([]);
  const [name, setName] = useState("Bde");
  const [selectedTitle, setSelecteDTitle] = useState({ name: "BDE" });
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  // console.log(fromDate)
  const [filteredData, setfilteredData] = useState([]);

  let date = new Date(fromDate);
 let  year = date.getFullYear();
 

  useEffect(() => {
    chartService
      .getChartDetails()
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

  const handleFilterDate = () => {
    // console.log(graphData)
    let _filteredData = graphData
    if (fromDate[0]) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.created_on).isAfter(dayjs(fromDate[0])))
    }
    if (fromDate[1]) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.created_on).isBefore(dayjs(fromDate[1]))
      )
    }
    // console.log(_filteredData)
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
      text: `${name}'s Contribution`,
    },
    toolbar: false,
  }

  useEffect(() => {

    let bdeData = {}

    for (let index = 0; index < filteredData.length; index++) {
      const d = filteredData[index];

      if (selectedTitle.name === "BDE") {
        {
          if (bdeData[d.created_by_id]) {
            bdeData[d.created_by_id] = bdeData[d.created_by_id] + Number(d.total_amount)
          } else {
            bdeData[d.created_by_id] = Number(d.total_amount)
          }
        }
      } else if (selectedTitle.name === "Department") {
        {
          if (bdeData[d.industry_id]) {
            bdeData[d.industry_id] = bdeData[d.industry_id] + Number(d.total_amount)
          } else {
            bdeData[d.industry_id] = Number(d.total_amount)
          }
        }
      } else if (selectedTitle.name === "Customer") {
        {
          if (bdeData[d.customer_name]) {
            bdeData[d.customer_name] = bdeData[d.customer_name] + Number(d.total_amount)
          } else {
            bdeData[d.customer_name] = Number(d.total_amount)
          }
        }
      } else if (selectedTitle.name === "Region") {
        if (bdeData[d.region]) {
          bdeData[d.region] = bdeData[d.region] + Number(d.total_amount)
        } else {
          bdeData[d.region] = Number(d.total_amount)
        }
      }
    }

    let finalData = [{
      data: Object.keys(bdeData).map(c => {
        if (selectedTitle.name === "BDE") {
          let user = filteredData.find((item) => item.created_by_id === Number(c))
          return {
            id: c,
            x: user.created_by_name,
            y: bdeData[c]
          }
        } else if (selectedTitle.name === "Department") {
          let user = filteredData.find((item) => item.industry_id === Number(c))
          return {
            id: c,
            x: user.industry_name,
            y: bdeData[c]
          }
        } else if (selectedTitle.name === "Customer") {
          let user = filteredData.find((item) => item.customer_name === Number(c))
       
          return {
            id: c,
            x: user.customer,
            y: bdeData[c]
          }
        } else if (selectedTitle.name === "Region") {
          let user = filteredData.find((item) => item.region === (c))
          return {
            id: c,
            x: user.region,
            y: bdeData[c]
          }
        }
      })
    }]
    setChartData(finalData)

  }, [filteredData, selectedTitle]);

  const titles = [{ name: "BDE" },
  { name: "Customer" },
  { name: "Department" },
  { name: "Region" }];

  const onTitleChange = (e) => {
    setSelecteDTitle(e.value);

    if (e.value.name === "Customer") {
      let _dt = (filteredData[0].customer_name)
      setSelectedBdeId(_dt)
      setName("Customer")
    } else if (e.value.name === "Department") {
      let _dt = (filteredData[0].industry_id)
      setSelectedBdeId(_dt)
      setName("Department")
    } else if (e.value.name === "Region") {
      let _dt = (filteredData[0].region)
      setSelectedBdeId(_dt)
      setName("Country")
    } else if (e.value.name === "BDE") {
      setName("BDE")
    }
  };

  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
  }));

  const sum = graphData.reduce((accumulator, object) => {
    return accumulator + Number(object.total_amount);
  }, 0)

  let Invoice = 0;
  for (let i = 0; i < graphData.length; i++) {
    if (graphData[i].id) Invoice++;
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
              color: "orchid", width: 280,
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
                <Calendar id="range" value={fromDate} style={{marginLeft:15}}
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
                  <h5>{Invoice}</h5> <h6>Total Invoice's</h6>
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
            filteredData={filteredData}
            selectedTitle={selectedTitle}
          />
        </div>
        <div className="col-4"
          style={{ paddingLeft: "0px" }}>
          <BdeBarGraph
            selectedBdeId={selectedBdeId}
            bdeName={bdeName}
            filteredData={filteredData}
            name={name}
            selectedTitle={selectedTitle}
          />
        </div>
      </div>
      <Divider />
      <div className="row">
        <div className="col-5"
          style={{ paddingLeft: "20px" }}>
          <BdeCustomer
            selectedBdeId={selectedBdeId}
            bdeName={bdeName}
            filteredData={filteredData}
            name={name}
            selectedTitle={selectedTitle}
            width={240}
            height={320}
          />
        </div>
        <div className="col-7"
          style={{ paddingLeft: "30px", paddingRight: "20px" }}>
          <BarChartDemo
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
export default ApexChart1;
