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
import styles from "../consolidated.module.css";
import data from "./data";
import { ValueService } from "ag-grid-community";
import json from "./jsondata.json";
import { getMonth } from "date-fns";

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
    hrservice
      .getLeaveBalance()
      .then((res) => setLeaveBalane(res))
      .catch((err) => console.log(err));

    hrservice
      .getLeaveReport()
      .then((res) => setLeaveDates(res))
      .catch((err) => console.log(err));
  }, []);


  // useEffect(() => {
  //   setLeaveDates1(json.EL);
  // }, []);

  const leaveBalanced = leaveBalance.filter(
    (data) => data.work_zone === location && data.employee_type === employeetype
  );


  const leavesReport = leaveBalanced.map(t1 => ({ ...t1, ...leavedates.find(t2 => t2.id === t1.id) }))

  console.log('leavesReport', leavesReport)

  return (
    <div>
      <label className={styles.label}>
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
      </FormControl>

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
          maxWidth: 1430,
          position: "relative",
          left: '200px',
          top: "50px",
          boxShadow: "5px 10px 18px #888888",
        }}
      >
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 750 }} aria-label="simple table">
            <TableHead >
              <TableRow sx={{ backgroundColor: "orange" }}>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  S.NO
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Employee Id
                </TableCell> 
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Employee Name
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Location
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Employee Type
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Gender
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  DOJ
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  CF
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  April-2022
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  May-2022
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  June-2022
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  July-2022
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Aug-2022
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Sep-2022
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Oct-2022
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Nov-2022
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Dec-2022
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Jan-2023
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Feb-2023
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Mar-2023
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  EL Total
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Qtr 1
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Qtr 2
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Qtr 3
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  Qtr 4
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  EL+EL CF
                </TableCell>
                <TableCell className={`${styles.vertical} ${styles.tablehead}`}
                  align="center"
                >
                  EL bal
                </TableCell>

              </TableRow>
            </TableHead>
            <TableBody>
              {leavesReport.map((balancereport) => {
                return (
                  <TableRow >
                    <TableCell align="center" className={styles.tablecell}>{balancereport.id}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.employee_id}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.username}</TableCell>
                    <TableCell align="center" className={styles.tablecell} >{balancereport.work_zone}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.employee_type}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.Gender}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.DOJ}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.carry_forword_leave}</TableCell>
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

