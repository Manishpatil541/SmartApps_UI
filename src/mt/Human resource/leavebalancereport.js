

import React, { useState, useEffect } from "react";
import { Card } from "@mui/material";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import HRService from "./hrservice";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import styles from "../Consolidated.module.css";
import data from "./data";
import { ValueService } from "ag-grid-community";
import json from "./jsondata.json";
import { getMonth } from "date-fns";
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { CSVLink } from "react-csv";

const hrservice = new HRService();
const initialValues = {
  location: "",
  employeeName: "",
  designation: "",
  date: null,
};

export default function LeaveBalanceReport() {
  const [location, setLocation] = React.useState("");
  const [employeetype, setEmployeeType] = React.useState("");
  const [leaveBalance, setLeaveBalane] = React.useState([]);
  const [leavedates, setLeaveDates] = React.useState([]);
  const [options, setOptions] = useState({
    work_zone: { choices: [] },
    employee_type: { choices: [] },
  });
  
  const getOptions = () => {
    hrservice
      .getLeavebalanceOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  useEffect(() => {
    getOptions();
  }, []);

  useEffect(() => {
    // hrservice
      // .getLeaveBalance()
      // .then((res) => setLeaveBalane(res))
      // .catch((err) => console.log(err));

      hrservice
      .getLeaveReport()
      .then((res) => setLeaveDates(res))
      .catch((err) => console.log(err));
  }, []);

  // const leaveBalanced = leaveBalance.filter(
  //   (data) => data.work_zone === location && data.employee_type === employeetype
  // );

  
//  const leavesReport = leaveBalanced.map(t1 => ({...t1, ...leavedates.find(t2 => t2.id === t1.id)}))

//  console.log('leavesReport',leaveBalance)
const headers = [
  { label: "First Name", key: "username" },
  { label: "Project ID", key: "id" },
  { label: "Project Code", key: "age" },
  { label: "Part No", key: "age" },
  { label: "Employee", key: "user" },
  { label: "Entry Description", key: "project_desc" },
  { label: "Start Date", key: "start_date" }
];

const csvReport = {
  data: leavedates,
  headers: headers,
  filename: 'Clue_Mediator_Report.csv'
};
 
  return (
    <div>
      <CSVLink {...csvReport}><Button
        sx={{marginTop:"15px"}}
        align="left"
        variant="contained"
        color="primary">Generate Report</Button></CSVLink>
      {/* <label className={styles.label}>
        <b>Select Location:</b>
      </label>
      <FormControl
        className={styles.form}
        sx={{ minWidth: 170, m: 1 }}
        size="small"
      >
        <Select
          value={location}
          label="Age"
          onChange={(e) => setLocation(e.target.value)}
        >
          {options.work_zone.choices.map((name) => (
            <MenuItem key={name.value} value={name.value}>
              {name.display_name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <br />

      <label className={styles.labels}>
        <b>Employee Type:</b>
      </label>
      <FormControl
        className={styles.forms}
        sx={{ minWidth: 170, m: 1 }}
        size="small"
      >
        <Select
          value={employeetype}
          label="Age"
          onChange={(e) => setEmployeeType(e.target.value)}
        >
          {options.employee_type.choices.map((name) => (
            <MenuItem key={name.value} value={name.value}>
              {name.display_name}
            </MenuItem>
          ))}
        </Select>
      </FormControl> */}

      {/* <Button
        variant="contained"
        style={{
          position: "relative",
          left: "555px",
          width: "100px",
          top: "60px",
        }}
      >
        Download
      </Button> */}
      <Box
        sx={{
          width: "90%",
          maxWidth: 1400,
          position: "relative",
          left:'200px',
          // top: "50px",
          boxShadow: "5px 10px 18px #888888",
        }}
      >
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 750 }} aria-label="simple table">
            <TableHead >
              <TableRow sx={{ backgroundColor: "orange" }}>
                {/* <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0, borderLeft:'1px solid black'}}
                >
                  S.NO
                </TableCell> */}
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Employee Id
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Employee Name
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Location
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Employee Type
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Gender
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  DOJ
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  CF
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  April-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  May-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  June-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  July-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Aug-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Sep-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Oct-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Nov-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Dec-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Jan-2023
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Feb-2023
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" ,padding:0,borderLeft:'1px solid black'}}
                >
                  Mar-2023
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  EL Total
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black'}}
                >
                  Qtr 1
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" ,padding:0,borderLeft:'1px solid black'}}
                >
                  Qtr 2
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" ,padding:0,borderLeft:'1px solid black'}}
                >
                  Qtr 3
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Qtr 4
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" ,padding:0,borderLeft:'1px solid black'}}
                >
                  EL+EL CF
                </TableCell>
                <TableCell 
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  EL bal
                </TableCell>

              </TableRow>
            </TableHead>
            <TableBody>
              {leavedates.map((balancereport)=>{
                return (
                  <TableRow >
                    {/* <TableCell align="center" className={styles.tablecell}>{balancereport.id}</TableCell> */}
                    <TableCell align="center" className={styles.tablecell} >
                      {balancereport.id}
                    </TableCell>
                    <TableCell align="center" className={styles.tablecell}>
                      {balancereport.username}
                    </TableCell>
                    <TableCell align="center" className={styles.tablecell} >
                      {balancereport.work_zone}
                    </TableCell>
                    <TableCell align="center" className={styles.tablecell}>
                      {balancereport.employee_type}
                    </TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.gender}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>
                      {balancereport.doj}
                    </TableCell>
                    <TableCell align="center" className={styles.tablecell}>
                      {balancereport.carry_forword_leave}
                    </TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.April}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.May}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.June}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.July}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.August}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.September}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.October}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.November}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.December}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.January}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.February}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.March}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.EL_total}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.Qtr_1}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.Qtr_2}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.Qtr_3}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.Qtr_4}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.El_EL_CF}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.available_leave}</TableCell>
                  </TableRow>
                );
                  })}
             
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </div>
  );
}

