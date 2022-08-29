import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import Mcompoffleaveapprovals from "./Mcompoffleaveapprovals"
import Chip from "@mui/material/Chip";
import Grid from '@mui/material/Grid';
import CompoffHistory from "../M_Compoff/compoffhistory"
import LeaveService from "../lmtservices";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Container, Typography, Button, FormControl, InputLabel } from "@mui/material";
import moment from "moment";
import dayjs from 'dayjs'
import Fuse from "fuse.js";

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const leaveService = new LeaveService();
export default function Mcompoff() {


  const [enable, setEnable] = React.useState(false);

  const [manager_comment, setcomment] = React.useState("");
  const [Selectstatus, setStatus] = React.useState("");
  const [value, setValue] = React.useState(0);
  const [Fromdate, setFormdate] = useState(null);
  const [Todate, setTodate] = useState(null);
  const [Compoffdetails, setCompoffDetails] = React.useState([]);
  const [name, setName] = React.useState("Rejected");
  const [projectDetailsData, setProjectDetailsData] = React.useState([]);
  const [filteredData, setfilteredData] = React.useState([]);
  const [query, setQuery] = React.useState("");
  const [employeename, setEmployeename] = React.useState(" ");
  const [options, setOptions] = React.useState({
    level1_compoffc_status: { choices: [] },


  });
  let newDate = moment(Fromdate).format("YYYY-MM-DD");
  let newDate1 = moment(Todate).format("YYYY-MM-DD");


  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChange1 = (newValue) => {
    setFormdate(newValue);
  };

  const handleChange2 = (newValue) => {
    setTodate(newValue);
  };


  const getOptions = () => {
    leaveService
      .getmanagercompoff()
      .then((data) => {
        setOptions(data.options);


      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getOptions();

  }, []);


  React.useEffect(() => {
    leaveService
      .getCompoffDetails("api/comp_off/apply_compoff/")
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }, [])




  const postManagercompoffcomment = (id) => {

    const data = {
      // manager_comment: manager_comment,
      level1_compoffc_status: manager_comment,
    };

    console.log(data)
    leaveService
      .patchManagercompoffcomment(id, data)
      .then((_) => {
        setcomment("");
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const handleFilterDate = () => {
    let _filteredData = Compoffdetails;
    if (Fromdate) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.from_date).isAfter(dayjs(Fromdate))
      );
    }
    if (Todate) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.from_date).isBefore(dayjs(Todate) + 1)
      );
    }
    setfilteredData(_filteredData);
  };
  React.useEffect(() => {
    handleFilterDate();
  }, [Fromdate, Todate]);


  const fuse = new Fuse(filteredData, {
    keys: ["employee_name_user", "employee_name "],
  });

  const results = fuse.search(query);
  const characherResults = query
    ? results.map((character) => character.item)
    : filteredData;

  function hadleOnSearch({ currentTarget }) {
    setQuery(currentTarget.value);
  }


