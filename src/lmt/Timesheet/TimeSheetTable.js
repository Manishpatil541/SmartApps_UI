import React, { useState, useContext } from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import Paper from "@mui/material/Paper";
import moment from "moment";
import ColorBox from "../Timesheet/ColorBox";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Checkbox from "@mui/material/Checkbox";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import LeaveService from "./TimesheetService";
import { ToastContext } from "../../providers/ToastProvider";

const leaveService = new LeaveService();

export default function Requestedtimesheet() {
  const [timeSheetData, setTimeSheetData] = React.useState([]);
  const [status, setStatus] = React.useState(null);
  const toast = useContext(ToastContext);


  let mon = new Date(weeks);

  let [monday, tuesday, wednesday, thursday, friday, saturday, sunday] = [
    1, 2, 3, 4, 5, 6, 7,
  ].map((v) => new Date(mon.getTime() + v * (24 * 60 * 60 * 1000)));

  let mondayDt = moment(monday).format("YYYY-MM-DD");
  let tuesdayDt = moment(tuesday).format("YYYY-MM-DD");
  let wednesdayDt = moment(wednesday).format("YYYY-MM-DD");
  let thursdayDt = moment(thursday).format("YYYY-MM-DD");
  let fridayDt = moment(friday).format("YYYY-MM-DD");
  let saturdayDt = moment(saturday).format("YYYY-MM-DD");
  let sundayDt = moment(sunday).format("YYYY-MM-DD");


  const INITIALDATA = [
    {
      project_id: " ",
      project_code_assign_id: "",
      project_part_id: "",
      activity: "",
      status: "",
      estimated_hour: null,
      startdate: null,
      enddate: null,
      week_startd_date: mondayDt  ,
      week_end_date:   sundayDt  ,
      timesheet_data: [],
    },
  ];

  let filteredData = timeSheetData.filter(
    (data) => data.approval_status === status
  );
  let Date1 = "20-11-22";
  const [checked, setChecked] = React.useState([true, false]);

  const [age, setAge] = React.useState("");

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  return (
    <div style={{ marginTop: "40px" }}>
      <TableContainer
        sx={{ marginTop: "10px", maxWidth: "1700px" }}
        component={Paper}
      >
        <Table sx={{}} aria-label="simple table">
          <TableHead sx={{ backgroundColor: "#e0e0e0", fontSize: "20px" }}>
            <TableRow style={{ backgroundColor: "#4db6ac" }}>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Project
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Project Code
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Part Number
              </TableCell>

              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Activities
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Est.Hours
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                StartDate
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                EndDate
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Status
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Mon
                {Date1}
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Tue
                {Date1}
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Wed
                {Date1}
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Thu
                {Date1}
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Fri
                {Date1}
              </TableCell>
              <TableCell
                align="left"
                sx={{
                  fontWeight: "600",
                  color: "black",
                  fontSize: "16px",
                  whiteSpace: "normal",
                  wordWrap: "break-word",
                }}
              >
                Sat
                {Date1}
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Sun
                {Date1}
              </TableCell>
              <TableCell
                align="left"
                sx={{
                  fontWeight: "600",
                  color: "black",
                  fontSize: "16px",
                  whiteSpace: "normal",
                  wordWrap: "break-word",
                }}
              >
                Total
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                <Box sx={{ minWidth: 120 }}>
                  <FormControl size="small" fullWidth>
                    <InputLabel id="demo-simple-select-label">
                      Project
                    </InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={age}
                      label="Age"
                      size="small"
                      onChange={handleChange}
                    >
                      <MenuItem value={10}>Ten</MenuItem>
                      <MenuItem value={20}>Twenty</MenuItem>
                      <MenuItem value={30}>Thirty</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </TableCell>
              <TableCell align="left">
                <Box sx={{ minWidth: 80 }}>
                  <FormControl size="small" fullWidth>
                    <InputLabel id="demo-simple-select-label">Code </InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={age}
                      label="Age"
                      size="small"
                      onChange={handleChange}
                    >
                      <MenuItem value={10}>Ten</MenuItem>
                      <MenuItem value={20}>Twenty</MenuItem>
                      <MenuItem value={30}>Thirty</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </TableCell>
              <TableCell align="left">
                <Box sx={{ minWidth: 80 }}>
                  <FormControl size="small" fullWidth>
                    <InputLabel id="demo-simple-select-label">Age</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={age}
                      label="Age"
                      size="small"
                      onChange={handleChange}
                    >
                      <MenuItem value={10}>Ten</MenuItem>
                      <MenuItem value={20}>Twenty</MenuItem>
                      <MenuItem value={30}>Thirty</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </TableCell>
              <TableCell align="left">
                <Box sx={{ minWidth: 80 }}>
                  <FormControl size="small" fullWidth>
                    <InputLabel id="demo-simple-select-label"></InputLabel>
                    <Select
                      sx={{
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={age}
                      label="Age"
                      size="small"
                      onChange={handleChange}
                    >
                      <MenuItem value={10}>Ten</MenuItem>
                      <MenuItem value={20}>Twenty</MenuItem>
                      <MenuItem value={30}>Thirty</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </TableCell>
              <TableCell align="left">
                <Box
                  sx={{
                    width: 70,
                    maxWidth: "100%",
                  }}
                >
                  <TextField
                    size="small"
                    sx={{
                      "& legend": { display: "none" },
                      "& fieldset": { top: 0 },
                    }}
                  />
                </Box>
              </TableCell>
              <TableCell align="left">
                <Box
                  sx={{
                    width: 70,
                    maxWidth: "100%",
                  }}
                >
                  <TextField
                    size="small"
                    sx={{
                      "& legend": { display: "none" },
                      "& fieldset": { top: 0 },
                    }}
                  />
                </Box>
              </TableCell>
              <TableCell align="left">
                <Box
                  sx={{
                    width: 70,
                    maxWidth: "100%",
                  }}
                >
                  <TextField
                    size="small"
                    sx={{
                      "& legend": { display: "none" },
                      "& fieldset": { top: 0 },
                    }}
                  />
                </Box>
              </TableCell>
              <TableCell component="th" scope="row">
                <Box sx={{ minWidth: 90 }}>
                  <FormControl size="small" fullWidth>
                    <InputLabel id="demo-simple-select-label">
                      Status
                    </InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={age}
                      label="Age"
                      size="small"
                      onChange={handleChange}
                    >
                      <MenuItem value={10}>Ten</MenuItem>
                      <MenuItem value={20}>Twenty</MenuItem>
                      <MenuItem value={30}>Thirty</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </TableCell>
              <TableCell component="th" scope="row" align="center">
                <TextField
                  size="small"
                  label="hrs"
                  sx={{
                    width: "50px",
                  }}
                />
                <TextField
                  multiline
                  maxRows={2}
                  sx={{
                    width: "75px",
                    "& legend": { display: "none" },
                    "& fieldset": { top: 0 },
                  }}
                />
              </TableCell>
              <TableCell component="th" scope="row" align="center">
                <TextField
                  size="small"
                  label="hrs"
                  sx={{
                    width: "50px",
                  }}
                />
                <TextField
                  multiline
                  maxRows={2}
                  sx={{
                    width: "75px",
                    "& legend": { display: "none" },
                    "& fieldset": { top: 0 },
                  }}
                />
              </TableCell>
              <TableCell component="th" scope="row" align="center">
                <TextField
                  size="small"
                  label="hrs"
                  sx={{
                    width: "50px",
                  }}
                />
                <TextField
                  multiline
                  maxRows={2}
                  sx={{
                    width: "75px",
                    "& legend": { display: "none" },
                    "& fieldset": { top: 0 },
                  }}
                />
              </TableCell>
              <TableCell component="th" scope="row" align="center">
                <TextField
                  size="small"
                  label="hrs"
                  sx={{
                    width: "50px",
                  }}
                />
                <TextField
                  multiline
                  maxRows={2}
                  sx={{
                    width: "75px",
                    "& legend": { display: "none" },
                    "& fieldset": { top: 0 },
                  }}
                />
              </TableCell>
              <TableCell component="th" scope="row" align="center">
                <TextField
                  size="small"
                  label="hrs"
                  sx={{
                    width: "50px",
                  }}
                />
                <TextField
                  multiline
                  maxRows={2}
                  sx={{
                    width: "75px",
                    "& legend": { display: "none" },
                    "& fieldset": { top: 0 },
                  }}
                />
              </TableCell>
              <TableCell component="th" scope="row" align="center">
                <TextField
                  size="small"
                  label="hrs"
                  sx={{
                    width: "50px",
                  }}
                />
                <TextField
                  multiline
                  maxRows={2}
                  sx={{
                    width: "75px",
                    "& legend": { display: "none" },
                    "& fieldset": { top: 0 },
                  }}
                />
              </TableCell>
              <TableCell component="th" scope="row" align="center">
                <TextField
                  size="small"
                  label="hrs"
                  sx={{
                    width: "50px",
                  }}
                />
                <TextField
                  multiline
                  maxRows={2}
                  sx={{
                    width: "75px",
                    "& legend": { display: "none" },
                    "& fieldset": { top: 0 },
                  }}
                />
              </TableCell>
              <TableCell component="th" scope="row" align="center">
                <TextField
                  size="small"
                  sx={{
                    width: "45px",
                    "& legend": { display: "none" },
                    "& fieldset": { top: 0 },
                  }}
                />
              </TableCell>
              <TableCell component="th" scope="row" align="center">
                <TextField
                  size="small"
                  sx={{
                    width: "45px",
                    "& legend": { display: "none" },
                    "& fieldset": { top: 0 },
                  }}
                />
              </TableCell>
            </TableRow>
          </TableBody>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#b2dfdb" }}>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              <TableCell sx={{ border:"1px solid black"  }} ></TableCell>
              
            </TableRow>
          </TableHead>
        </Table>
      </TableContainer>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center ",
        }}
      >
        <Button sx={{ marginTop: "3%", marginLeft: "5%" }} variant="contained">
          Add
        </Button>
        <Button sx={{ marginTop: "3%", marginLeft: "5%" }} variant="contained">
          Save
        </Button>
        <Button sx={{ marginTop: "3%", marginLeft: "5%" }} variant="contained">
          Send For Approval
        </Button>
      </div>
    </div>
  );
}
