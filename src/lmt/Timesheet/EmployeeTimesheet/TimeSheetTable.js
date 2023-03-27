import React, { useState, useContext, useEffect } from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import Paper from "@mui/material/Paper";
import moment from "moment";
import dayjs from "dayjs";
import ColorBox from "./ColorBox";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Checkbox from "@mui/material/Checkbox";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import LeaveService from "../TimesheetService";
import { OutlinedInput } from "@mui/material";
import { ToastContext } from "../../../providers/ToastProvider";
import HighlightOffRoundedIcon from "@mui/icons-material/HighlightOffRounded";
import { connect } from "react-redux";
import CircularProgress from "@mui/material/CircularProgress";

const leaveService = new LeaveService();

function TimeSheetTable({ user }) {
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [holidaysData, setHolidaysData] = React.useState([]);
  const [profileDetail, setProfileDetail] = React.useState([]);
  const [compoffdetails, setCompoffDetails] = React.useState([]);
  const [timeSheetData, setTimeSheetData] = React.useState([]);
  const [weeksOptions, setWeeksOptions] = useState([]);
  const [weeks, setWeeks] = useState("");
  const [dt, setDt] = useState([]);
  const toast = useContext(ToastContext);
  const [OpenTimeSheetData, setOpenTimeSheetData] = React.useState([]);
  const [status, setStatus] = React.useState(" ");
  const [selected, setSelected] = React.useState(0);
  const [loading, setLoading] = useState(true);

  const getDay = () => {
    let d = new Date();
    let dayName = d.toString().split(" ")[0];
    return dayName;
  };

  let currDay = getDay();

  const getBlockTimesheetData = () => {
    leaveService
      .getBlockTimesheet()
      .then((data) => setStatus(data[0]?.block_enblock));
  };

  React.useEffect(() => {
    getBlockTimesheetData();
  }, []);

  const getOpenTimesheetData = () => {
    leaveService.getOpenTimesheet().then((data) => setOpenTimeSheetData(data));
  };

  React.useEffect(() => {
    getOpenTimesheetData();
  }, []);

  let mon = new Date(weeks);
  let CurrentDate = new Date();
  let currDate = moment(CurrentDate).format("YYYY-MM-DD");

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

  var d = new Date();
  let dd = d.toString().slice(3, 16);
  var n = d.getMonth() + 1;
  let CurrentYear = new Date().getFullYear();

  let lastDateofTheMonth = new Date(CurrentYear, n, 0);

  let lastDaysOfMonth = [0, 1, 2, 3, 4, 5, 6].map((t) =>
    getPreviousDay(lastDateofTheMonth, t).toString().slice(3, 16)
  );

  let CurrentWeek = [0].map((t) =>
    getPreviousDay(currMonday, t).toString().slice(3, 16)
  );

  let listOfWeeks = [0, 7, 14, 21, 28].map((t) =>
    getPreviousDay(currMonday, t).toString().slice(3, 16)
  );

  const findDay = React.useMemo(() => {
    return lastDaysOfMonth.some((d) => d === dd);
  });

  let weeksList = findDay ? "false" : CurrentWeek;

  const GetListOfWeeks = () => {
    let list;
    if (findDay == true) {
      list = listOfWeeks;
    } else {
      list = CurrentWeek;
    }
    return list;
  };

  let CurrWeek = OpenTimeSheetData[0]?.modified_week;

  let filterDate = listOfWeeks.filter(
    (dt) => new Date(dt) > new Date(CurrWeek)
  );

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

  let mondayDte = moment(mondayDt).format("YYYY-MM-DDT00:00:00.000Z");
  let sundayDte = moment(sundayDt).format("YYYY-MM-DDT00:00:00.000Z");
  let mondayDte1 = moment(mondayDt).format("YYYY-MM-DD");
  let sundayDt1 = moment(sundayDt).format("YYYY-MM-DD");
  console.log(monday)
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
      // week_startd_date: mondayDte1,
      // week_end_date: sundayDt1,
      timesheet_data: [],
    },
  ];

  const [formValues, setFormValues] = useState(INITIALDATA);
  
  const handleChange = (name) => {
    // setFormValues(INITIALDATA)
    setWeeks(name);
    setSelected(name);
  };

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

  React.useEffect(() => {
    user &&
      leaveService
        .getLeaveDetails(
          `api/leave_application/leave-history/?employee_name=${user.id}`
        )
        .then((res) => setLeaveDetails(res))
        .catch((err) => console.error(err));
  }, []);

  React.useEffect(() => {
    leaveService
      .getHolidayData()
      .then((res) => setHolidaysData(res))
      .catch((err) => console.error(err));
  }, []);

  React.useEffect(() => {
    user &&
      leaveService
        .getCompoffavaliedlDetails(
          `api/comp_off/availed_compff_history/?employee_name=${user.id}`
        )
        .then((res) => setCompoffDetails(res))
        .catch((err) => console.error(err));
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
    user &&
      leaveService
        .getTimesheet(`api/timesheet/Apply_Timesheet/?employee_name=${user.id}`)
        .then(
          (data) =>
            data && data.length > 0 && setFormValues(handleFilterDate(data))
        );
  };

  React.useEffect(() => {
    getTimesheet();
  }, [mondayDte]);

  let handleTimesheetWeekChange = (i, e) => {
    let newFormValues = [...formValues];
    newFormValues[i][e.target.name] = e.target.value;
    setFormValues(newFormValues);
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
  
  const handleDayDataChange = (value, key, index, dt) => {
    setFormValues(
      formValues.map((formValue, i) => {
        if (index === i) {
          let date = moment(dt).format("YYYY-MM-DD")
          let foundIndex = formValue.timesheet_data.findIndex(
            (d) => d["entry_date"] === date
          );

          let timesheet_data = formValue.timesheet_data;

          if (foundIndex > -1) {
            timesheet_data[foundIndex] = {
              ...timesheet_data[foundIndex],
              [key]: value,
            };
          } else {
            timesheet_data.push({
              entry_date: date,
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
    return formValues.some(
      (d) =>
        d.approval_status === "Requested" || d.approval_status === "Approved"
    );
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

  let lent = formValues.map((dt) => dt.timesheet_data.length);

  let mondayColor,
    tuesdayColor,
    wednesdayColor,
    thursdayColor,
    fridayColor,
    saturdayColor,
    sundayColor,
    disabledate,
    disabledate1,
    disabledate2,
    disabledate3,
    disabledate4,
    disabledate5;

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
          Leavedetail.leave === "Fullday_Leave" &&
          Leavedetail.leave_status === "Approved" &&
          Leavedetail.from_date === mondayDt
        ) {
          mondayColor = "#ffee58";
          disabledate1 = true;
        }
        if (
          dayName === "Monday" &&
          Leavedetail.leave === "Fullday_Leave" &&
          Leavedetail.leave_status === "Requested" &&
          Leavedetail.from_date === mondayDt
        ) {
          mondayColor = "#ffb74d";
          disabledate1 = true;
        } else if (Leavedetail.date === mondayDt) {
          mondayColor = "#7e57c2";
          disabledate1 = true;
        } else if (
          Leavedetail.level1_compoffc_status === "Requested" &&
          dayName === "Monday"
        ) {
          mondayColor = "#f48fb1";
          disabledate1 = true;
        } else if (
          Leavedetail.level1_compoffc_status == "Approved" &&
          dayName === "Monday"
        ) {
          mondayColor = "#64ffda";
          disabledate1 = true;
        }
        if (
          Leavedetail.leave == "Halfday_Leave" &&
          dayName === "Monday" &&
          Leavedetail.leave_status === "Approved" &&
          Leavedetail.from_date === mondayDt
        ) {
          mondayColor = "#64b5f6";
          disabledate1 = false;
        }
        if (
          Leavedetail.leave == "Halfday_Leave" &&
          dayName === "Monday" &&
          Leavedetail.leave_status === "Requested" &&
          Leavedetail.from_date === mondayDt
        ) {
          mondayColor = "#64b5f6";
          disabledate1 = false;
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
        Leavedetail.leave === "Fullday_Leave" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === tuesdayDt
      ) {
        tuesdayColor = "#ffee58";
        disabledate2 = true;
      }
      if (
        dayName === "Tuesday" &&
        Leavedetail.leave === "Fullday_Leave" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === tuesdayDt
      ) {
        tuesdayColor = "#ffb74d";
        disabledate2 = true;
      } else if (Leavedetail.date === tuesdayDt) {
        tuesdayColor = "#7e57c2";
      }
      if (
        Leavedetail.level1_compoffc_status === "Requested" &&
        Leavedetail.from_date === tuesdayDt &&
        dayName === "Tuesday"
      ) {
        tuesdayColor = "#f48fb1";
        disabledate2 = true;
      }
      if (
        Leavedetail.level1_compoffc_status == "Approved" &&
        Leavedetail.from_date === tuesdayDt &&
        dayName === "Tuesday"
      ) {
        tuesdayColor = "#64ffda";
        disabledate2 = true;
      }
      if (
        Leavedetail.leave == "Halfday_Leave" &&
        dayName === "Tuesday" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === tuesdayDt
      ) {
        tuesdayColor = "#64b5f6";
        disabledate2 = false;
      }
      if (
        Leavedetail.leave == "Halfday_Leave" &&
        dayName === "Tuesday" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === tuesdayDt
      ) {
        tuesdayColor = "#64b5f6";
        disabledate2 = false;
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
        Leavedetail.leave === "Fullday_Leave" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === wednesdayDt
      ) {
        wednesdayColor = "#ffee58";
        disabledate3 = true;
      }
      if (
        dayName === "Wednesday" &&
        Leavedetail.leave === "Fullday_Leave" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === wednesdayDt
      ) {
        wednesdayColor = "#ffb74d";
        disabledate3 = true;
      } else if (Leavedetail.date === wednesdayDt) {
        wednesdayColor = "#7e57c2";
        disabledate3 = true;
      } else if (
        Leavedetail.level1_compoffc_status === "Requested" &&
        Leavedetail.from_date === wednesdayDt &&
        dayName === "Wednesday"
      ) {
        wednesdayColor = "#f48fb1";
        disabledate3 = true;
      } else if (
        Leavedetail.level1_compoffc_status == "Approved" &&
        Leavedetail.from_date === wednesdayDt &&
        dayName === "Wednesday"
      ) {
        wednesdayColor = "#64ffda";
        disabledate3 = true;
      }
      if (
        Leavedetail.leave == "Halfday_Leave" &&
        dayName === "Wednesday" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === wednesdayDt
      ) {
        wednesdayColor = "#64b5f6";
        disabledate3 = false;
      }
      if (
        Leavedetail.leave == "Halfday_Leave" &&
        dayName === "Wednesday" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === wednesdayDt
      ) {
        wednesdayColor = "#64b5f6";
        disabledate3 = false;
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
        Leavedetail.leave === "Fullday_Leave" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === thursdayDt
      ) {
        thursdayColor = "#ffee58";
        disabledate4 = true;
      }
      if (
        dayName === "Thursday" &&
        Leavedetail.leave === "Fullday_Leave" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === thursdayDt
      ) {
        thursdayColor = "#ffb74d";
        disabledate4 = true;
      } else if (Leavedetail.date === thursdayDt) {
        thursdayColor = "#7e57c2";
      } else if (
        Leavedetail.level1_compoffc_status === "Requested" &&
        Leavedetail.from_date === thursdayDt &&
        dayName === "Thursday"
      ) {
        thursdayColor = "#f48fb1";
        disabledate4 = true;
      } else if (
        Leavedetail.level1_compoffc_status == "Approved" &&
        Leavedetail.from_date === thursdayDt &&
        dayName === "Thursday"
      ) {
        thursdayColor = "#64ffda";
        disabledate4 = true;
      }
      if (
        Leavedetail.leave == "Halfday_Leave" &&
        dayName === "Thursday" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === thursdayDt
      ) {
        thursdayColor = "#64b5f6";
        disabledate4 = false;
      }
      if (
        Leavedetail.leave == "Halfday_Leave" &&
        dayName === "Thursday" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === thursdayDt
      ) {
        thursdayColor = "#64b5f6";
        disabledate4 = false;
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
        Leavedetail.leave === "Fullday_Leave" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === fridayDt
      ) {
        fridayColor = "#ffee58";
        disabledate = true;
      }
      if (
        dayName === "Friday" &&
        Leavedetail.leave === "Fullday_Leave" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === fridayDt
      ) {
        fridayColor = "#ffb74d";
        disabledate = true;
      } else if (Leavedetail.date === fridayDt) {
        fridayColor = "#7e57c2";
        disabledate = true;
      } else if (
        Leavedetail.level1_compoffc_status === "Requested" &&
        Leavedetail.from_date === fridayDt &&
        dayName === "Friday"
      ) {
        fridayColor = "#f48fb1";
        disabledate5 = true;
      } else if (
        Leavedetail.level1_compoffc_status == "Approved" &&
        Leavedetail.from_date === fridayDt &&
        dayName === "Friday"
      ) {
        fridayColor = "#64ffda";
        disabledate5 = true;
      }
      if (
        Leavedetail.leave == "Halfday_Leave" &&
        dayName === "Friday" &&
        Leavedetail.leave_status === "Approved" &&
        Leavedetail.from_date === fridayDt
      ) {
        fridayColor = "#64b5f6";
        disabledate5 = false;
      }
      if (
        Leavedetail.leave == "Halfday_Leave" &&
        dayName === "Friday" &&
        Leavedetail.leave_status === "Requested" &&
        Leavedetail.from_date === fridayDt
      ) {
        fridayColor = "#64b5f6";
        disabledate5 = false;
      }
    });
  }

  let num4 = fridayColor ? 1 : 0;
  let num3 = thursdayColor ? 1 : 0;
  let num2 = wednesdayColor ? 1 : 0;
  let num1 = tuesdayColor ? 1 : 0;
  let num = mondayColor ? 1 : 0;
  let list = [num, num1, num2, num3, num4];

  let len = formValues.map((dt) => dt.timesheet_data.length);
  let listlen = list.reduce((a, b) => a + b, 0);
  let sum = listlen + len[0];

  const handleSendForApproval = () => {
    setLoading(false);
    formValues.map((data) => {
      data = { ...data, approval_status: "Requested" };

      if (data.id && sum >= 5) {
        leaveService
          .putTimesheet(data.id, data)
          .then((res) => {
            setLoading(true);
            toast.showSuccess("TimeSheet Sent for Approval !!!!");
            getTimesheet();
          })
          .catch((err) => {
            console.error(err);
          });
      } else {
        toast.showError("Error.... Fill All the fields ");
      }
    });
  };

  const handleSubmit = (isSendForApproval = false) => {
    setLoading(false);
    formValues.map((data) => {
      // if (isSendForApproval) {
      //   data = { ...data, approval_status: "Requested" };
      // }
      data = {
        ...data,
        week_startd_date: mondayDt,
        week_end_date: sundayDt,
      };

      if (data.id) {
        leaveService
          .putTimesheet(data.id, data)
          .then((res) => {
            setLoading(true);
            getTimesheet();
            toast.showSuccess("TimeSheet Saved  Succssfully !!!!");
          })
          .catch((err) => {
            console.error(err);
          });
      } else {
        leaveService
          .postTimesheet(data)
          .then((res) => {
            getTimesheet();
            setLoading(true);
            setTimeSheetData(res);
            toast.showSuccess("TimeSheet Saved  Succssfully !!!!");
          })
          .catch((err) => {
            console.error(err);
          });
      }
    });
  };

  const getColumnTotalHrs = () => {
    let dt = formValues.map((element) => {
      let data1 = element.timesheet_data;
      if (data1.length > 0) {
        return data1.reduce((sum, ele) => {
          let result = Number(sum) || 0;

          return result + (Number(ele.entry_hour) || 0);
        }, 0);
      }
      return 0;
    });
    return dt.reduce((a, b) => a + b, 0);
  };

  const getDailyHrs = (day) => {
    const getDay = (datestring) => {
      let d = new Date(datestring);
      let dayName = d.toString().split(" ")[0];
      return dayName;
    };

    let dt = formValues.map((element) => {
      let data1 = element.timesheet_data;

      let dayData = data1.filter((dt) => getDay(dt.entry_date) == day);

      if (dayData.length > 0) {
        return dayData.reduce((sum, ele) => {
          let result = Number(sum) || 0;
          return result + (Number(ele.entry_hour) || 0);
        }, 0);
      }
      return 0;
    });
    return dt.reduce((a, b) => a + b, 0);
  };

  return (
    <Box sx={{ width: "98%" }}>
      <div>
        {GetListOfWeeks().map((week) => (
          <Button
            sx={{
              // backgroundColor: "#b2dfdb",
              backgroundColor: week === selected ? "#f5f5f5" : "#b2dfdb",
              margin: "2px",
            }}
            color="secondary"
            onClick={() => handleChange(week)}
          >
            {week}
          </Button>
        ))}
      </div>
      {/* <FormControl size="small" sx={{ width: "200px" }}>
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
          {listOfWeeks.map((name, id) => (
            <MenuItem value={name}>{name}</MenuItem>
          ))}
        </Select>
      </FormControl>  */}
      <TableContainer sx={{ display: false }} component={Paper}>
        <Table sx={{ disabled: "true" }} aria-label="simple table">
          <TableHead sx={{ backgroundColor: "#e0e0e0", fontSize: "20px" }}>
            <TableRow style={{ backgroundColor: "#4db6ac" }}>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
              >
                Project
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
              >
                Project Code
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
              >
                Part Number
              </TableCell>

              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
              >
                Activities
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
              >
                Est.Hours
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
              >
                StartDate
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
              >
                EndDate
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
              >
                Status
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
              >
                Monday {mondayDt}
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
              >
                Tuesday {tuesdayDt}
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
              >
                Wednesday {wednesdayDt}
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
              >
                Thursday {thursdayDt}
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  whiteSpace: "normal",
                  wordWrap: "break-word",
                  fontWeight: "600",
                  color: "black",
                  fontSize: "15px",
                }}
              >
                Friday
                <br /> {fridayDt}
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  whiteSpace: "normal",
                  wordWrap: "break-word",
                  fontWeight: "600",
                  color: "black",
                  fontSize: "15px",
                  whiteSpace: "normal",
                  wordWrap: "break-word",
                }}
              >
                Saturday {saturdayDt}
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  whiteSpace: "normal",
                  wordWrap: "break-word",
                  fontWeight: "600",
                  color: "black",
                  fontSize: "15px",
                }}
              >
                Sunday {sundayDt}
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  fontWeight: "600",
                  color: "black",
                  fontSize: "15px",
                  whiteSpace: "normal",
                  wordWrap: "break-word",
                }}
              >
                Total
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          {status === true ? (
            ""
          ) : (
            <TableBody>
              {formValues.map((element, index) => {
                return (
                  <TableRow
                    key={element.id}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      <Box sx={{ minWidth: 120 }}>
                        <FormControl size="small" fullWidth>
                          {/* <InputLabel id="demo-simple-select-label">
                            Project
                          </InputLabel> */}
                          <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            label=" Project"
                            name="project_id"
                            sx={{
                              width: "140px",
                              "& legend": { display: "none" },
                              "& fieldset": { top: 0 },
                            }}
                            value={element.project_id}
                            onChange={(e) =>
                              handleTimesheetWeekChange(index, e)
                            }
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
                          {/* <InputLabel id="demo-simple-select-label">
                            Code
                          </InputLabel> */}
                          <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            sx={{
                              "& legend": { display: "none" },
                              "& fieldset": { top: 0 },
                            }}
                            label="Code"
                            name="project_code_assign_id"
                            value={element.project_code_assign_id}
                            onChange={(e) =>
                              handleTimesheetWeekChange(index, e)
                            }
                            // input={<OutlinedInput label=" Code" />}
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
                          {/* <InputLabel id="demo-simple-select-label">
                            Part No
                          </InputLabel> */}
                          <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            label="Part No"
                            name="project_part_id"
                            sx={{
                              "& legend": { display: "none" },
                              "& fieldset": { top: 0 },
                            }}
                            value={element.project_part_id}
                            onChange={(e) =>
                              handleTimesheetWeekChange(index, e)
                            }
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
                          {/* <InputLabel id="demo-simple-select-label">
                            {" "}
                            Activity
                          </InputLabel> */}
                          <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            sx={{
                              "& legend": { display: "none" },
                              "& fieldset": { top: 0 },
                            }}
                            label="Activity"
                            name="activity"
                            value={element.activity}
                            onChange={(e) =>
                              handleTimesheetWeekChange(index, e)
                            }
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
                          name="estimated_hour"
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
                          {/* <InputLabel id="demo-simple-select-label">
                            Status
                          </InputLabel> */}
                          <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            label=" Status"
                            sx={{
                              "& legend": { display: "none" },
                              "& fieldset": { top: 0 },
                            }}
                            name="status"
                            value={element.status}
                            onChange={(e) =>
                              handleTimesheetWeekChange(index, e)
                            }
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
                        // label=" Hrs "
                        placeholder="0"

                        inputProps={

                          lent > 0
                            ? { style: { color: "green" } }
                            : { style: { color: "red" } }


                        }
                        size="small"
                        disabled={
                          disabledate1 ? true : "" || mondayDt > currDate
                        }
                        sx={{
                          width: "50px",
                          backgroundColor: mondayColor,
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
                        disabled={
                          disabledate1 ? true : "" || mondayDt > currDate
                        }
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
                        disabled={
                          disabledate2 ? true : "" || tuesdayDt > currDate
                        }
                        // label="hrs"
                        placeholder="0"
                        inputProps={
                          lent > 0
                            ? { style: { color: "green" } }
                            : { style: { color: "red" } }
                        }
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
                          backgroundColor: tuesdayColor,
                          width: "50px",
                        }}
                      />
                      <TextField
                        disabled={
                          disabledate2 ? true : "" || tuesdayDt > currDate
                        }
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
                        // label="hrs"
                        placeholder="0"
                        inputProps={
                          lent > 0
                            ? { style: { color: "green" } }
                            : { style: { color: "red" } }
                        }
                        disabled={
                          disabledate3 ? true : "" || wednesdayDt > currDate
                        }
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
                          backgroundColor: wednesdayColor,
                        }}
                      />
                      <TextField
                        multiline
                        maxRows={2}
                        disabled={
                          disabledate3 ? true : "" || wednesdayDt > currDate
                        }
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
                        disabled={
                          disabledate4 ? true : "" || thursdayDt > currDate
                        }
                        // label="hrs"
                        placeholder="0"
                        inputProps={
                          lent > 0
                            ? { style: { color: "green" } }
                            : { style: { color: "red" } }
                        }
                        sx={{
                          width: "50px",
                          backgroundColor: thursdayColor,
                        }}
                      />
                      <TextField
                        multiline
                        maxRows={2}
                        disabled={
                          disabledate4 ? true : "" || thursdayDt > currDate
                        }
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
                        disabled={
                          disabledate5 ? true : "" || fridayDt > currDate
                        }
                        // label="hrs"
                        placeholder="0"
                        inputProps={
                          lent > 0
                            ? { style: { color: "green" } }
                            : { style: { color: "red" } }
                        }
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
                          backgroundColor: fridayColor,
                        }}
                      />
                      <TextField
                        multiline
                        maxRows={2}
                        disabled={
                          disabledate5 ? true : "" || fridayDt > currDate
                        }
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
                        // label="hrs"
                        placeholder="0"
                        inputProps={
                          lent > 0
                            ? { style: { color: "green" } }
                            : { style: { color: "red" } }
                        }
                        disabled={saturdayDt > currDate}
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
                        disabled={saturdayDt > currDate}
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
                        // label="hrs"
                        placeholder="0"
                        inputProps={
                          lent > 0
                            ? { style: { color: "green" } }
                            : { style: { color: "red" } }
                        }
                        disabled={sundayDt > currDate}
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
                        disabled={sundayDt > currDate}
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
                        hidden={index == 0}
                      >
                        <HighlightOffRoundedIcon />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          )}
          <TableHead>
            <TableRow sx={{ backgroundColor: "#b2dfdb" }}>
              <TableCell
                sx={{
                  border: "1px solid black",
                  padding: "4px",
                  textAlign: "center",
                }}
              >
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
                sx={{
                  border: "1px solid black",
                  padding: "4px",
                  textAlign: "center",
                }}
              >
                {getDailyHrs("Mon")}
              </TableCell>
              <TableCell
                sx={{
                  border: "1px solid black",
                  padding: "4px",
                  textAlign: "center",
                }}
              >
                {getDailyHrs("Tue")}
              </TableCell>
              <TableCell
                sx={{
                  border: "1px solid black",
                  padding: "4px",
                  textAlign: "center",
                }}
              >
                {getDailyHrs("Wed")}
              </TableCell>
              <TableCell
                sx={{
                  border: "1px solid black",
                  padding: "4px",
                  textAlign: "center",
                }}
              >
                {getDailyHrs("Thu")}
              </TableCell>
              <TableCell
                sx={{
                  border: "1px solid black",
                  padding: "4px",
                  textAlign: "center",
                }}
              >
                {getDailyHrs("Fri")}
              </TableCell>
              <TableCell
                sx={{
                  border: "1px solid black",
                  padding: "4px",
                  textAlign: "center",
                }}
              >
                {" "}
                {getDailyHrs("Sat")}{" "}
              </TableCell>
              <TableCell
                sx={{
                  border: "1px solid black",
                  padding: "4px",
                  textAlign: "center",
                }}
              >
                {getDailyHrs("Sun")}
              </TableCell>
              <TableCell
                sx={{
                  border: "1px solid black",
                  padding: "4px",
                  textAlign: "center",
                }}
              >
                {getColumnTotalHrs(formValues.timesheet_data)}
              </TableCell>
              <TableCell
                sx={{
                  border: "1px solid black",
                  padding: "4px",
                  textAlign: "center",
                }}
              ></TableCell>
            </TableRow>
          </TableHead>
        </Table>
      </TableContainer>
      {!loading  && (
        <>
          <CircularProgress
            disableShrink
            sx={{ position: "relative", left: "800px", top: "10px" }}
          />
          <p style={{ position: "relative", left: "800px" }}>Loading ...</p>{" "}
        </>
      )}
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
          // onClick={() => handleSubmit(true)}
          onClick={() => handleSendForApproval()}
          // disabled={
          //   disableSendForApproval ||
          //   currDay == "Tue" ||
          //   currDay == "Wed" ||
          //   currDay == "Thu" ||
          //   currDay == "Sat" ||
          //   currDay == "Sun"
          // }
          sx={{ marginTop: "3%", marginLeft: "5%" }}
          variant="contained"
        >
          Send For Approval
        </Button>
      </div>
    </Box>
  );
}

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps)(TimeSheetTable);