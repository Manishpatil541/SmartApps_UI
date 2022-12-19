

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
import LeaveBalanceELService from "./consolidatedservice";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import styles from "../Consolidated.module.css";
import { ValueService } from "ag-grid-community";
import json from "./jsondata.json";
import { getMonth } from "date-fns";
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { CSVLink } from "react-csv";
import Grid from '@mui/material/Grid';

const leavebalanceELService = new LeaveBalanceELService();
const initialValues = {
  location: "",
  employeeName: "",
  designation: "",
  date: null,
};

export default function LeaveBalanceEL() {
  const [location, setLocation] = React.useState("");
  const [employeetype, setEmployeeType] = React.useState("");
  const [leaveBalance, setLeaveBalane] = React.useState([]);
  const [leavedates, setLeaveDates] = React.useState([]);
  const [options, setOptions] = useState({
    work_zone: { choices: [] },
    employee_type: { choices: [] },
  });

  const getOptions = () => {
    leavebalanceELService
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
    // leavebalanceELService
    // .getLeaveBalance()
    // .then((res) => setLeaveBalane(res))
    // .catch((err) => console.log(err));

    leavebalanceELService
      .getLeaveReport(`api/leave_application/leave-report/EL/?work_zone=${location}&employee_type=${employeetype}`)
      .then((res) => setLeaveDates(res))
      .catch((err) => console.log(err));
  }, [location, employeetype]);

  useEffect(() => {
    leavebalanceELService
      .getLeaveReport(`api/leave_application/leave-report/EL/`)
      .then((res) => setLeaveBalane(res))
      .catch((err) => console.log(err));
  }, [])


  // const leaveBalanced = leaveBalance.filter(
  //   (data) => data.work_zone === location && data.employee_type === employeetype
  // );


  //  const leavesReport = leaveBalanced.map(t1 => ({...t1, ...leavedates.find(t2 => t2.id === t1.id)}))

  //  console.log('leavesReport',leaveBalance)
  const headers = [
    { label: "Employee Id", key: "username" },
    { label: "Employee Name", key: "id" },
    { label: " Location", key: "work_zone" },
    { label: "Employee Type", key: "employee_type" },
    { label: "Gender", key: "gender" },
    { label: "DOJ", key: "doj" },
    { label: "CF", key: "carry_forword_leave" },
    { label: "April-2022", key: "April" },
    { label: "May-2022", key: "May" },
    { label: "June-2022", key: "June" },
    { label: "July-2022", key: "July" },
    { label: "Aug-2022", key: "August" },
    { label: "Sep-2022", key: "September" },
    { label: " Oct-2022", key: "October" },
    { label: "Nov-2022", key: "November" },
    { label: "Dec-2022", key: "December" },
    { label: "Jan-2023", key: "January" },
    { label: "Feb-2023", key: "February" },
    { label: "Mar-2023", key: "March" },
    { label: " EL Total", key: "EL_total" },
    { label: "Qtr 1", key: "Qtr_1" },
    { label: " Qtr 2", key: "Qtr_2" },
    { label: "Qtr 3", key: "Qtr_3" },
    { label: " Qtr 4", key: "Qtr_4" },
    { label: "EL+EL CF", key: "El_EL_CF" },
    { label: " EL bal", key: "available_leave" },
  ];

  const csvReport = {
    data: leaveBalance,
    headers: headers,
    filename: 'LeaveBalanceEL.csv'
  };

  return (
    <div>
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <label >
          <b>Select Location:</b>
        </label>
        <FormControl
          // className={styles.form}
          sx={{ minWidth: 170}}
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
      </Grid>
      {/* <br /> */}

      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <label>
          <b>Employee Type:</b>
        </label>
        <FormControl
          // className={styles.forms}
          sx={{ minWidth: 170, mt:2}}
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
        </FormControl>
      </Grid>


      {/* <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
        sx={{ ml: 23 }}
      > */}
        <CSVLink {...csvReport}><Button
        sx={{
        mx:23,}}
          variant="contained"
          color="primary">Export</Button>
        </CSVLink>
      {/* </Grid> */}
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <Box
          sx={{
            mx: 'auto',
            width: "80%",
            // maxWidth: 1400,
            // position: "relative",
            // left:'200px',
            // top: "50px",
            // boxShadow: "5px 10px 18px #888888",
          }}
        >
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 750 }} aria-label="simple table">
              <TableHead >
                <TableRow sx={{ backgroundColor: "orange" }}>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    S.NO
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Employee Id
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Employee Name
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Location
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Employee Type
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Gender
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    DOJ
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    CF
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    April-2022
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    May-2022
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    June-2022
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    July-2022
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Aug-2022
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Sep-2022
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Oct-2022
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Nov-2022
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Dec-2022
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Jan-2023
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Feb-2023
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Mar-2023
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    EL Total
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Qtr 1
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Qtr 2
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Qtr 3
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    Qtr 4
                  </TableCell>
                  <TableCell className={styles.vertical}
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    EL+EL CF
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px", padding: 0, borderLeft: '1px solid black' }}
                  >
                    EL bal
                  </TableCell>

                </TableRow>
              </TableHead>
              <TableBody>
                {leavedates.map((balancereport, index) => {
                  return (
                    <TableRow >
                      <TableCell align="center" className={styles.tablecell}>{index + 1}</TableCell>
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
                      <TableCell align="center" className={styles.tablecell}>{balancereport.April ? balancereport.April : 0}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.May ? balancereport.May : 0}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.June ? balancereport.June : 0}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.July ? balancereport.July : 0}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.August ? balancereport.August : 0}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.September ? balancereport.September : 0}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.October ? balancereport.October : 0}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.November ? balancereport.November : 0}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.December ? balancereport.December : 0}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.January ? balancereport.January : 0}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.February ? balancereport.February : 0}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.March ? balancereport.March : 0}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.EL_total}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.Quarter_1}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.Quarter_2}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.Quarter_3}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.Quarter_4}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.El_EL_CF}</TableCell>
                      <TableCell align="center" className={styles.tablecell}>{balancereport.available_leave}</TableCell>
                    </TableRow>
                  );
                })}

              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Grid>
    </div>
  );
}

