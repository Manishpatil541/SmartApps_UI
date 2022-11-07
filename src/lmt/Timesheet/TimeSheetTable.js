import React, { useCallback, useMemo, useState , useContext} from "react";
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
import { Toast } from "primereact/toast";
import { ToastContext } from "../../providers/ToastProvider";
import dayjs from "dayjs";
import { connect } from "react-redux";
import Stack from "@mui/material/Stack";
import { useFormik } from 'formik';
 import * as Yup from 'yup';
import HighlightOffRoundedIcon from "@mui/icons-material/HighlightOffRounded";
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

const TimeSheetTable = () => {
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [holidaysData, setHolidaysData] = React.useState([]);
  const [profileDetail, setProfileDetail] = React.useState([]);
  const [compoffdetails, setCompoffDetails] = React.useState([]);
  const [timeSheetData, setTimeSheetData] = React.useState([]);
  const [values, setAge] = React.useState("");
  const [weeksOptions, setWeeksOptions] = useState([]);
  const [weeks, setWeeks] = useState("");
  const [dt, setDt] = useState([]);
  const toast = useContext(ToastContext);

  const [options, setOptions] = useState({
    project_id: { choices: [] },
    project_code_assign_id: { choices: [] },
    project_part_id: { choices: [] },
    activity: { choices: [] },
    status: { choices: [] },
  });
  console.log(options.project_id)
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
      week_startd_date: "2022-11-07",
      week_end_date:  "2022-11-14",
      timesheet_data: [],
    },
  ];

  React.useEffect(() => {
    weeksOptions.length > 0 && setWeeks(weeksOptions[1].weekStart);
  }, [weeksOptions]);

  const handleChange = (e) => {
    setWeeks(e.target.value);
  };

  let mondayDte = moment(mondayDt).format("YYYY-MM-DDT00:00:00.000Z");
  let sundayDte = moment(sundayDt).format("YYYY-MM-DDT00:00:00.000Z");

  const [formValues, setFormValues] = useState(INITIALDATA);

   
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

  const handleSubmitApproval = (isSendForApproval = false) => {
    formValues.map((data) => {
      if (isSendForApproval) {
        data = { ...data, approval_status: "Requested" };
      }
       
      let timeSheetData =  data.timesheet_data.length 
      console.log(data)

      if (data.id) {
        leaveService
          .putTimesheet(data.id, data)
          .then((res) => {
            getTimesheet();
          })
          .catch((err) => {
            console.error(err);
          });
          console.log("data ok")
      }
      else  {
        toast.showError(" Fill all the fields")
      }
    });
  };


  const handleSubmit = ( ) => {
    formValues.map((data) => {
      // if (isSendForApproval) {
      //   data = { ...data, approval_status: "Requested" };
      // }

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
      let days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];

      let d = new Date(Leavedetail.from_date);
      let dayName = days[d.getDay()];
      {
        if (
          dayName === "Monday" &&
          Leavedetail.leave_status === "Approved" &&
          Leavedetail.from_date === mondayDt
        ) {
          mondayColor = "#ffee58";
        }
        if (
          dayName === "Monday" &&
          Leavedetail.leave_status === "Requested" &&
          Leavedetail.from_date === mondayDt
        ) {
          mondayColor = "#ffb74d";
        } else if (Leavedetail.date === mondayDt) {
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

      if (
        dayName === "Tuesday" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === tuesdayDt
      ) {
        tuesdayColor = "#ffee58";
      }
      if (
        dayName === "Tuesday" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === tuesdayDt
      ) {
        tuesdayColor = "#ffb74d";
      } else if (Leavedetail.date === tuesdayDt) {
        tuesdayColor = "#7e57c2";
      }
      if (
        Leavedetail.level1_compoffc_status === "Requested" &&
        Leavedetail.from_date === tuesdayDt &&
        dayName === "Tuesday"
      ) {
        tuesdayColor = "#f48fb1";
      }
      if (
        Leavedetail.level1_compoffc_status == "Approved" &&
        Leavedetail.from_date === tuesdayDt &&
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

      if (
        dayName === "Wednesday" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === wednesdayDt
      ) {
        wednesdayColor = "#ffee58";
      }
      if (
        dayName === "Wednesday" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === wednesdayDt
      ) {
        wednesdayColor = "#ffb74d";
      } else if (Leavedetail.date === wednesdayDt) {
        wednesdayColor = "#7e57c2";
      } else if (
        Leavedetail.level1_compoffc_status === "Requested" &&
        Leavedetail.from_date === wednesdayDt &&
        dayName === "Wednesday"
      ) {
        wednesdayColor = "#f48fb1";
      } else if (
        Leavedetail.level1_compoffc_status == "Approved" &&
        Leavedetail.from_date === wednesdayDt &&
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

      if (
        dayName === "Thursday" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === thursdayDt
      ) {
        thursdayColor = "#ffee58";
      }
      if (
        dayName === "Thursday" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === thursdayDt
      ) {
        thursdayColor = "#ffb74d";
      } else if (Leavedetail.date === thursdayDt) {
        thursdayColor = "#7e57c2";
      } else if (
        Leavedetail.level1_compoffc_status === "Requested" &&
        Leavedetail.from_date === thursdayDt &&
        dayName === "Thursday"
      ) {
        thursdayColor = "#f48fb1";
      } else if (
        Leavedetail.level1_compoffc_status == "Approved" &&
        Leavedetail.from_date === thursdayDt &&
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

      if (
        dayName === "Friday" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === fridayDt
      ) {
        fridayColor = "#ffee58";
      }
      if (
        dayName === "Friday" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === fridayDt
      ) {
        fridayColor = "#ffb74d";
      } else if (Leavedetail.date === fridayDt) {
        fridayColor = "#7e57c2";
      } else if (
        Leavedetail.level1_compoffc_status === "Requested" &&
        Leavedetail.from_date === fridayDt &&
        dayName === "Friday"
      ) {
        fridayColor = "#f48fb1";
      } else if (
        Leavedetail.level1_compoffc_status == "Approved" &&
        Leavedetail.from_date === fridayDt &&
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

  const disableSendForApproval = useMemo(() => {
    return formValues.some((d) => d.approval_status === "Requested");
  }, [formValues]);

  const getTotalHours = (data = []) => {
    if (data.length > 0) {
      return data.reduce((sum, ele) => {
        let result = Number(sum) || 0;

        return result + (Number(ele.entry_hour) || 0);
      }, 0);
    }
    return 0;
  };

  const handleDayDataChange = (value, key, index, dt) => {
    setFormValues(
      formValues.map((formValue, i) => {
        if (index === i) {
          let foundIndex = formValue.timesheet_data.findIndex(
            (d) => d["entry_date"] === dt
          );
            
          let timesheet_data = formValue.timesheet_data;
           console.log(timesheet_data.length , "kk")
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

  const getDataOrNull = (data = [], searchKey, searchValue, getKey) => {
    let found = data.find((d) => d[searchKey] === searchValue);
    if (found) {
      return found[getKey];
    }
    return null;
  };

  let date = new Date();
  let month = date.getMonth();
  let year = new Date().getFullYear();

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

  function getDaysInMonth(month, year) {
    let date = new Date(year, month, 1);
    let days = [];

    while (date.getMonth() === month) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return days;
  }

  const formik = useFormik({
    initialValues: {
      project_id: " ",
      project_code_assign_id: "",
      project_part_id: "",
      activity: "",
      status: "",
      estimated_hour: null,
      startdate: null,
      enddate: null,
      week_startd_date:  mondayDt,
      week_end_date:   sundayDt,
      timesheet_data: [],
    },
    validationSchema: Yup.object({
      project_id: Yup.string()
        .required('Required'),
        project_code_assign_id: Yup.string()
        .required('Required'),
        project_part_id: Yup.string().required('Required'),
        activity: Yup.string().required('Required'),
        status: Yup.string().required('Required'),
        estimated_hour: Yup.string().required('Required'),
        startdate: Yup.string().required('Required'),
        enddate: Yup.string().required('Required'),
        week_startd_date: Yup.string().required('Required'),
        week_end_date: Yup.string().required('Required'),
    }),
    onSubmit: values => {
      alert(JSON.stringify(values, null, 2));
    },
  });

  return (
    <div style={{ top: "30px", position: "relative", alignContent: "center" }}>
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
                  {mondayDt}{" "}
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
                  {tuesdayDt}{" "}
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
                  {wednesdayDt}{" "}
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
                  {thursdayDt}{" "}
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
                  {fridayDt}{" "}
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
                  {saturdayDt}{" "}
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
                  {sundayDt}{" "}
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
                      label="Hrs "
                      id="outlined-basic"
                      size="small"
                      type="number"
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
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      maxRows={3}
                      disabled={tuesdayColor ? "#7e57c2" : ""}
                      name="entry_description"
                      style={{ width: 100, height: "70px" }}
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
                    <Button
                      onClick={() => removeFormFields(index)}
                      href="#text-buttons"
                      color="error"
                    >
                      {" "}
                      <HighlightOffRoundedIcon />
                    </Button>{" "}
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
          disabled={disableSendForApproval}
          onClick={() => addFormFields()}
        >
          Add
        </Button>
        <Button
          disabled={disableSendForApproval}
          variant="outlined"
          onClick={() => handleSubmit()}
          style={{ marginLeft: "540px", width: "90px" }}
        >
          Save
        </Button>
        <Button
          variant="outlined"
          onClick={() => handleSubmitApproval(true)}
          style={{ marginLeft: "20px", width: "200px" }}
          disabled={disableSendForApproval}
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