console.log("characherResults",characherResults);

  return (

    <Box sx={{ width: "100%", position: "relative", top: "40px" }} >
      <Box sx={{ borderBottom: 1, borderColor: "divider" }} >
        <Tabs
          sx={{ marginLeft: "35%" }} className="Ecompofftab"
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab sx={{ marginRight: "10px", borderRadius: "15px" }} label="Compoff Approvals"{...a11yProps(0)} />
          <Tab sx={{ marginRight: "10px", borderRadius: "15px", }} label="Compoff Leave Approvals"{...a11yProps(1)} />

        </Tabs>
      </Box>




      <TabPanel value={value} index={0} style={{ position: "relative", right: "40px" }}>

        <Grid className=" " container spacing={2}      >

          <Grid item xs={12} sm={12} md={1} lg={2} xl={0} >

            <Typography>Search Employee</Typography>
            <TextField
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              // value={employeename}
              // onChange={hadleOnSearch}
              name="Search Employee"
              label="First Name"

              // onChange={(e) => setEmployeename(e.target.value)}
              value={query}
              onChange={hadleOnSearch}
              required
            />
          </Grid>
          <Grid item xs={12} sm={12} md={1} lg={2} xl={0} >
            <Typography>From Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="From Date"
                value={Fromdate}
                // onChange={(e) => setTodate(e.target.value)}
                onChange={handleChange1}
                renderInput={(params) => <TextField size="small" style={{ width: "180px", top: " " }} {...params} />}
                required
              />
            </LocalizationProvider>

          </Grid>
          <Grid item xs={12} sm={12} md={1} lg={2} xl={0} >
            <Typography>To Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="TO Date"
                value={Todate}
                // onChange={(e) => setTodate(e.target.value)}
                onChange={handleChange2}
                renderInput={(params) => <TextField size="small" style={{ width: "180px", top: " " }}  {...params} />}
                required
              />
            </LocalizationProvider>

          </Grid>
          <Grid item xs={12} sm={12} md={1} lg={2} xl={0} >
            <FormControl sx={{ m: 1, minWidth: 200 }} style={{ marginTop: "20px" }}>
              <InputLabel
                id="demo-simple-select-helper-label"

              >
                Swipe Status
            </InputLabel>

              <Select
                labelId="demo-simple-select-helper-label"
                id="demo-simple-select-helper"
                value={Selectstatus}

                label="Project Name"
                size="small"
                onChange={e => setStatus(e.target.value)}

              >
                {options.level1_compoffc_status.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={12} md={1} lg={2} xl={0} >
            <Button
              onClick={() => setEnable(!enable)}
              style={{
                position: "relative",
                top: "20px",
                left: "40px",
                backgroundColor: "#20ad96",
                color: "white"
              }}>Search</Button>
          </Grid>
          <Grid item xs={12} sm={12} md={1} lg={2} xl={0} >
            < Button variant="outlined" className="mcompoffbtn"
              style={{
                position: "relative",
                top: "20px",
                right: "60px",
                backgroundColor: "#20ad96",
                color: "white"
              }}>DownLoad</Button>
          </Grid>
        </Grid>
        {enable === true ?
          <div>

            <TableContainer component={Paper} style={{ position: "relative", top: "78px" }} >
              <Table sx={{ minWidth: 800 }} aria-label="simple table">
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#eceff1" }}>
                    <TableCell>S.No</TableCell>
                    <TableCell
                      align="center"
                      sx={{ fontWeight: "600", color: "black" }}
                    >
                      From Date
                </TableCell>
                    <TableCell
                      align="center"
                      sx={{ fontWeight: "600", color: "black" }}
                    >
                      To Date
              </TableCell>
                    <TableCell
                      align="right"
                      sx={{ fontWeight: "600", color: "black" }}
                      style={{ whiteSpace: "nowrap" }}
                    >
                      Compoff Requested By
              </TableCell>
                    <TableCell
                      align="right"
                      sx={{ fontWeight: "600", color: "black" }}
                      style={{ whiteSpace: "nowrap" }}
                    >
                      Employee Id
              </TableCell>
                    <TableCell
                      align="right"
                      sx={{ fontWeight: "600", color: "black" }}
                      style={{ whiteSpace: "nowrap" }}
                    >
                      CompOff Status
              </TableCell>
                    <TableCell
                      align="right"
                      sx={{ fontWeight: "600", color: "black" }}
                      style={{ whiteSpace: "nowrap" }}
                    >
                      Total Days
              </TableCell>
                    <TableCell
                      align="right"
                      sx={{ fontWeight: "600", color: "black" }}
                      style={{ whiteSpace: "nowrap" }}
                    >User Comment
              </TableCell>
                    <TableCell
                      align="right"
                      sx={{ fontWeight: "600", color: "black" }}
                    >
                      Manager Comment
              </TableCell>
                    <TableCell
                      align="right"
                      sx={{ fontWeight: "600", color: "black" }}
                    >
                      Action
              </TableCell>

                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredData.map((Compoffdetail) => {

                    var d = new Date(Compoffdetail.from_date);
                    d.setMonth(d.getMonth() + 3);

                    var cc = JSON.stringify(d);

                    var result = cc.substr(1, 10);
                    const date = new Date(Compoffdetail.from_date);
                    const date1 = new Date(Compoffdetail.to_date);
                    var totalseconds = Math.abs(date1 - date) / 1000;
                    var days = Math.floor(totalseconds / (60 * 60 * 24));
                    var name = Compoffdetail.employee_name_user.split('@gmail.com');



                    return (

                      <TableRow className="a">


                        {Selectstatus === Compoffdetail.level1_compoffc_status ? <>

                          <TableCell align="left">{Compoffdetail.id}</TableCell>
                          <TableCell align="center" style={{ whiteSpace: "nowrap" }}>{Compoffdetail.from_date}</TableCell>
                          <TableCell align="center" style={{ whiteSpace: "nowrap" }}>{Compoffdetail.to_date}</TableCell>

                          <TableCell align="center">{name}</TableCell>

                          <TableCell align="center">{Compoffdetail.employee_name}</TableCell>
                          <TableCell align="center">{Compoffdetail.level1_compoffc_status} </TableCell>
                          <TableCell align="center">{days + 1}</TableCell>

                          <TableCell align="center">{Compoffdetail.comment}</TableCell>
                          <TableCell align="center"><TextField label="  " onChange={(e) => setcomment(e.target.value)} /></TableCell>

                          <TableCell align="center"><div>
                            <button onClick={() => postManagercompoffcomment(Compoffdetail.id)} style={{ width: "80px" }}>Approve</button>
                            <button onClick={() => postManagercompoffcomment(Compoffdetail.id)} style={{ position: "relative", top: 10, width: "80px" }}>Reject</button>
                          </div></TableCell>
                        </> : ''}
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>

          </div> : ''}

      </TabPanel>



      <TabPanel value={value} index={1} style={{ position: "relative", top: " ", right: "40px" }}  >

        <Mcompoffleaveapprovals />
      </TabPanel>

    </Box>

  );
}

