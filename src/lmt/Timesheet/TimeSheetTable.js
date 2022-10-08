import React, { useCallback, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { MenuItem, Select, TextField } from "@mui/material";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import Button from "@mui/material/Button";
import LeaveService from "./TimesheetService";
import moment from "moment";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import { OutlinedInput } from "@mui/material";
import dayjs from "dayjs";
import { connect } from "react-redux";
import {
  LineComponent1,
  LineComponent2,
  LineComponent3,
  LineComponent4,
  LineComponent5,
  LineComponent6,
  LineComponent7,
  LineComponent8,
  LineComponent9,
  LineComponent10,
  LineComponent11,
  LineComponent12,
  LineComponent13,
  LineComponent14,
  LineComponent15,
  LineComponent16,
  BoxComponent,
  BoxComponent1,
  BoxComponent3,
  BoxComponent4,
  BoxComponent5,
  BoxComponent6,
  BoxComponent7,
  BoxComponent8,
} from "./TimesheetStyles";

const leaveService = new LeaveService();

const TimeSheetTable = ({ user }) => {
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [holidaysData, setHolidaysData] = React.useState([]);
  const [profileDetail, setProfileDetail] = React.useState([]);
  const [compoffdetails, setCompoffDetails] = React.useState([]);
  const [timeSheetData, setTimeSheetData] = React.useState([]);
  const [values, setAge] = React.useState("");
  const [weeksOptions, setWeeksOptions] = useState([])
  const [options, setOptions] = useState({
    project_id: { choices: [] },
    project_code_assign_id: { choices: [] },
    project_part_id: { choices: [] },
    activity: { choices: [] },
    status: { choices: [] },
  });
  console.log(options)
  console.log(weeksOptions)
  // const [options, setOptions] = useState({
  //   project_id: { choices: [] },
  //   project_code_assign_id: { choices: [] },
  //   project_part_id: { choices: [] },
  //   activity: { choices: [] },
  //   status: { choices: [] },
  // });

  const handleChange = (event) => {
    setWeeksOptions(event.target.value);
  };

  let currentDate = new Date(); // get currentDate date
  console.log(currentDate)

  let first = currentDate.getDate() - currentDate.getDay(); // First day is the day of the month - the day of the week
  
  let firstday = new Date(currentDate.setDate(first + 1)).toUTCString();

  let seconday = new Date(currentDate.setDate(first + 2)).toUTCString();

  let thirday = new Date(currentDate.setDate(first + 3)).toUTCString();

  let fourth = new Date(currentDate.setDate(first + 4)).toUTCString();

  let fifth = new Date(currentDate.setDate(first + 5)).toUTCString();

  let sixth = new Date(currentDate.setDate(first + 6)).toUTCString();

  let seventh = new Date(currentDate.setDate(first + 7)).toUTCString();

  let mondays = firstday.substr(5, 12);

  let tuesdays = seconday.substr(5, 12);

  let wednesdays = thirday.substr(5, 12);

  let thursdays = fourth.substr(5, 12);

  let fridays = fifth.substr(5, 12);

  let saturdays = sixth.substr(5, 12);

  let sundays = seventh.substr(5, 12);

  let mondayDate = moment(mondays).format("YYYY-MM-DD");
  let tuesdayDate = moment(tuesdays).format("YYYY-MM-DD");
  let wednesdayDate = moment(wednesdays).format("YYYY-MM-DD");
  let thursdayDate = moment(thursdays).format("YYYY-MM-DD");
  let fridayDate = moment(fridays).format("YYYY-MM-DD");
  let saturdayDate = moment(saturdays).format("YYYY-MM-DD");
  let sundayDate = moment(sundays).format("YYYY-MM-DD");

  let date1 = moment(mondays).format("YYYY-MM-DDT00:00:00.000Z");
  let date2 = moment(sundays).format("YYYY-MM-DDT00:00:00.000Z");

  const [formValues, setFormValues] = useState([
    {
      project_id: "",
      project_code_assign_id: "",
      project_part_id: "",
      activity: "",
      status: "",
      estimated_hour: null,
      startdate: null,
      enddate: null,
      week_startd_date: moment(mondays).format("YYYY-MM-DD"),
      week_end_date: moment(sundays).format("YYYY-MM-DD"),
      timesheet_data: [],
    },
  ]);

  const handleFilterDate = (rowData) => {
    let _filteredData = rowData;

    if (date1) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.week_startd_date).isAfter(dayjs(date1) - 1)
      );
    }
    if (date2) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.week_end_date).isBefore(dayjs(date2) + 1)
      );
    }
    return _filteredData;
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
  }, []);

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  React.useEffect(() => {
    getHoliday();
    // getProfile();
  }, []);

  // const getProfile = useCallback(() => {
  //   if (user) {
  //     leaveService
  //       .getProfileDetails(user)
  //       .then((response) => setProfileDetail(response))
  //       .catch((err) => console.error(err));
  //   }
  // }, [user]);

  React.useEffect(() => {
    leaveService
      .getCompoffavaliedlDetails()
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }, []);

  function getHoliday() {
    leaveService
      .getHolidayData()
      .then((res) => setHolidaysData(res))
      .catch((err) => console.error(err));
  }


  const handleSubmit = () => {
    formValues.map((data) => {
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
          })
          .catch((err) => {
            console.error(err);
          });
      }
    });
  };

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

  let mondayColor,
    tuesdayColor,
    wednesdayColor,
    thursdayColor,
    fridayColor,
    saturdayColor,
    sundayColor;
  let newData = Leavedetails.concat(holidaysData, compoffdetails);

  {
    newData.map((Leavedetail) => {
      var days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];

      var sat = new Date(saturdays);
      var dayName1 = days[sat.getDay()];

      var sun = new Date(sundays);
      var dayName2 = days[sun.getDay()];

      var d = new Date(Leavedetail.from_date);
      var dayName = days[d.getDay()];
      var mondays1 = moment(firstday).format("YYYY-MM-DD");
      {
        if (
          dayName === "Monday" &&
          Leavedetail.leave_status === "Approved" &&
          Leavedetail.from_date === mondays1
        ) {
          mondayColor = "#ffee58";
        }
        if (
          dayName === "Monday" &&
          Leavedetail.leave_status === "Requested" &&
          Leavedetail.from_date === mondays1
        ) {
          mondayColor = "#ffb74d";
        } else if (Leavedetail.date === mondays1) {
          mondayColor = "#7e57c2";
        } else if (
          Leavedetail.level1_compoffc_status === "Requested" &&
          dayName === "Monday"
        ) {
          mondayColor = "#f48fb1";
        } else if (
          Leavedetail.level1_compoffc_status == "Approved" &&
          dayName === "Monday"
        ) {
          mondayColor = "#64ffda";
        } else if (
          Leavedetail.leave == "Halfday_Leave" &&
          dayName === "Monday" &&
          Leavedetail.leave_status === "Approved"
        ) {
          mondayColor = "#64b5f6";
        }
      }
    });
  }

  {
    newData.map((Leavedetail) => {
      var days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];
      var d = new Date(Leavedetail.from_date);
      var dayName = days[d.getDay()];
      var tuesday1 = moment(seconday).format("YYYY-MM-DD");

      if (
        dayName === "Tuesday" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === tuesday1
      ) {
        tuesdayColor = "#ffee58";
      }

      if (
        dayName === "Tuesday" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === tuesday1
      ) {
        tuesdayColor = "#ffb74d";
      } else if (Leavedetail.date === tuesday1) {
        tuesdayColor = "#7e57c2";
      }

      if (
        Leavedetail.level1_compoffc_status === "Requested" &&
        dayName === "Tuesday"
      ) {
        tuesdayColor = "#f48fb1";
      }
      if (
        Leavedetail.level1_compoffc_status == "Approved" &&
        dayName === "Tuesday"
      ) {
        tuesdayColor = "#64ffda";
      }
      if (
        Leavedetail.leave == "Halfday_Leave" &&
        dayName === "Tuesday" &&
        Leavedetail.leave_status === "Approved"
      ) {
        tuesdayColor = "#64b5f6";
      }
    });
  }
  {
    newData.map((Leavedetail) => {
      var days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];
      var d = new Date(Leavedetail.from_date);
      var dayName = days[d.getDay()];
      var wednesday1 = moment(thirday).format("YYYY-MM-DD");

      if (
        dayName === "Wednesday" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === wednesday1
      ) {
        wednesdayColor = "#ffee58";
      }
      if (
        dayName === "Wednesday" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === wednesday1
      ) {
        wednesdayColor = "#ffb74d";
      } else if (Leavedetail.date === wednesday1) {
        wednesdayColor = "#7e57c2";
      } else if (
        Leavedetail.level1_compoffc_status === "Requested" &&
        dayName === "Wednesday"
      ) {
        wednesdayColor = "#f48fb1";
      } else if (
        Leavedetail.level1_compoffc_status == "Approved" &&
        dayName === "Wednesday"
      ) {
        wednesdayColor = "#64ffda";
      } else if (
        Leavedetail.leave == "Halfday_Leave" &&
        dayName === "Wednesday" &&
        Leavedetail.leave_status === "Approved"
      ) {
        wednesdayColor = "#64b5f6";
      }
    });
  }
  {
    newData.map((Leavedetail) => {
      var days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];
      var d = new Date(Leavedetail.from_date);
      var dayName = days[d.getDay()];
      var thursday1 = moment(fourth).format("YYYY-MM-DD");

      if (
        dayName === "Thursday" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === thursday1
      ) {
        thursdayColor = "#ffee58";
      }
      if (
        dayName === "Thursday" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === thursday1
      ) {
        thursdayColor = "#ffb74d";
      } else if (Leavedetail.date === thursday1) {
        thursdayColor = "#7e57c2";
      } else if (
        Leavedetail.level1_compoffc_status === "Requested" &&
        dayName === "Thursday"
      ) {
        thursdayColor = "#f48fb1";
      } else if (
        Leavedetail.level1_compoffc_status == "Approved" &&
        dayName === "Thursday"
      ) {
        thursdayColor = "#64ffda";
      } else if (
        Leavedetail.leave == "Halfday_Leave" &&
        dayName === "Thursday" &&
        Leavedetail.leave_status === "Approved"
      ) {
        thursdayColor = "#64b5f6";
      }
    });
  }

  {
    newData.map((Leavedetail) => {
      var days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];
      var d = new Date(Leavedetail.from_date);
      var dayName = days[d.getDay()];
      var friday1 = moment(fifth).format("YYYY-MM-DD");

      if (
        dayName === "Friday" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === friday1
      ) {
        fridayColor = "#ffee58";
      }
      if (
        dayName === "Friday" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === friday1
      ) {
        fridayColor = "#ffb74d";
      } else if (Leavedetail.date === friday1) {
        fridayColor = "#7e57c2";
      } else if (
        Leavedetail.level1_compoffc_status === "Requested" &&
        dayName === "Friday"
      ) {
        fridayColor = "#f48fb1";
      } else if (
        Leavedetail.level1_compoffc_status == "Approved" &&
        dayName === "Friday"
      ) {
        fridayColor = "#64ffda";
      } else if (
        Leavedetail.leave === "Halfday_Leave" &&
        dayName === "Friday" &&
        Leavedetail.leave_status === "Approved"
      ) {
        fridayColor = "#64b5f6";
      }
    });
  }

  let handleTimesheetWeekChange = (i, e) => {
    let newFormValues = [...formValues];
    newFormValues[i][e.target.name] = e.target.value;
    setFormValues(newFormValues);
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

  // console.log(formValues);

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
        week_startd_date: moment(mondays).format("YYYY-MM-DD"),
        week_end_date: moment(sundays).format("YYYY-MM-DD"),
        timesheet_data: [],
      },
    ]);
  };

  let removeFormFields = (i) => {
    let newFormValues = [...formValues];
    newFormValues.splice(i, 1);
    setFormValues(newFormValues);
  };

  const getDataOrNull = (data = [], searchKey, searchValue, getKey) => {
    let found = data.find((d) => d[searchKey] === searchValue);
    if (found) {
      return found[getKey];
    }
    return null;
  };

  React.useEffect(() => {
    setWeeksOptions(getWeeksInMonth(2022, 9))
  }, []);

  function getWeeksInMonth(year, month){
         let monthStart     = moment().year(year).month(month).date(1);
         let monthEnd       = moment().year(year).month(month).endOf('month');
         let numDaysInMonth = moment().year(year).month(month).endOf('month').date();

         //calculate weeks in given month
         let weeks      = Math.ceil((numDaysInMonth + monthStart.day()) / 7);
         let weekRange  = [];
         let weekStart = moment().year(year).month(month).date(1);
         let i=0;

         while(i<weeks){
             let weekEnd   = moment(weekStart);

             if(weekEnd.endOf('week').date() <= numDaysInMonth && weekEnd.month() == month) {
                 weekEnd = weekEnd.endOf('week').format('LL');
             }else{
                 weekEnd = moment(monthEnd);
                 weekEnd = weekEnd.format('LL')
             }

             weekRange.push({
                 'weekStart': weekStart.format('LL'),
                 'weekEnd': weekEnd
             });

             weekStart = weekStart.weekday(7);
             i++;
         }

         return weekRange;
     }

      // setWeeksOptions(getWeeksInMonth(2022, 9))
      // {options.project_id.choices.map((name) => (
      //   <MenuItem key={name.value} value={name.value}>
      //     {name.display_name}
      //   </MenuItem>
      // ))}
  return (
    <div style={{ top: "30px", position: "relative", alignContent: "center" }}>
      <FormControl size="small" sx={{ width: "200px" }}>
        <InputLabel id="demo-simple-select-label">Select Week</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={weeksOptions.weekStart}
          size="small"
          label="Select Week"
          onChange={handleChange}
        >
          {weeksOptions.map((name, id) => (
            <MenuItem key={id}> 
            {name.weekStart}
              </MenuItem>

          ))}
          {/* <MenuItem value={10}>03-Oct to 09-Oct</MenuItem>
          <MenuItem value={20}>10-Oct to 16-Oct</MenuItem>
          <MenuItem value={30}>17-Oct to 23-Oct</MenuItem> */}
        </Select>
      </FormControl>
      <TableContainer
        component={Paper}
        sx={{ width: "1750px" }}
        className="table3"
      >
        <Table sx={{ width: "1500px" }}>
          <TableHead>
            <TableRow
              sx={{ height: "60px" }}
              style={{ backgroundColor: "#eceff1" }}
            >
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", paddingLeft: "50px" }}
              >
                project
              </TableCell>
              <TableCell
                align="left"
                sx={{
                  fontWeight: "600",
                  color: "black",
                  whiteSpace: "nowrap",
                  paddingLeft: "40px",
                }}
              >
                project code
              </TableCell>
              <TableCell
                align="left"
                sx={{
                  fontWeight: "600",
                  color: "black",
                  whiteSpace: "nowrap",
                  paddingLeft: "100px",
                }}
              >
                part no
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", paddingLeft: "50px" }}
              >
                <p style={{ position: "relative", left: "60px" }}>activities</p>
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", paddingLeft: "60px" }}
              >
                <p style={{ position: "relative", left: "80px" }}> est.hours</p>
              </TableCell>
              <TableCell
                align="left"
                sx={{
                  fontWeight: "600",
                  color: "black",
                  whiteSpace: "nowrap",
                  paddingLeft: "60px",
                }}
              >
                <p style={{ position: "relative", left: "100px" }}>
                  {" "}
                  start date{" "}
                </p>
              </TableCell>
              <TableCell
                align="left"
                sx={{
                  fontWeight: "600",
                  color: "black",
                  whiteSpace: "nowrap",
                  paddingLeft: "60px",
                }}
              >
                <p style={{ position: "relative", left: "160px" }}> end date</p>
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", paddingLeft: "60px" }}
              >
                <p style={{ position: "relative", left: "200px" }}> status</p>
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              >
                <p style={{ position: "relative", left: "200px" }}>Mon</p>{" "}
                <p
                  style={{
                    whiteSpace: "nowrap",
                    position: "relative",
                    left: "200px",
                  }}
                >
                  {mondays}{" "}
                </p>
              </TableCell>

              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", paddingLeft: "10px " }}
              >
                <p style={{ position: "relative", left: "160px" }}>Tue</p>
                <p
                  style={{
                    whiteSpace: "nowrap",
                    position: "relative",
                    left: "160px",
                  }}
                >
                  {tuesdays}{" "}
                </p>
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", paddingLeft: "20px " }}
              >
                <p style={{ position: "relative", left: "120px" }}>Wed</p>
                <p
                  style={{
                    whiteSpace: "nowrap",
                    position: "relative",
                    left: "120px",
                  }}
                >
                  {wednesdays}{" "}
                </p>
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              >
                <p style={{ position: "relative", left: "90px" }}>Thu</p>
                <p
                  style={{
                    whiteSpace: "nowrap",
                    position: "relative",
                    left: "90px",
                  }}
                >
                  {thursdays}{" "}
                </p>
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              >
                <p style={{ position: "relative", left: "60px" }}>Fri</p>
                <p
                  style={{
                    whiteSpace: "nowrap",
                    position: "relative",
                    left: "60px",
                  }}
                >
                  {fridays}{" "}
                </p>
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              >
                <p style={{ position: "relative", left: "40px" }}>Sat</p>
                <p
                  style={{
                    whiteSpace: "nowrap",
                    position: "relative",
                    left: "40px",
                  }}
                >
                  {saturdays}{" "}
                </p>
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              >
                <p style={{ position: "relative", left: "40px" }}>Sun</p>
                <p
                  style={{
                    whiteSpace: "nowrap",
                    position: "relative",
                    left: "40px",
                  }}
                >
                  {sundays}{" "}
                </p>
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              >
                <p style={{ position: "relative", left: "20px" }}> Total</p>
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {formValues.map((element, index) => {
              return (
                <TableRow key={index}>
                  <TableCell>
                    <FormControl fullWidth size="small">
                      <InputLabel
                        sx={{ textAlign: "center", alignContent: "center" }}
                        id="demo-simple-select-label"
                      >
                        {" "}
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
                        input={<OutlinedInput label=" Project" />}
                        MenuProps={MenuProps}
                      >
                        {options.project_id.choices.map((name) => (
                          <MenuItem key={name.value} value={name.value}>
                            {name.display_name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <BoxComponent sx={{ textAlign: "center" }}>
                      Total
                    </BoxComponent>
                  </TableCell>
                  <LineComponent1></LineComponent1>
                  <TableCell>
                    <FormControl
                      fullWidth
                      size="small"
                      style={{ position: "relative", right: "140px" }}
                    >
                      <InputLabel
                        sx={{ textAlign: "center", alignContent: "center" }}
                        id="demo-simple-select-label"
                      >
                        {" "}
                        Project Code
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label=" Project Code"
                        name="project_code_assign_id"
                        sx={{ width: "140px" }}
                        value={element.project_code_assign_id}
                        onChange={(e) => handleTimesheetWeekChange(index, e)}
                        input={<OutlinedInput label=" Project Code" />}
                        MenuProps={MenuProps}
                      >
                        {options.project_code_assign_id.choices.map((name) => (
                          <MenuItem key={name.value} value={name.value}>
                            {name.display_name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <BoxComponent1></BoxComponent1>
                  </TableCell>
                  <LineComponent2></LineComponent2>
                  <TableCell>
                    <FormControl
                      fullWidth
                      size="small"
                      style={{ position: "relative", right: "260px" }}
                    >
                      <InputLabel
                        sx={{ textAlign: "center", alignContent: "center" }}
                        id="demo-simple-select-label"
                      >
                        {" "}
                        Part No
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="Part No"
                        name="project_part_id"
                        sx={{ width: "140px" }}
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
                    <BoxComponent3></BoxComponent3>
                  </TableCell>
                  <LineComponent3></LineComponent3>
                  <TableCell>
                    <FormControl
                      fullWidth
                      size="small"
                      style={{ position: "relative", right: "390px" }}
                    >
                      <InputLabel
                        sx={{ textAlign: "center", alignContent: "center" }}
                        id="demo-simple-select-label"
                      >
                        {" "}
                        Activity
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="Activity"
                        name="activity"
                        sx={{ width: "140px" }}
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
                    <BoxComponent4></BoxComponent4>
                  </TableCell>
                  <TableCell>
                    <TextField
                      label="Hrs"
                      size="small"
                      type="number"
                      min={0}
                      name="estimated_hour"
                      style={{
                        position: "relative",
                        right: "400px",
                        width: "140px",
                      }}
                      value={element.estimated_hour}
                      onChange={(e) => handleTimesheetWeekChange(index, e)}
                    />
                    <div
                      style={{
                        width: "140px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                        position: "relative",
                        top: "49px",
                        right: "400px",
                      }}
                    ></div>
                  </TableCell>
                  <LineComponent4></LineComponent4>
                  <TableCell>
                    <TextField
                      sx={{ width: "180px" }}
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
                      style={{ position: "relative", right: "520px" }}
                    />
                    <BoxComponent5></BoxComponent5>
                  </TableCell>
                  <LineComponent5></LineComponent5>
                  <TableCell>
                    <TextField
                      sx={{ width: "180px" }}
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
                      style={{ position: "relative", right: "640px" }}
                    />
                    <BoxComponent6></BoxComponent6>
                  </TableCell>
                  <LineComponent6></LineComponent6>
                  <TableCell>
                    <FormControl
                      fullWidth
                      size="small"
                      style={{ position: "relative", right: "750px" }}
                    >
                      <InputLabel
                        sx={{ textAlign: "center", alignContent: "center" }}
                        id="demo-simple-select-label"
                      >
                        {" "}
                        Status
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label=" Status"
                        name="status"
                        sx={{ width: "140px" }}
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
                    <BoxComponent7></BoxComponent7>
                  </TableCell>
                  <LineComponent7></LineComponent7>
                  <TableCell
                    sx={{
                      fontSize: "16px",
                      position: "relative",
                      right: "860px",
                    }}
                  >
                    <TextField
                      label=" Hrs "
                      size="small"
                      disabled={mondayColor ? "#7e57c2" : ""}
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: mondayColor,
                      }}
                      type="number"
                      min={0}
                      name="entry_hour"
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          mondayDate,
                          "entry_hour"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_hour",
                          index,
                          mondayDate
                        )
                      }
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      maxRows={3}
                      disabled={mondayColor ? "#7e57c2" : ""}
                      name="entry_description"
                      size="small"
                      style={{ width: 100 }}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          mondayDate,
                          "entry_description"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_description",
                          index,
                          mondayDate
                        )
                      }
                    />
                    <BoxComponent8> </BoxComponent8>
                  </TableCell>
                  <LineComponent8></LineComponent8>
                  <TableCell
                    sx={{
                      fontSize: "16px",
                      position: "relative",
                      right: "940px",
                    }}
                  >
                    <TextField
                      label=" Hrs "
                      size="small"
                      // type="number"
                      name=" entry_hour"
                      disabled={tuesdayColor ? "#7e57c2" : ""}
                      type="number"
                      min={0}
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: tuesdayColor,
                      }}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          tuesdayDate,
                          "entry_hour"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_hour",
                          index,
                          tuesdayDate
                        )
                      }
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      // minRows={3}
                      maxRows={3}
                      disabled={tuesdayColor ? "#7e57c2" : ""}
                      name="entry_description"
                      style={{ width: 100, height: "70px" }}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          tuesdayDate,
                          "entry_description"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_description",
                          index,
                          tuesdayDate
                        )
                      }
                    />
                    <BoxComponent8> </BoxComponent8>
                  </TableCell>
                  <LineComponent9></LineComponent9>
                  <TableCell
                    sx={{
                      fontSize: "16px",
                      position: "relative",
                      right: "950px",
                    }}
                  >
                    <TextField
                      label=" Hrs "
                      size="small"
                      name="entry_hour"
                      disabled={wednesdayColor ? "#7e57c2" : ""}
                      type="number"
                      min={0}
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: wednesdayColor,
                      }}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          wednesdayDate,
                          "entry_hour"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_hour",
                          index,
                          wednesdayDate
                        )
                      }
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      maxRows={3}
                      disabled={wednesdayColor ? "#7e57c2" : ""}
                      name="entry_description"
                      style={{ width: 100 }}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          wednesdayDate,
                          "entry_description"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_description",
                          index,
                          wednesdayDate
                        )
                      }
                    />
                    <BoxComponent8> </BoxComponent8>
                  </TableCell>
                  <LineComponent10></LineComponent10>
                  <TableCell
                    sx={{
                      fontSize: "16px",
                      position: "relative",
                      right: "950px",
                    }}
                  >
                    <TextField
                      label=" Hrs "
                      size="small"
                      name="entry_hour"
                      disabled={thursdayColor ? "#7e57c2" : ""}
                      type="number"
                      min={0}
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: thursdayColor,
                      }}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          thursdayDate,
                          "entry_hour"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_hour",
                          index,
                          thursdayDate
                        )
                      }
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      maxRows={3}
                      disabled={thursdayColor ? "#7e57c2" : ""}
                      name="entry_description"
                      style={{ width: 100 }}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          thursdayDate,
                          "entry_description"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_description",
                          index,
                          thursdayDate
                        )
                      }
                    />
                    <BoxComponent8> </BoxComponent8>
                  </TableCell>
                  <LineComponent10></LineComponent10>
                  <TableCell
                    sx={{
                      fontSize: "16px",
                      position: "relative",
                      right: "950px",
                    }}
                  >
                    <TextField
                      label=" Hrs "
                      size="small"
                      name="entry_hour"
                      disabled={fridayColor ? "#7e57c2" : ""}
                      type="number"
                      min={0}
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: fridayColor,
                      }}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          fridayDate,
                          "entry_hour"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_hour",
                          index,
                          fridayDate
                        )
                      }
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      maxRows={3}
                      disabled={fridayColor ? "#7e57c2" : ""}
                      name="entry_description"
                      style={{ width: 100 }}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          fridayDate,
                          "entry_description"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_description",
                          index,
                          fridayDate
                        )
                      }
                    />
                    <BoxComponent8> </BoxComponent8>
                  </TableCell>
                  <LineComponent11></LineComponent11>
                  <TableCell
                    sx={{
                      fontSize: "16px",
                      position: "relative",
                      right: "960px",
                    }}
                  >
                    <TextField
                      size="small"
                      label=" Hrs "
                      name="entry_hour"
                      type="number"
                      min={0}
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: " #bdbdbd",
                      }}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          saturdayDate,
                          "entry_hour"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_hour",
                          index,
                          saturdayDate
                        )
                      }
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      maxRows={3}
                      name="entry_description"
                      style={{ width: 100 }}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          saturdayDate,
                          "entry_description"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_description",
                          index,
                          saturdayDate
                        )
                      }
                    />
                    <BoxComponent8></BoxComponent8>
                  </TableCell>
                  <LineComponent12></LineComponent12>
                  <TableCell
                    sx={{
                      fontSize: "16px",
                      position: "relative",
                      right: "960px",
                    }}
                  >
                    <TextField
                      size="small"
                      label="Hrs"
                      name="entry_hour"
                      type="number"
                      min={0}
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: "#bdbdbd",
                      }}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          sundayDate,
                          "entry_hour"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_hour",
                          index,
                          sundayDate
                        )
                      }
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      maxRows={3}
                      name="entry_description"
                      style={{ width: 100 }}
                      value={
                        getDataOrNull(
                          element.timesheet_data,
                          "entry_date",
                          sundayDate,
                          "entry_description"
                        ) || ""
                      }
                      onChange={(e) =>
                        handleDayDataChange(
                          e.target.value,
                          "entry_description",
                          index,
                          sundayDate
                        )
                      }
                    />
                    <BoxComponent8></BoxComponent8>
                  </TableCell>
                  <LineComponent13></LineComponent13>
                  <TableCell
                    sx={{
                      fontSize: "16px",
                      position: "relative",
                      right: "920px",
                    }}
                  >
                    {" "}
                    {getTotalHours(element.timesheet_data)}
                  </TableCell>
                  <LineComponent14></LineComponent14>
                  <TableCell
                    sx={{
                      fontSize: "16px",
                      position: "relative",
                      right: "950px",
                    }}
                  >
                    <Button onClick={() => removeFormFields(index)}>X</Button>{" "}
                  </TableCell>

                  <LineComponent15></LineComponent15>
                  <TableCell></TableCell>
                  <LineComponent16></LineComponent16>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <div style={{ position: "relative", top: "20px" }}>
        <Button
          variant="outlined"
          style={{ left: "520px" }}
          Disabled
          onClick={() => addFormFields()}
        >
          Add
        </Button>
        <Button
          // disabled={disable}
          variant="outlined"
          onClick={handleSubmit}
          style={{ marginLeft: "540px", width: "90px" }}
        >
          Save
        </Button>
        <Button
          variant="outlined"
          style={{ marginLeft: "20px", width: "200px" }}
        >
          Send for Approval
        </Button>
      </div>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};
export default connect(mapStateToProps)(TimeSheetTable);

// import moment from 'moment';

// function getWeeksInMonth(year, month){

//        var monthStart     = moment().year(year).month(month).date(1);
//        var monthEnd       = moment().year(year).month(month).endOf('month');
//        var numDaysInMonth = moment().year(year).month(month).endOf('month').date();

//        //calculate weeks in given month
//        var weeks      = Math.ceil((numDaysInMonth + monthStart.day()) / 7);
//        var weekRange  = [];
//        var weekStart = moment().year(year).month(month).date(1);
//        var i=0;

//        while(i<weeks){
//            var weekEnd   = moment(weekStart);

//            if(weekEnd.endOf('week').date() <= numDaysInMonth && weekEnd.month() == month) {
//                weekEnd = weekEnd.endOf('week').format('LL');
//            }else{
//                weekEnd = moment(monthEnd);
//                weekEnd = weekEnd.format('LL')
//            }

//            weekRange.push({
//                'weekStart': weekStart.format('LL'),
//                'weekEnd': weekEnd
//            });

//            weekStart = weekStart.weekday(7);
//            i++;
//        }

//        return weekRange;
//    } console.log(getWeeksInMonth(2022, 9))
