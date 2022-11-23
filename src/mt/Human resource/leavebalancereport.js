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
import { ValueService } from "ag-grid-community";
import json from "./jsondata.json";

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
  }, []);

  useEffect(() => {
    hrservice
      .getLeaveReport()
      .then((res) => setLeaveDates(res))
      .catch((err) => console.log(err));
  }, []);

  const leaveBalanced = leaveBalance.filter(
    (data) => data.work_zone === location && data.employee_type === employeetype
  );

  // console.log('leaveBalanced',leaveBalanced);

  //  leaveBalanced.map((d) => {
  //     const   balance = leavedates.filter((v) => v.employee_id === d.employee_id);

  //     const ad = balance.map((d)=>{
  //       let total =
  //         (new Date(d.to_date) - new Date(d.from_date)) / (3600 * 24 * 1000) + 1;

  //         // console.log("total",total,d.associate_name,d.from_date,d.employee_name)

  //       return{
  //         employee_id:d.employee_id,
  //         name:d.associate_name,
  //         total:total
  //       }
  //   })

  //   });

  const leaveDetailsData = React.useMemo(() => {
    return leavedates.map((d) => {
      let total =
        (new Date(d.to_date) - new Date(d.from_date)) / (3600 * 24 * 1000) + 1;
      return {
        ...d,
        total: total,
      };
    });
  }, [leavedates]);

  leaveBalanced.map((d) => {
    const balance = leaveDetailsData.filter((v) => v.employee_id === d.employee_id);
    console.log('balance', balance)
  });

  //  const approvedLeaves = React.useMemo(() => {
  //   let approvedSum = 0;

  //   for (let i = 0; i < leaveDetailsData.length; i++) {
  //       approvedSum += leaveDetailsData[i].total;
  //       // console.log("Approved Sum --,", approvedSum);
  //   }
  //   return approvedSum;
  // }, [leaveDetailsData]);
  // console.log(" approvedLeaves", approvedLeaves)
  console.log(" leaveDetailsData", leaveDetailsData)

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

      <Button
        variant="contained"
        style={{
          position: "relative",
          left: "555px",
          width: "100px",
          top: "60px",
        }}
      >
        Download
      </Button>
      <Box
        sx={{
          width: "100%",
          maxWidth: 1000,
          position: "relative",
          left: "400px",
          top: "100px",
          boxShadow: "5px 10px 18px #888888",
        }}
      >
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 550 }} aria-label="simple table">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#eceff1" }}>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  S.NO
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Employee Id
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Employee Name
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Location
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Employee Type
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Gender
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  DOJ
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {leaveBalanced.map((balancereport) => {
                return (
                  <TableRow>
                    <TableCell align="center">{balancereport.id}</TableCell>
                    <TableCell align="center">
                      {balancereport.employee_id}
                    </TableCell>
                    <TableCell align="center">
                      {balancereport.username}
                    </TableCell>
                    <TableCell align="center">
                      {balancereport.work_zone}
                    </TableCell>
                    <TableCell align="center">
                      {balancereport.employee_type}
                    </TableCell>
                    <TableCell align="center">{balancereport.sex}</TableCell>
                    <TableCell align="center">
                      {balancereport.date_of_joining}
                    </TableCell>
                    {/* <TableCell align="center">{balancereport.date_of_birth}</TableCell> */}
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

// https://codesandbox.io/s/fervent-scott-kvhhw?file=/src/App.js
// https://stackoverflow.com/questions/70819118/react-table-how-to-merge-tables-for-specific-column-and-cell-value
