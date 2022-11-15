import React, { useState, useContext } from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import Paper from "@mui/material/Paper";
import moment from "moment";
import dayjs from "dayjs";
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
import { OutlinedInput } from "@mui/material";
import { ToastContext } from "../../providers/ToastProvider";
import HighlightOffRoundedIcon from "@mui/icons-material/HighlightOffRounded";

const leaveService = new LeaveService();

export default function Requestedtimesheet() {
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [holidaysData, setHolidaysData] = React.useState([]);
  const [profileDetail, setProfileDetail] = React.useState([]);
  const [compoffdetails, setCompoffDetails] = React.useState([]);
  const [timeSheetData, setTimeSheetData] = React.useState([]);
  const [weeksOptions, setWeeksOptions] = useState([]);
  const [weeks, setWeeks] = useState("");
  const [dt, setDt] = useState([]);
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

  let mondayDte = moment(mondayDt).format("YYYY-MM-DDT00:00:00.000Z");
  let sundayDte = moment(sundayDt).format("YYYY-MM-DDT00:00:00.000Z");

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
      week_startd_date: mondayDt,
      week_end_date: sundayDt,
      timesheet_data: [],
    },
  ];
  const [formValues, setFormValues] = useState(INITIALDATA);

  const [options, setOptions] = useState({
    project_id: { choices: [] },
    project_code_assign_id: { choices: [] },
    project_part_id: { choices: [] },
    activity: { choices: [] },
    status: { choices: [] },
  });

  const getOptions = () => {
    leaveService
      .getTimesheetOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getOptions();
  }, []);

  const handleFilterDate = (rowData) => {
    let _filteredData = rowData;

    if (mondayDte) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.week_startd_date).isAfter(dayjs(mondayDte) - 1)
      );
    }
    if (sundayDte) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.week_end_date).isBefore(dayjs(sundayDte) + 1)
      );
    }
    return _filteredData.length > 0 ? _filteredData : INITIALDATA;
  };

  const getTimesheet = () => {
    leaveService
      .getTimesheet()
      .then(
        (data) =>
          data && data.length > 0 && setFormValues(handleFilterDate(data))
      );
  };

  React.useEffect(() => {
    getTimesheet();
  }, [mondayDte]);

  // let filteredData = timeSheetData.filter(
  //   (data) => data.approval_status === status
  // );
  let Date1 = "20-11-22";

  const [age, setAge] = React.useState("");

  React.useEffect(() => {
    weeksOptions.length > 0 && setWeeks(weeksOptions[1].weekStart);
  }, [weeksOptions]);

  const handleChange = (e) => {
    setWeeks(e.target.value);
  };

  let handleTimesheetWeekChange = (i, e) => {
    let newFormValues = [...formValues];
    newFormValues[i][e.target.name] = e.target.value;
    setFormValues(newFormValues);
  };

  let date = new Date();
  let month = date.getMonth();
  let year = new Date().getFullYear();

  React.useEffect(() => {
    weeksOptions.length > 0 && setWeeks(weeksOptions[1].weekStart);
  }, [weeksOptions]);

  React.useEffect(() => {
    setWeeksOptions(getWeeksInMonth(year, month));
  }, []);

  function getWeeksInMonth(year, month) {
    let monthStart = moment().year(year).month(month).date(1);
    let monthEnd = moment().year(year).month(month).endOf("month");
    let numDaysInMonth = moment().year(year).month(month).endOf("month").date();
    //calculate weeks in given month
    let weeks = Math.ceil((numDaysInMonth + monthStart.day()) / 7);
    let weekRange = [];
    let weekStart = moment().year(year).month(month).date(1);
    let i = 0;

    while (i < weeks) {
      let weekEnd = moment(weekStart);

      if (
        weekEnd.endOf("week").date() <= numDaysInMonth &&
        weekEnd.month() == month
      ) {
        weekEnd = weekEnd.endOf("week").format("LL");
      } else {
        weekEnd = moment(monthEnd);
        weekEnd = weekEnd.format("LL");
      }

      weekRange.push({
        weekStart: weekStart.format("LL"),
      });

      weekStart = weekStart.weekday(7);
      i++;
    }
    return weekRange;
  }

  let addFormFields = () => {
    setFormValues([
      ...formValues,
      {
        project_id: "",
        project_code_assign_id: "",
        project_part_id: "",
        activity: "",
        status: "",
        estimated_hour: null,
        startdate: null,
        enddate: null,
        week_startd_date: mondayDt,
        week_end_date: sundayDt,
        timesheet_data: [],
      },
    ]);
  };

  let removeFormFields = (i) => {
    let newFormValues = [...formValues];
    newFormValues.splice(i, 1);
    setFormValues(newFormValues);
  };

  const handleSubmit = (isSendForApproval = false) => {
    formValues.map((data) => {
      if (isSendForApproval) {
        data = { ...data, approval_status: "Requested" };
      }
      if (data.id) {
        leaveService
          .putTimesheet(data.id, data)
          .then((res) => {
            getTimesheet();
          })
          .catch((err) => {
            console.error(err);
          });
      } else {
        leaveService
          .postTimesheet(data)
          .then((res) => {
            getTimesheet();
            setTimeSheetData(res);
            toast.showSuccess("TimeSheet Applied   Succssfully !!!!");
          })
          .catch((err) => {
            console.error(err);
          });
      }
    });
  };

  const handleDayDataChange = (value, key, index, dt) => {
    setFormValues(
      formValues.map((formValue, i) => {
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
              entry_date: dt,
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

  const getTotalHours = (data = []) => {
    if (data.length > 0) {
      return data.reduce((sum, ele) => {
        let result = Number(sum) || 0;

        return result + (Number(ele.entry_hour) || 0);
      }, 0);
    }
    return 0;
  };

  const disableSendForApproval = React.useMemo(() => {
    return formValues.some((d) => d.approval_status === "Requested");
  }, [formValues]);

  const getDataOrNull = (data = [], searchKey, searchValue, getKey) => {
    let found = data.find((d) => d[searchKey] === searchValue);
    if (found) {
      return found[getKey];
    }
    return null;
  };

  const ITEM_HEIGHT = 48;
  const ITEM_PADDING_TOP = 8;
  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 180,
      },
    },
  };

  return (
    <div style={{ marginTop: "40px" }}>
      <FormControl size="small" sx={{ width: "200px" }}>
        <InputLabel id="demo-simple-select-label">Select Week</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={weeks}
          size="small"
          label="Select Week"
          // onChange={(e) => setWeeks(e.target.value)}
          onChange={(e) => handleChange(e)}
        >
          {weeksOptions.map((name, id) => (
            <MenuItem key={id} value={name.weekStart}>
              {name.weekStart}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <TableContainer
        sx={{ marginTop: "10px", maxWidth: "1500px" }}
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
            {formValues.map((element, index) => {
              return (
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
                          label=" Project"
                          name="project_id"
                          sx={{ width: "140px" }}
                          value={element.project_id}
                          onChange={(e) => handleTimesheetWeekChange(index, e)}
                          // input={<OutlinedInput label=" Project" />}
                          MenuProps={MenuProps}
                        >
                          {options.project_id.choices.map((name) => (
                            <MenuItem key={name.value} value={name.value}>
                              {name.display_name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Box>
                  </TableCell>
                  <TableCell align="left">
                    <Box sx={{ minWidth: 80 }}>
                      <FormControl size="small" fullWidth>
                        <InputLabel id="demo-simple-select-label">
                          Code
                        </InputLabel>
                        <Select
                          labelId="demo-simple-select-label"
                          id="demo-simple-select"
                          label="Code"
                          name=" Project Code"
                          value={element.project_code_assign_id}
                          onChange={(e) => handleTimesheetWeekChange(index, e)}
                          input={<OutlinedInput label=" Code" />}
                          MenuProps={MenuProps}
                        >
                          {options.project_code_assign_id.choices.map(
                            (name) => (
                              <MenuItem key={name.value} value={name.value}>
                                {name.display_name}
                              </MenuItem>
                            )
                          )}
                        </Select>
                      </FormControl>
                    </Box>
                  </TableCell>
                  <TableCell align="left">
                    <Box sx={{ minWidth: 80 }}>
                      <FormControl size="small" fullWidth>
                        <InputLabel id="demo-simple-select-label">
                          Part No
                        </InputLabel>
                        <Select
                          labelId="demo-simple-select-label"
                          id="demo-simple-select"
                          label="Part No"
                          name="project_part_id"
                          value={element.project_part_id}
                          onChange={(e) => handleTimesheetWeekChange(index, e)}
                          input={<OutlinedInput label="Part No" />}
                          MenuProps={MenuProps}
                        >
                          {options.project_part_id.choices.map((name) => (
                            <MenuItem key={name.value} value={name.value}>
                              {name.display_name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Box>
                  </TableCell>
                  <TableCell align="left">
                    <Box sx={{ minWidth: 80 }}>
                      <FormControl size="small" fullWidth>
                        <InputLabel id="demo-simple-select-label">
                          {" "}
                          Activity
                        </InputLabel>
                        <Select
                          labelId="demo-simple-select-label"
                          id="demo-simple-select"
                          label="Activity"
                          name="activity"
                          value={element.activity}
                          onChange={(e) => handleTimesheetWeekChange(index, e)}
                          input={<OutlinedInput label="Activity" />}
                          MenuProps={MenuProps}
                        >
                          {options.activity.choices.map((name) => (
                            <MenuItem key={name.value} value={name.value}>
                              {name.display_name}
                            </MenuItem>
                          ))}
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
                        value={element.estimated_hour}
                        onChange={(e) => handleTimesheetWeekChange(index, e)}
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
                        sx={{ width: "80px" }}
                        id="outlined-basic"
                        variant="outlined"
                        size="small"
                        name="startdate"
                        type="datetime-local"
                        label=" "
                        value={
                          element.startdate
                            ? new Date(element.startdate)
                                .toISOString()
                                .split(".")[0]
                            : null
                        }
                        onChange={(e) => handleTimesheetWeekChange(index, e)}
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
                        sx={{ width: "80px" }}
                        id="outlined-basic"
                        size="small"
                        variant="outlined"
                        name="enddate"
                        type="datetime-local"
                        label=" "
                        value={
                          element.enddate
                            ? new Date(element.enddate)
                                .toISOString()
                                .split(".")[0]
                            : null
                        }
                        onChange={(e) => handleTimesheetWeekChange(index, e)}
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
                          label=" Status"
                          name="status"
                          value={element.status}
                          onChange={(e) => handleTimesheetWeekChange(index, e)}
                          input={<OutlinedInput label=" Status" />}
                          MenuProps={MenuProps}
                        >
                          {options.status.choices.map((name) => (
                            <MenuItem key={name.value} value={name.value}>
                              {name.display_name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Box>
                  </TableCell>
                  <TableCell component="th" scope="row" align="center">
                    <TextField
                      label=" Hrs "
                      size="small"
                      // disabled={mondayColor ? "#7e57c2" : ""}
                      sx={{
                        width: "50px",
                        // backgroundColor: mondayColor,
                      }}
                      name="entry_hour"
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          mondayDt,
                          "entry_hour"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_hour",
                          index,
                          mondayDt
                        )
                      }
                    />
                    <TextField
                      multiline
                      maxRows={2}
                      sx={{
                        width: "95px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          mondayDt,
                          "entry_description"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_description",
                          index,
                          mondayDt
                        )
                      }
                    />
                  </TableCell>
                  <TableCell component="th" scope="row" align="center">
                    <TextField
                      size="small"
                      label="hrs"
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          tuesdayDt,
                          "entry_hour"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_hour",
                          index,
                          tuesdayDt
                        )
                      }
                      sx={{
                        width: "50px",
                      }}
                    />
                    <TextField
                      multiline
                      maxRows={2}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          tuesdayDt,
                          "entry_description"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_description",
                          index,
                          tuesdayDt
                        )
                      }
                      sx={{
                        width: "95px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </TableCell>
                  <TableCell component="th" scope="row" align="center">
                    <TextField
                      size="small"
                      label="hrs"
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          wednesdayDt,
                          "entry_hour"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_hour",
                          index,
                          wednesdayDt
                        )
                      }
                      sx={{
                        width: "50px",
                      }}
                    />
                    <TextField
                      multiline
                      maxRows={2}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          wednesdayDt,
                          "entry_description"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_description",
                          index,
                          wednesdayDt
                        )
                      }
                      sx={{
                        width: "95px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </TableCell>
                  <TableCell component="th" scope="row" align="center">
                    <TextField
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          thursdayDt,
                          "entry_hour"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_hour",
                          index,
                          thursdayDt
                        )
                      }
                      size="small"
                      label="hrs"
                      sx={{
                        width: "50px",
                      }}
                    />
                    <TextField
                      multiline
                      maxRows={2}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          thursdayDt,
                          "entry_description"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_description",
                          index,
                          thursdayDt
                        )
                      }
                      sx={{
                        width: "95px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </TableCell>
                  <TableCell component="th" scope="row" align="center">
                    <TextField
                      size="small"
                      label="hrs"
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          fridayDt,
                          "entry_hour"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_hour",
                          index,
                          fridayDt
                        )
                      }
                      sx={{
                        width: "50px",
                      }}
                    />
                    <TextField
                      multiline
                      maxRows={2}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          fridayDt,
                          "entry_description"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_description",
                          index,
                          fridayDt
                        )
                      }
                      sx={{
                        width: "95px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </TableCell>
                  <TableCell component="th" scope="row" align="center">
                    <TextField
                      size="small"
                      label="hrs"
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          saturdayDt,
                          "entry_hour"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_hour",
                          index,
                          saturdayDt
                        )
                      }
                      sx={{
                        width: "50px",
                      }}
                    />
                    <TextField
                      multiline
                      maxRows={2}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          saturdayDt,
                          "entry_description"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_description",
                          index,
                          saturdayDt
                        )
                      }
                      sx={{
                        width: "95px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </TableCell>
                  <TableCell component="th" scope="row" align="center">
                    <TextField
                      size="small"
                      label="hrs"
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          sundayDt,
                          "entry_hour"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_hour",
                          index,
                          sundayDt
                        )
                      }
                      sx={{
                        width: "50px",
                      }}
                    />
                    <TextField
                      multiline
                      maxRows={2}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          sundayDt,
                          "entry_description"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_description",
                          index,
                          sundayDt
                        )
                      }
                      sx={{
                        width: "95px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </TableCell>
                  <TableCell component="th" scope="row" align="center">
                    <TextField
                      size="small"
                      value={getTotalHours(element.timesheet_data)}
                      sx={{
                        width: "45px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </TableCell>
                  <TableCell component="th" scope="row" align="center">
                    <Button
                      onClick={() => removeFormFields(index)}
                      href="#text-buttons"
                      color="error"
                    >
                      <HighlightOffRoundedIcon />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
          <TableHead>
            {formValues.map((element, index) => {
              return (
                <TableRow sx={{ backgroundColor: "#b2dfdb" }}>
                  <TableCell sx={{ border: "1px solid black", padding: "4px",  textAlign: "center" }}>
                    Total
                  </TableCell>
                  <TableCell
                    sx={{ border: "1px solid black", padding: "4px" }}
                  ></TableCell>
                  <TableCell
                    sx={{ border: "1px solid black", padding: "4px" }}
                  ></TableCell>
                  <TableCell
                    sx={{ border: "1px solid black", padding: "4px" }}
                  ></TableCell>
                  <TableCell
                    sx={{ border: "1px solid black", padding: "4px" }}
                  ></TableCell>
                  <TableCell
                    sx={{ border: "1px solid black", padding: "4px" }}
                  ></TableCell>
                  <TableCell
                    sx={{ border: "1px solid black", padding: "4px" }}
                  ></TableCell>
                  <TableCell
                    sx={{ border: "1px solid black", padding: "4px" }}
                  ></TableCell>
                  <TableCell
                    sx={{ border: "1px solid black", padding: "4px" }}
                  ></TableCell>
                  <TableCell
                    sx={{ border: "1px solid black", padding: "4px" }}
                  ></TableCell>
                  <TableCell
                    sx={{ border: "1px solid black", padding: "4px" }}
                  >
                  </TableCell>
                  <TableCell
                    sx={{ border: "1px solid black", padding: "4px" }}
                  ></TableCell>
                  <TableCell
                    sx={{ border: "1px solid black", padding: "4px" }}
                  ></TableCell>
                  <TableCell
                    sx={{ border: "1px solid black", padding: "4px" }}
                  ></TableCell>
                  <TableCell
                    sx={{ border: "1px solid black", padding: "4px" }}
                  ></TableCell>
                  <TableCell sx={{ border: "1px solid black", padding: "4px" , textAlign: "center"}}>
                  {getTotalHours(element.timesheet_data)}
                  </TableCell>
                  <TableCell
                    sx={{
                      border: "1px solid black",
                      padding: "4px",
                      textAlign: "center",
                    }}
                  >
                  </TableCell>
                </TableRow>
              );
            })}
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
        <Button
          disabled={disableSendForApproval}
          onClick={() => addFormFields()}
          sx={{ marginTop: "3%", marginLeft: "5%" }}
          variant="contained"
        >
          Add
        </Button>
        <Button
          disabled={disableSendForApproval}
          onClick={() => handleSubmit()}
          sx={{ marginTop: "3%", marginLeft: "5%" }}
          variant="contained"
        >
          Save
        </Button>
        <Button
          onClick={() => handleSubmit(true)}
          disabled={disableSendForApproval}
          sx={{ marginTop: "3%", marginLeft: "5%" }}
          variant="contained"
        >
          Send For Approval
        </Button>
      </div>
    </div>
  );
}
