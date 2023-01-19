import React, { useState, useContext } from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import ServicePage from "./TS-SettingServicePage";
import moment from "moment";
// import { ToastContext } from "../../../../../providers/ToastProvider";


import { Toast } from "primereact/toast";
import Alert from '@mui/material/Alert';
import { ToastContext } from "../../providers/ToastProvider";

const timesheetService = new ServicePage();

export default function OpenTimesheet() {
  const [weeks, setWeeks] = useState(null);
  const [status, setStatus] = React.useState(null);
  const [timeSheetData, setTimeSheetData] = React.useState([]);
  const [OpenTimeSheetData, setOpenTimeSheetData] = React.useState([]);
  const toast = useContext(ToastContext);

  let date = moment(weeks).format("YYYY-MM-DD");
  console.log(timeSheetData[0]);

  // let filteredData = timeSheetData.filter((dt) => dt.week_startd_date == date);
  // console.log(filteredData);

  function getMondayOfCurrentWeek() {
    const today = new Date();
    const first = today.getDate() - today.getDay() + 1;
    const monday = new Date(today.setDate(first));
    return monday;
  }

  let currMonday = getMondayOfCurrentWeek();

  function getPreviousDay(currMonday, number) {
    let date = new Date(currMonday);
    const previous = new Date(date.getTime());
    previous.setDate(date.getDate() - number);
    return previous;
  }

  const handleChange = (e) => {
    setWeeks(e.target.value);
  };

  let listOfWeeks = [0, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70].map((t) =>
    getPreviousDay(currMonday, t).toString().slice(3, 16)
  );

  let filterDate = listOfWeeks.filter((dt) => new Date(dt) >= new Date(weeks));
  console.log(filterDate)
  console.log(new Date(weeks))

  const getTimesheet = () => {
    timesheetService.getTimesheet().then((data) => setTimeSheetData(data));
  };

  const getOpenTimesheetData = () => {
    timesheetService
      .getOpenTimesheet()
      .then((data) => setOpenTimeSheetData(data));
  };

  React.useEffect(() => {
    getOpenTimesheetData();
  }, []);

  React.useEffect(() => {
    getTimesheet();
  }, []);

  const handleSubmit = () => {
    let data = {
      modified_week: date,
    };
    timesheetService
      .postOpenTimesheet(data)
      .then((res) => {
        toast.showSuccess(" Modified  Succssfully !!!!");
        getOpenTimesheetData();
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const Dateformat = "DD-MM-YYYY"
  const timeformat = "hh:mm:ss a"

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center ",
        }}
      >
        <InputLabel sx={{ fontWeight: "bold" }} id="demo-simple-select-label">
          Open TimeSheet From the Week :{" "}
        </InputLabel>

        <Box>
          <FormControl size="small" sx={{ width: "200px" }}>
            <Select
              sx={{
                "& legend": { display: "none" },
                "& fieldset": { top: 0 },
              }}
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={weeks}
              size="small"
              label="Select Week"
              onChange={(e) => handleChange(e)}
            >
              {listOfWeeks.map((name, id) => (
                <MenuItem value={name}>{name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </div>

      <div style={{ marginTop: "40px" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center ",
          }}
        >
          <Button
            sx={{ marginTop: "3%", marginLeft: "5%" }}
            variant="contained"
            name="allSelect"
            onClick={() => handleSubmit()}
          >
            Update
          </Button>
        </div>
        <TableContainer sx={{ marginTop: "10px" }} component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead sx={{ backgroundColor: "#e0e0e0", fontSize: "20px" }}>
              <TableRow style={{ backgroundColor: "#4db6ac" }}>
                <TableCell
                  align="left"
                  sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                >
                  Date
                </TableCell>
                <TableCell
                  align="left"
                  sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                >
                  ModiFy By
                </TableCell>
                <TableCell
                  align="left"
                  sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                >
                  ModiFy Time
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {OpenTimeSheetData.map((data, index) => (
                <TableRow
                  key={index}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell align="left">{moment(data.modified_time).format(Dateformat)}</TableCell>
                  <TableCell align="left"> {data.creted_by_name}</TableCell>
                  <TableCell align="left">{moment(data.modified_time).format(timeformat)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      <Toast ref={toast} />
    </div>
  );
}
