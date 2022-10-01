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
import LeaveService from "../lmtservices";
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
  // const [timesheetData, setTimesheetData] = React.useState([]);
  const [profileDetail, setProfileDetail] = React.useState([]);

  console.log(user.id)
  let currentDate = new Date(); // get currentDate date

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

  let date1 = moment(mondays).format("YYYY-MM-DDT00:00:00.000Z");
  let date2 = moment(sundays).format("YYYY-MM-DDT00:00:00.000Z");

  const [Compoffdetails, setCompoffDetails] = React.useState([]);
  const [totalHrs, setTotalHrs] = React.useState("");
  const [timesheetData, setTimeSheetdata] = useState([
    {
      entry_day: "",
      entry_date: moment(mondays).format("YYYY-MM-DD"),
      entry_hour: "",
      entry_description: "",
      employee_name: user.id,
      // timesheet_row_id: "",
    },
  ]);

  const [formValues, setFormValues] = useState([
    {
      project_id: "",
      project_code_assign_id: "",
      project_part_id: "",
      activity: "",
      status: "",
      estimated_hour: "",
      startdate: "",
      enddate: "",
      week_startd_date: moment(mondays).format("YYYY-MM-DD"),
      week_end_date: moment(sundays).format("YYYY-MM-DD"),
    },
  ]);

  console.log(formValues, "suck");

  const handleFilterDate = (rowData) => {
    let _filteredData = rowData;

    if (date1) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.startdate).isAfter(dayjs(date1) - 1)
      );
    }
    if (date2) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.enddate).isBefore(dayjs(date2) + 1)
      );
    }
    return _filteredData;
  };
  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  React.useEffect(() => {
    leaveService
      .getTimeSheetRowdata()
      .then((rowData) => {
        leaveService.getTimeSheetdata().then((timeSheetData) => {
          // assignTimeSheetRowData(rowData, timeSheetData);
        });
      })
      .catch((err) => console.error(err));
  }, []);

  const assignTimeSheetRowData = (rowData, timesheetData) => {
    let timesheetRowData = handleFilterDate(rowData);

    const formvalue = timesheetRowData.map((d) => {
      let mondayData = timesheetData.find(
        (dt) =>
          dt.timesheet_row_id === d.id &&
          dt.entry_date === moment(mondays).format("YYYY-MM-DD")
      );

      let tuesdayData = timesheetData?.find(
        (dt) =>
          dt.timesheet_row_id === d.id &&
          dt.entry_date === moment(tuesdays).format("YYYY-MM-DD")
      );
      let wednesdayData = timesheetData?.find(
        (dt) =>
          dt.timesheet_row_id === d.id &&
          dt.entry_date === moment(wednesdays).format("YYYY-MM-DD")
      );
      let thursdayData = timesheetData?.find(
        (dt) =>
          dt.timesheet_row_id === d.id &&
          dt.entry_date === moment(thursdays).format("YYYY-MM-DD")
      );
      let fridayData = timesheetData?.find(
        (dt) =>
          dt.timesheet_row_id === d.id &&
          dt.entry_date === moment(fridays).format("YYYY-MM-DD")
      );
      let saturdaydata = timesheetData?.find(
        (dt) =>
          dt.timesheet_row_id === d.id &&
          dt.entry_date === moment(saturdays).format("YYYY-MM-DD")
      );
      let sundaydata = timesheetData?.find(
        (dt) =>
          dt.timesheet_row_id === d.id &&
          dt.entry_date === moment(sundays).format("YYYY-MM-DD")
      );
      setTotalHrs(
        (mondayData?.entry_hour || 0) +
          (tuesdayData?.entry_hour || 0) +
          (saturdaydata?.entry_hour || 0) +
          (sundaydata?.entry_hour || 0) +
          (wednesdayData?.entry_hour || 0) +
          (thursdayData?.entry_hour || 0) +
          (fridayData?.entry_hour || 0)
      );
      return {
        project_id: d.project_id,
        projectcode: d.project_code_assign_id,
        partNumber: d.project_part_id,
        activity: d.activity,
        status: d.status,
        hours: d.estimated_hour,
        startdate: d.startdate,
        enddate: d.enddate,
        mondayhrs: mondayData?.entry_hour || "",
        tuesdayhrs: tuesdayData?.entry_hour || "",
        wednesdayhrs: wednesdayData?.entry_hour || "",
        thursdayhrs: thursdayData?.entry_hour || "",
        fridayhrs: fridayData?.entry_hour || "",
        saturdayhrs: saturdaydata?.entry_hour || "",
        sundayhrs: sundaydata?.entry_hour || "",
        mondaycmmt: mondayData?.entry_description || "",
        tuesdaycmmt: tuesdayData?.entry_description || "",
        wednesdaycmmt: wednesdayData?.entry_description || "",
        thursdaycmmt: thursdayData?.entry_description || "",
        fridaycmmt: fridayData?.entry_description || "",
        saturdaycmmt: saturdaydata?.entry_description || "",
        sundaycmmt: sundaydata?.entry_description || "",
        mondaydate: mondayData?.entry_date || "",
        tuesdaydate: tuesdayData?.entry_date || "",
        wednesdaydate: wednesdayData?.entry_date || "",
        thursdaydate: thursdayData?.entry_date || "",
        fridaydate: fridayData?.entry_date || "",
        saturdate: saturdaydata?.entry_date || "",
        sundaydate: sundaydata?.entry_date || "",
      };
    });
    // formvalue.length > 0 && setFormValues(formvalue);
  };

  React.useEffect(() => {
    getHoliday();
    getProfile();
  }, []);

  const getProfile = useCallback(() => {
    if (user) {
      leaveService
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  // React.useEffect(() => {
  //   leaveService
  //     .getTimeSheetdata()
  //     .then((res) => setTimesheetData(res))
  //     .catch((err) => console.error(err));
  // }, []);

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

  const [options, setOptions] = useState({
    project_id: { choices: [] },
    project_code_assign_id: { choices: [] },
    project_part_id: { choices: [] },
    activity: { choices: [] },
    status: { choices: [] },
  });

  const handleSubmit = () => {
    formValues.map((dt) => {
      let data = {
        project_id: dt.project_id,
        project_code_assign_id: dt.project_code_assign_id,
        project_part_id: dt.project_part_id,
        activity: dt.activity,
        status: dt.status,
        estimated_hour: dt.hours,
        startdate: dt.startdate,
        enddate: dt.enddate,
        week_startd_date: dt.week_startd_date,
        timesheet_row: timesheetData,
      };
      leaveService
        .postTimesheet(data)
        .then((res) => {
          // onSubmitHandleRowData(dt, res.id);
        })
        .catch((err) => {
          console.error(err);
        });
    });
  };

  const onSubmitHandleRowData = (dt, id) => {
    const days = [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
      "sunday",
    ];
    console.log(dt);
    days.forEach((day) =>
      setTimeSheetdata({
        entry_hour: dt[`${day}hrs`],
        entry_description: dt[`${day}cmmt`],
        entry_day: "",
        entry_date: dt[`${day}date`],
        timesheet_row_id: id,
      })
    );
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
  let newData = Leavedetails.concat(holidaysData, Compoffdetails);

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

      // if (dayName1 === "Saturday" || dayName2 === "sundays") {
      //   saturdayColor = "#bdbdbd";
      //   sundayColor = "#e0e0e0";
      // }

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
          Compoffdetails.level1_compoffc_status === "Requested" &&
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
      } else if (
        Leavedetail.level1_compoffc_status === "Requested" &&
        dayName === "Tuesday"
      ) {
        tuesdayColor = "#f48fb1";
      } else if (
        Leavedetail.level1_compoffc_status == "Approved" &&
        dayName === "Tuesday"
      ) {
        tuesdayColor = "#64ffda";
      } else if (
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
        Leavedetail.leave == "Halfday_Leave" &&
        dayName === "Friday" &&
        Leavedetail.leave_status === "Approved"
      ) {
        fridayColor = "#64b5f6";
      }
    });
  }

  let handleChange = (i, e) => {
    let newFormValues = [...formValues];
    newFormValues[i][e.target.name] = e.target.value;
    setFormValues(newFormValues);
  };

  // const handleOnChange = (value, key, index) => {
  //   const days = [
  //     "monday",
  //   ];
  //   days.forEach((day) =>
  //     setTimeSheetdata({
  //       entry_hour: dt[`${day}hrs`],
  //       entry_description: dt[`${day}cmmt`],
  //       entry_day: "",
  //       entry_date: dt[`${day}date`],
  //     })
  //   );
  // };

  const handleOnChange = (value, key, index) => {
    setTimeSheetdata(
      timesheetData.map((data, i) => {
        if (index === i) {
          data[key] = value;
          return data;
        } else {
          return data;
        }
      })
    );
  };

  let addFormFields = () => {
    setFormValues([
      ...formValues,
      {
        project_name: "",
        projectcode: "",
        partNumber: "",
        activity: "",
        status: "",
        hours: "",
        startdate: "",
        enddate: "",
        mondayhrs: "",
        tuesdayhrs: "",
        wednesdayhrs: "",
        thursdayhrs: "",
        fridayhrs: "",
        week_startd_date: "",
        mondaydate: "",
        tuesdaydate: "",
        wednesdaydate: "",
        thursdaydate: "",
        fridaydate: "",
        saturdate: "",
        sundaydate: "",
      },
    ]);
  };

  let removeFormFields = (i) => {
    let newFormValues = [...formValues];
    newFormValues.splice(i, 1);

    setFormValues(newFormValues);
  };

  return (
    <div style={{ top: "30px", position: "relative", alignContent: "center" }}>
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
                        // value={element.project_id || ""}
                        onChange={(e) => handleChange(index, e)}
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
                      {/* <h4 style={{ position: "relative", top: "10px" }}>
                        Total
                      </h4>{" "} */}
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
                        // value={element.projectcode || ""}
                        // onChange={(e) =>handleChange(e.target.value, "project_code_assign_id", index)}
                        onChange={(e) => handleChange(index, e)}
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
                        // value={element.partNumber || ""}
                        onChange={(e) => handleChange(index, e)}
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
                        // value={element.activity || ""}
                        onChange={(e) => handleChange(index, e)}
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
                      name="hours"
                      style={{
                        position: "relative",
                        right: "400px",
                        width: "140px",
                      }}
                      // value={element.hours || ""}
                      onChange={(e) => handleChange(index, e)}
                      // onChange={(e) =>handleChange(e.target.value, key, index)}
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
                      // value={element.startdate || ""}
                      onChange={(e) => handleChange(index, e)}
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
                      // value={element.enddate || ""}
                      onChange={(e) => handleChange(index, e)}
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
                        // value={element.status || ""}
                        onChange={(e) => handleChange(index, e)}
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
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: mondayColor,
                      }}
                      name="entry_hour"
                      // value={element.mondayhrs || ""}
                      onChange={(e) =>
                        handleOnChange(e.target.value, "entry_hour", index)
                      }
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      maxRows={3}
                      name="entry_description"
                      size="small"
                      style={{ width: 100 }}
                      // value={element.mondaycmmt || ""}
                      onChange={(e) =>
                        handleOnChange(e.target.value, "entry_description", index)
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
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: tuesdayColor,
                      }}
                      // value={element.tuesdayhrs || ""}
                      onChange={(e) =>
                        handleOnChange(e.target.value, "entry_hour", index)
                      }
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      // minRows={3}
                      maxRows={3}
                      name="entry_description"
                      style={{ width: 100, height: "70px" }}
                      // value={element.tuesdaycmmt || ""}
                      onChange={(e) =>
                        handleOnChange(e.target.value, "entry_description", index)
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
                      // type="number"
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: wednesdayColor,
                      }}
                      // value={element.wednesdayhrs || ""}
                      onChange={(e) =>
                        handleOnChange(e.target.value, "entry_hour", index)
                      }
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      maxRows={3}
                      name="entry_description"
                      style={{ width: 100 }}
                      // value={element.wednesdaycmmt || ""}
                      onChange={(e) =>
                        handleOnChange(
                          e.target.value,
                          "entry_description",
                          index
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
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: thursdayColor,
                      }}
                      // value={element.thursdayhrs || ""}
                      onChange={(e) =>
                        handleOnChange(e.target.value, "entry_hour", index)
                      }
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      maxRows={3}
                      name="entry_description"
                      style={{ width: 100 }}
                      // value={element.thursdaycmmt || ""}
                      onChange={(e) =>
                        handleOnChange(
                          e.target.value,
                          "entry_description",
                          index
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
                      name="fridayhrs"
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: fridayColor,
                      }}
                      // value={element.fridayhrs || ""}
                      onChange={(e) => handleChange(index, e)}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      maxRows={3}
                      name="fridaycmmt"
                      style={{ width: 100 }}
                      // value={element.fridaycmmt || ""}
                      onChange={(e) => handleChange(index, e)}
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
                      name="saturdayhrs"
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: " #bdbdbd",
                      }}
                      // value={element.saturdayhrs || ""}
                      onChange={(e) => handleChange(index, e)}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      maxRows={3}
                      name="saturdaycmmt"
                      style={{ width: 100 }}
                      // value={element.saturdaycmmt || ""}
                      onChange={(e) => handleChange(index, e)}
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
                      name="sundayhrs"
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: "#bdbdbd",
                      }}
                      // value={element.sundayhrs || ""}
                      onChange={(e) => handleChange(index, e)}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      maxRows={3}
                      name="sundaycmmt"
                      style={{ width: 100 }}
                      // value={element.sundaycmmt || ""}
                      onChange={(e) => handleChange(index, e)}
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
                    {totalHrs}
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
