import React, { useState, useContext, useEffect } from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import Paper from "@mui/material/Paper";
import ColorBox from "../EmployeeTimesheet/ColorBox";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Checkbox from "@mui/material/Checkbox";
import TextField from "@mui/material/TextField";
import LeaveService from "../ManagerServicePage";
import Button from "@mui/material/Button";
import moment from "moment";
import { ToastContext } from "../../../providers/ToastProvider";
import { connect } from "react-redux";

import CustomizedDialogs from "./TimeSheetDialogue";

const leaveService = new LeaveService();

function Requestedtimesheet({ user }) {
  const [Leavedetails, setLeaveDetails] = useState([]);
  const [compoffdetails, setCompoffDetails] = useState([]);
  const [holidaysData, setHolidaysData] = useState([]);
  const [timeSheetData, setTimeSheetData] = useState([]);
  const [managerComment, setManagerComment] = useState([]);
  const [status, setStatus] = useState(null);
  const [_, setIsTrue] = useState(false);
  const toast = useContext(ToastContext);
  const [filteredDt, setFilteredDt] = useState([]);
  const [weeks, setWeeks] = useState("");
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);



  useEffect(() => {
    let filteredData = timeSheetData.filter(
      (data) => data.approval_status === status
    );
    setFilteredDt(filteredData);
  }, [status, timeSheetData]);

  // let filteredData = timeSheetData.filter(
  //   (data) => data.approval_status === status
  // );



  const handleChangeCheck = (e) => {
    const { name, checked } = e.target;

    if (name === "allSelect") {
      let tempUser = filteredDt.map((dt) => {
        return { ...dt, isChecked: true };
      });

      setFilteredDt(tempUser);
    } else {
      let tempUser = filteredDt.map((dt) => {
        return dt.id === Number(name) ? { ...dt, isChecked: checked } : dt;
      });

      setFilteredDt(tempUser);
    }
  };


  useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    getHoliday();
  }, []);

  const getHoliday = () => {
    leaveService
      .getHolidayData()
      .then((res) => setHolidaysData(res))
      .catch((err) => console.error(err));
  };

   useEffect(() => {
    leaveService
      .getCompoffavaliedlDetails()
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }, []);

  const handleChange = (event) => {
    setStatus(event.target.value);
  };

  let mon = new Date(weeks);

  let [monday, tuesday, wednesday, thursday, friday, saturday, sunday] = [
    0, 1, 2, 3, 4, 5, 6,
  ].map((v) => new Date(mon.getTime() + v * (24 * 60 * 60 * 1000)));

  let mondayDt = moment(monday).format("YYYY-MM-DD");
  let tuesdayDt = moment(tuesday).format("YYYY-MM-DD");
  let wednesdayDt = moment(wednesday).format("YYYY-MM-DD");
  let thursdayDt = moment(thursday).format("YYYY-MM-DD");
  let fridayDt = moment(friday).format("YYYY-MM-DD");
  let saturdayDt = moment(saturday).format("YYYY-MM-DD");
  let sundayDt = moment(sunday).format("YYYY-MM-DD");

  const getTimesheet = () => {
    if (user.role === "CEO" || user.role === "HR Admin") {
      user && leaveService
        .getTimesheet(
          `api/timesheet/Apply_Timesheet/`
        )
        .then((data) => setTimeSheetData(data));
    }
    else {
      user && leaveService
        .getTimesheet(
          `api/timesheet/Apply_Timesheet/?employee_name__reports_to=${user.id}`
        )
        .then((data) => setTimeSheetData(data));
    }
  }

  useEffect(() => {
    getTimesheet();
  }, []);

  const handleChangeManagerComment = (value, index) => {
    managerComment[index] = value;
    setManagerComment(managerComment);
  };

  const handleSubmit = () => {

    let dt = timeSheetData.filter((d) => d.isChecked == true);

    dt.map((data, index) => {
      data = {
        ...data,
        approval_status: "Approved",
        manager_comment: managerComment[index],
      };

      leaveService
        .putTimesheetData(data.id, data)
        .then((res) => {
          toast.showSuccess("TimeSheet Approved  Succssfully !!!!");
          getTimesheet();
        })
        .catch((err) => {
          console.log(err);
        })
        .final(getTimesheet())
    });
  };

  const handleDayDataChange = (value, key, index, dt) => {
    setFilteredDt(
      filteredDt.map((formValue, i) => {
        if (index === i) {
          let foundIndex = formValue.timesheet_data.findIndex(
            (d) => d["entry_date"] === dt
          );

          let timesheet_data = formValue.timesheet_data;

          if (foundIndex > -1) {
            timesheet_data[foundIndex] = {
              ...timesheet_data[foundIndex],
              [key]: value,
            };
          } else {
            timesheet_data.push({
              entry_date:  "2023-03-20",
              [key]: value,
            });
          }
          return { ...formValue, timesheet_data: timesheet_data };
        } else {
          return formValue;
        }
      })
    );
  };

  const handleSubmitReject = () => {
    let dt = filteredDt.filter((d) => d.isChecked == true);
    dt.map((data, index) => {
      data = {
        ...data,
        approval_status: "Rejected",
        manager_comment: managerComment[index],
      };

      leaveService
        .putTimesheetData(data.id, data)
        .then((res) => {
          getTimesheet();
          toast.showSuccess("TimeSheet Rejected  Succssfully !!!!");
        })
        .catch((err) => {
          console.log(err);
        });
    });
  };

  const getDataOrNull = (data = [], searchKey, searchValue, getKey) => {
    const getDay = (datestring) => {
      let d = new Date(datestring);
      let dayName = d.toString().split(" ")[0];
      return dayName;
    };
    let found = data.find((d) => getDay(d[searchKey]) === searchValue);
    if (found) {
      return found[getKey];
    }
    return "";
  };

  

  const addDays = (date, n) => {
    const oneDayInMs = 86400 * 1000;
    return new Date(Date.parse(date) + n * oneDayInMs);
  };

  const getColor = (data = [], searchKey, searchValue, date) => {
    let dt = moment(date).format("YYYY-MM-DD");

    let ifholidayDtfound = holidaysData.find((item) => item.date === dt);
    let ifLeaveDtfound = Leavedetails.find((item) => item.from_date === dt);
    let ifCompOffDtfound = compoffdetails.find((item) => item.from_date === dt);

    if (ifholidayDtfound) {
      if (dt === ifholidayDtfound["date"]) {
        return "#7e57c2";
      }
    }
    if (ifLeaveDtfound) {
      if (
        dt === ifLeaveDtfound["from_date"] &&
        ifLeaveDtfound["leave_status"] == "Requested" &&
        ifLeaveDtfound["leave"] == "Fullday_Leave"
      ) {
        return "#ffb74d";
      }
      if (
        dt === ifLeaveDtfound["from_date"] &&
        ifLeaveDtfound["leave_status"] == "Approved" &&
        ifLeaveDtfound["leave"] == "Fullday_Leave"
      ) {
        return "#ffee58";
      }
      if (
        dt === ifLeaveDtfound["from_date"] &&
        ifLeaveDtfound["leave_status"] == "Approved" &&
        ifLeaveDtfound["leave"] == "Halfday_Leave"
      ) {
        return "#64b5f6";
      }
    }
    if (ifCompOffDtfound) {
      if (
        dt === ifCompOffDtfound["from_date"] &&
        ifCompOffDtfound["level1_compoffc_status"] == "Requested"
      ) {
        return "#f48fb1";
      }
      if (
        dt === ifCompOffDtfound["from_date"] &&
        ifCompOffDtfound["level1_compoffc_status"] == "Approved"
      ) {
        return "#64ffda";
      }
    }
    return "";
  };


  let colour = status === "Requested" ? "green" : "red";
  return (
    <div>
      <Box sx={{ minWidth: 120 }}>
        <FormControl
          sx={{ width: "200px", marginLeft: "40%" }}
          size="small"
          className="req"
        >
          <InputLabel>Status</InputLabel>
          <Select
            className="req2"
            sx={{ fullWidth: true }}
            variant="outlined"
            // value={age}
            label="Status"
            onChange={handleChange}
          >
            <MenuItem value={"Requested"}>Requested</MenuItem>
            <MenuItem value={"Not_Requested"}>Not-Requested</MenuItem>
          </Select>
        </FormControl>
      </Box>
      {status === null ? (
        ""
      ) : (
        <div style={{ marginTop: "40px" }}>
          <ColorBox />
          <TableContainer sx={{ marginTop: "10px" }} component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead sx={{ backgroundColor: "#e0e0e0", fontSize: "20px" }}>
                <TableRow style={{ backgroundColor: "#4db6ac" }}>
                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Select
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Employee ID
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Employee Name
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Week Start Date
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
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Tue
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Wed
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Thu
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Fri
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Sat
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Sun
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Manager Comment
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredDt.map((data, index) => (
                  <TableRow
                    key={index}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        name={data.id}
                        value={data?.isChecked}
                        checked={data?.isChecked || false}
                        onChange={handleChangeCheck}
                        disabled={status == "Not_Requested"}
                      />
                    </TableCell>
                    <TableCell align="left">
                      <Box
                        sx={{
                          width: 70,
                          maxWidth: "100%",
                        }}
                      >
                        {/* <SimpleDialogDemo variant="contained" onClick={() => setVisible(data.week_startd_date)} {data.employee_id} > */}
                        <CustomizedDialogs variant="contained" data={data.employee_id} timeSheetData={filteredDt}  > </CustomizedDialogs>
                      </Box>
                    </TableCell>
                    <TableCell align="left"> {data.employee_name}</TableCell>
                    <TableCell align="left">{data.week_startd_date}</TableCell>
                    <TableCell align="left">{data.approval_status}</TableCell>

                    <TableCell align="center">
                      <Box
                        // component="span"
                        sx={{
                          border: "2px solid green ",
                          height: 130,
                          width: 60,
                        }}
                      >
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Mon",
                              "entry_date"
                            ).split("-")[2] || ""
                          }
                           
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                          }}
                        />
                      
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Mon",
                              "entry_hour"
                            ) || ""
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                            input: { color: colour },
                            backgroundColor: getColor(
                              data.timesheet_data,
                              "entry_date",
                              "Mon",
                              addDays(data.week_startd_date, 0)
                            ),
                          }}
                        />
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Mon",
                              "manager_entry_hour"
                            ) || ""
                          }
                          onChange={(e) =>
                            handleDayDataChange(
                              e.target.value,
                              "manager_entry_hour",
                              index,
                              ( getDataOrNull(
                                data.timesheet_data,
                                "entry_date",
                                "Mon",
                                "entry_date"
                              ))
                            )
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                            input: { color: colour },
                            backgroundColor: getColor(
                              data.timesheet_data,
                              "entry_date",
                              "Mon",
                              addDays(data.week_startd_date, 0)
                            ),
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      <Box
                        sx={{
                          border: "2px solid green ",
                          height: 130,
                          width: 60,
                        }}
                      >
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Tue",
                              "entry_date"
                            ).split("-")[2] || ""
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                          }}
                        />
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Tue",
                              "entry_hour"
                            ) || ""
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                            input: { color: colour },
                            backgroundColor: getColor(
                              data.timesheet_data,
                              "entry_date",
                              "Tue",
                              addDays(data.week_startd_date, 1)
                            ),
                          }}
                        />
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Tue",
                              "manager_entry_hour"
                            ) || ""
                          }
                          onChange={(e) =>
                            handleDayDataChange(
                              e.target.value,
                              "manager_entry_hour",
                              index,
                              ( getDataOrNull(
                                data.timesheet_data,
                                "entry_date",
                                "Tue",
                                "entry_date"
                              ))
                            )
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                            input: { color: colour },
                            backgroundColor: getColor(
                              data.timesheet_data,
                              "entry_date",
                              "Tue",
                              addDays(data.week_startd_date, 1)
                            ),
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      <Box
                        sx={{
                          border: "2px solid green ",
                          height: 130,
                          width: 60,
                        }}
                      >
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Wed",
                              "entry_date"
                            ).split("-")[2] || " "
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                          }}
                        />
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Wed",
                              "entry_hour"
                            ) || ""
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                            input: { color: colour },
                            backgroundColor: getColor(
                              data.timesheet_data,
                              "entry_date",
                              "Wed",
                              addDays(data.week_startd_date, 2)
                            ),
                          }}
                        />
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Wed",
                              "manager_entry_hour"
                            ) || ""
                          }
                          onChange={(e) =>
                            handleDayDataChange(
                              e.target.value,
                              "manager_entry_hour",
                              index,
                              ( getDataOrNull(
                                data.timesheet_data,
                                "entry_date",
                                "Wed",
                                "entry_date"
                              ))
                            )
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                            input: { color: colour },
                            backgroundColor: getColor(
                              data.timesheet_data,
                              "entry_date",
                              "Wed",
                              addDays(data.week_startd_date, 2)
                            ),
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      <Box
                        sx={{
                          border: "2px solid green ",
                          height: 130,
                          width: 60,
                        }}
                      >
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Thu",
                              "entry_date"
                            ).split("-")[2] || " "
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                          }}
                        />
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Thu",
                              "entry_hour"
                            ) || ""
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                            input: { color: colour },
                            backgroundColor: getColor(
                              data.timesheet_data,
                              "entry_date",
                              "Thu",
                              addDays(data.week_startd_date, 3)
                            ),
                          }}
                        />
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Thu",
                              "manager_entry_hour"
                            ) || ""
                          }
                          onChange={(e) =>
                            handleDayDataChange(
                              e.target.value,
                              "manager_entry_hour",
                              index,
                              ( getDataOrNull(
                                data.timesheet_data,
                                "entry_date",
                                "Thu",
                                "entry_date"
                              ))
                            )
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                            input: { color: colour },
                            backgroundColor: getColor(
                              data.timesheet_data,
                              "entry_date",
                              "Thu",
                              addDays(data.week_startd_date, 3)
                            ),
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      <Box
                        sx={{
                          border: "2px solid green ",
                          height: 130,
                          width: 60,
                        }}
                      >
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Fri",
                              "entry_date"
                            ).split("-")[2] || " "
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                          }}
                        />
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Fri",
                              "entry_hour"
                            ) || ""
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                            input: { color: colour },
                            backgroundColor: getColor(
                              data.timesheet_data,
                              "entry_date",
                              "Fri",
                              addDays(data.week_startd_date, 4)
                            ),
                          }}
                        />
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Fri",
                              "manager_entry_hour"
                            ) || ""
                          }
                          onChange={(e) =>
                            handleDayDataChange(
                              e.target.value,
                              "manager_entry_hour",
                              index,
                              ( getDataOrNull(
                                data.timesheet_data,
                                "entry_date",
                                "Fri",
                                "entry_date"
                              ))
                            )
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                            input: { color: colour },
                            backgroundColor: getColor(
                              data.timesheet_data,
                              "entry_date",
                              "Fri",
                              addDays(data.week_startd_date, 4)
                            ),
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      <Box
                        sx={{
                          border: "2px solid green ",
                          height: 130,
                          width: 60,
                        }}
                      >
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Sat",
                              "entry_date"
                            ).split("-")[2] || " "
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                          }}
                        />
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Sat",
                              "entry_hour"
                            ) || ""
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                            input: { color: colour },
                            backgroundColor: getColor(
                              data.timesheet_data,
                              "entry_date",
                              "Sat",
                              addDays(data.week_startd_date, 5)
                            ),
                          }}
                        />
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Sat",
                              "manager_entry_hour"
                            ) || ""
                          }
                          onChange={(e) =>
                            handleDayDataChange(
                              e.target.value,
                              "manager_entry_hour",
                              index,
                              ( getDataOrNull(
                                data.timesheet_data,
                                "entry_date",
                                "Sat",
                                "entry_date"
                              ))
                            )
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                            input: { color: colour },
                            backgroundColor: getColor(
                              data.timesheet_data,
                              "entry_date",
                              "Sat",
                              addDays(data.week_startd_date, 5)
                            ),
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      <Box
                        sx={{
                          border: "2px solid green ",
                          height: 130,
                          width: 60,
                        }}
                      >
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Sun",
                              "entry_date"
                            ).split("-")[2] || ""
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                          }}
                        />
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Sun",
                              "entry_hour"
                            ) || " "
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                            input: { color: colour },
                            backgroundColor: "#bdbdbd",
                          }}
                        />
                        <TextField
                          size="small"
                          value={
                            getDataOrNull(
                              data.timesheet_data,
                              "entry_date",
                              "Sun",
                              "manager_entry_hour"
                            ) || " "
                          }
                          onChange={(e) =>
                            handleDayDataChange(
                              e.target.value,
                              "manager_entry_hour",
                              index,
                              ( getDataOrNull(
                                data.timesheet_data,
                                "entry_date",
                                "Sun",
                                "entry_date"
                              ))
                            )
                          }
                          sx={{
                            width: "45px",
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                            input: { color: colour },
                            backgroundColor: "#bdbdbd",
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      <Box
                        sx={{
                          width: 160,
                          maxWidth: "100%",
                        }}
                      >
                        <TextField
                          multiline
                          maxRows={3}
                          onChange={(e) =>
                            handleChangeManagerComment(e.target.value, index)
                          }
                          sx={{
                            "& legend": { display: "none" },
                            "& fieldset": { top: 0 },
                          }}
                        />
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {
            visible && (<>



              <CustomizedDialogs />

            </>)
          }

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
              onClick={handleChangeCheck}
              disabled={status == "Not_Requested"}
            >
              Select All
            </Button>
            <Button
              onClick={handleSubmit}
              sx={{ marginTop: "3%", marginLeft: "5%" }}
              variant="contained"
              color="success"
              disabled={status == "Not_Requested"}
            >
              Approve Selected
            </Button>
            <Button
              onClick={handleSubmitReject}
              sx={{ marginTop: "3%", marginLeft: "5%" }}
              variant="contained"
              color="error"
              disabled={status == "Not_Requested"}
            >
              Reject Selected
            </Button>
          </div>


        </div>
      )
      }
    </div >
  );
}


const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};
export default connect(mapStateToProps)(Requestedtimesheet);
