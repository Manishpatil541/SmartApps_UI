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

const leaveService = new LeaveService();
// export default function TimeSheetTable() {
const TimeSheetTable = ({ user }) => {
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [holidaysData, setHolidaysData] = React.useState([]);
  const [timesheetRowData, setTimesheetRowData] = React.useState([]);
  const [timesheetData, setTimesheetData] = React.useState([]);
  const [filteredRowData, setfilteredRowData] = React.useState([]);
  const [filteredTimeSheetData, setfilteredTimeSheetData] = React.useState([]);
  const [profileDetail, setProfileDetail] = React.useState([]);

  // console.log(profileDetail)
  let curr = new Date(); // get current date

  let first = curr.getDate() - curr.getDay(); // First day is the day of the month - the day of the week

  let firstday = new Date(curr.setDate(first + 1)).toUTCString();

  let seconday = new Date(curr.setDate(first + 2)).toUTCString();

  let thirday = new Date(curr.setDate(first + 3)).toUTCString();

  let fourth = new Date(curr.setDate(first + 4)).toUTCString();

  let fifth = new Date(curr.setDate(first + 5)).toUTCString();

  let sixth = new Date(curr.setDate(first + 6)).toUTCString();

  let seventh = new Date(curr.setDate(first + 7)).toUTCString();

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
  const [formValues, setFormValues] = useState([
    {
      project_id: "",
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
      mondaycmmt: "",
      tuesdaycmmt: "",
      wednesdaycmmt: "",
      thursdaycmmt: "",
      fridaycmmt: "",
      mondaydate: moment(mondays).format("YYYY-MM-DD"),
      tuesdaydate: moment(tuesdays).format("YYYY-MM-DD"),
      wednesdaydate: moment(wednesdays).format("YYYY-MM-DD"),
      thursdaydate: moment(thursdays).format("YYYY-MM-DD"),
      fridaydate: moment(fridays).format("YYYY-MM-DD"),
    },
  ]);

  const handleFilterDate = () => {
    let _filteredData = timesheetRowData;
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
    setfilteredRowData(_filteredData);
  };

  React.useEffect(() => {
    console.log(filteredRowData, filteredTimeSheetData, "js");
    assignRowData();
    // assignTimeSheetData();
  }, [filteredRowData, filteredTimeSheetData]);

  console.log(filteredRowData);

  const assignRowData = () => {
    setFormValues(
      filteredRowData.map((d) => ({
        project_id: d.project_id,
        projectcode: d.project_code_assign_id,
        partNumber: d.project_part_id,
        activity: d.activity,
        status: d.status,
        hours: d.estimated_hour,
        startdate: d.startdate,
        enddate: d.enddate,
      }))
    );
  };

  // const assignTimeSheetDat = () => {
  //   setFormValues(filteredRowData.map(d => {
  //     return({
  //       project_id: d.project_id,
  //       projectcode:d.project_code_assign_id ,
  //       partNumber: d.project_part_id,
  //       activity:d.activity,
  //       status:d.status,
  //       hours:d.estimated_hour,
  //       startdate: d.startdate,
  //       enddate: d.enddate
  //   })
  //   }))
  // }
  // console.log( formValues );

  const assignTimeSheetData = () => {
    setFormValues(
      formValues.map((d) => {
        let mondayData = filteredTimeSheetData?.find(
          (dt) => dt.entry_date === moment(mondays).format("YYYY-MM-DD")
        );
        let tuesdayData = filteredTimeSheetData?.find(
          (dt) => dt.entry_date === moment(tuesdays).format("YYYY-MM-DD")
        );
        let wednesdayData = filteredTimeSheetData?.find(
          (dt) => dt.entry_date === moment(wednesdays).format("YYYY-MM-DD")
        );
        let thursdayData = filteredTimeSheetData?.find(
          (dt) => dt.entry_date === moment(thursdays).format("YYYY-MM-DD")
        );
        let fridayData = filteredTimeSheetData?.find(
          (dt) => dt.entry_date === moment(fridays).format("YYYY-MM-DD")
        );
        return {
          ...d,
          mondayhrs: mondayData?.entry_hour || "",
          tuesdayhrs: tuesdayData?.entry_hour || "",
          wednesdayhrs: wednesdayData?.entry_hour || "",
          thursdayhrs: thursdayData?.entry_hour || "",
          fridayhrs: fridayData?.entry_hour || "",
          mondaycmmt: mondayData?.entry_description || "",
          tuesdaycmmt: tuesdayData?.entry_description || "",
          wednesdaycmmt: wednesdayData?.entry_description || "",
          thursdaycmmt: thursdayData?.entry_description || "",
          fridaycmmt: fridayData?.entry_description || "",
        };
      })
    );
  };

  const handleFilterTimeSheetDate = () => {
    let _filteredData = timesheetData;
    if (date1) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.entry_date).isAfter(dayjs(date1) - 1)
      );
    }
    if (date2) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.entry_date).isBefore(dayjs(date2) + 1)
      );
    }
    setfilteredTimeSheetData(_filteredData);
  };

  React.useEffect(() => {
    handleFilterTimeSheetDate();
  }, [timesheetRowData]);

  React.useEffect(() => {
    handleFilterDate();
  }, [timesheetData]);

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
          theBigFunction(rowData, timesheetData)
        });
      })
      .catch((err) => console.error(err));
  }, []);

  const theBigFunction = (rowData, timesheetData) => {

    // filter rowData -> filterRowData
    // filter timesheetData -> filteredTimesheeData

    // const formV = filterRowData.map(d => {
            // d.id // 85 // 89
            // let rowData = filterTimeshe.filter(ts => ts.timesheet_row_id === d.id)

            // take monfsadlkfjasldk data from rowData
            // return {
            //   ...d,
            //   mondayhrs: mondayData?.entry_hour || "",
            //   tuesdayhrs: tuesdayData?.entry_hour || "",
            //   wednesdayhrs: wednesdayData?.entry_hour || "",
            //   thursdayhrs: thursdayData?.entry_hour || "",
            //   fridayhrs: fridayData?.entry_hour || "",
            //   mondaycmmt: mondayData?.entry_description || "",
            //   tuesdaycmmt: tuesdayData?.entry_description || "",
            //   wednesdaycmmt: wednesdayData?.entry_description || "",
            //   thursdaycmmt: thursdayData?.entry_description || "",
            //   fridaycmmt: fridayData?.entry_description || "",
            // };
    // }) 
    
    // set it formvalues 
    // setFormValues(formvalues)

  }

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
  //     .getProfileDetails()
  //     .then((res) => setProfileDetail(res))
  //     .catch((err) => console.error(err));

  // }, [ ]);

  React.useEffect(() => {
    leaveService
      .getTimeSheetdata()
      .then((res) => setTimesheetData(res))
      .catch((err) => console.error(err));
  }, []);

  React.useEffect(() => {
    leaveService
      .getCompoffavaliedlDetails()
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }, []);

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails(res))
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
        project_code_assign_id: dt.projectcode,
        project_part_id: dt.partNumber,
        activity: dt.activity,
        status: dt.status,
        estimated_hour: dt.hours,
        startdate: dt.startdate,
        enddate: dt.enddate,
      };
      leaveService
        .postTimesheet(data)
        .then((res) => {
          console.log(res);
          onSubmitHandleRowData(dt, res.id);
        })
        .catch((err) => {
          console.error(err);
        });
    });
  };

  const onSubmitHandleRowData = (formValue, id) => {
    const days = ["monday", "tuesday", "wednesday", "thursday", "friday"];
    console.log(formValue[`${days}date`]);
    days.forEach((day) =>
      leaveService.postDataTimesheet({
        entry_hour: formValue[`${day}hrs`],
        entry_description: formValue[`${day}cmmt`],
        entry_date: formValue[`${day}date`],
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

  let total = 0.0;
  // total =
  //   parseInt(mondayhrs) +
  //   parseInt(tuesdayhrs) +
  //   parseInt(wednesdayhrs) +
  //   parseInt(thursdayhrs) +
  //   parseInt(fridayhrs);

  // console.log("total",total)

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

      if (dayName1 === "Saturday" || dayName2 === "sundays") {
        saturdayColor = "#e0e0e0";
        sundayColor = "#e0e0e0";
      }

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
                        value={element.project_id || ""}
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
                    <div
                      style={{
                        width: "140px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                        position: "relative",
                        top: "50px",
                      }}
                    >
                      <h4 style={{ position: "relative", top: "10px" }}>
                        Total
                      </h4>{" "}
                    </div>
                  </TableCell>
                  <div
                    style={{ borderLeft: "1px solid #99b6d1", height: "200px" }}
                  ></div>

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
                        name="projectcode"
                        sx={{ width: "140px" }}
                        value={element.projectcode || ""}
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
                    <div
                      style={{
                        width: "140px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                        position: "relative",
                        top: "50px",
                        right: "140px",
                      }}
                    ></div>
                  </TableCell>
                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "140px",
                    }}
                  ></div>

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
                        name="partNumber"
                        sx={{ width: "140px" }}
                        value={element.partNumber || ""}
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
                    <div
                      style={{
                        width: "140px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                        position: "relative",
                        top: "50px",
                        right: "260px",
                      }}
                    >
                      {}
                    </div>
                  </TableCell>
                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "260px",
                    }}
                  ></div>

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
                        value={element.activity || ""}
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
                    <div
                      style={{
                        width: "140px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                        position: "relative",
                        top: "50px",
                        right: "390px",
                      }}
                    >
                      {}
                    </div>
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
                      value={element.hours || ""}
                      onChange={(e) => handleChange(index, e)}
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
                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "570px",
                    }}
                  ></div>

                  <TableCell>
                    <TextField
                      sx={{ width: "180px" }}
                      id="outlined-basic"
                      variant="outlined"
                      size="small"
                      name="startdate"
                      type="datetime-local"
                      label=" "
                      value={element.startdate || ""}
                      onChange={(e) => handleChange(index, e)}
                      style={{ position: "relative", right: "520px" }}
                    />
                    <div
                      style={{
                        width: "180px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                        position: "relative",
                        top: "50px",
                        right: "520px",
                      }}
                    ></div>
                  </TableCell>
                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "730px",
                    }}
                  ></div>

                  <TableCell>
                    <TextField
                      sx={{ width: "180px" }}
                      id="outlined-basic"
                      size="small"
                      variant="outlined"
                      name="enddate"
                      type="datetime-local"
                      label=" "
                      value={element.enddate || ""}
                      onChange={(e) => handleChange(index, e)}
                      style={{ position: "relative", right: "640px" }}
                    />
                    <div
                      style={{
                        width: "180px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                        position: "relative",
                        top: "50px",
                        right: "640px",
                      }}
                    ></div>
                  </TableCell>
                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "856px",
                    }}
                  ></div>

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
                        value={element.status || ""}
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
                    <div
                      style={{
                        width: "140px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                        position: "relative",
                        top: "50px",
                        right: "750px",
                      }}
                    ></div>
                  </TableCell>
                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "920px",
                    }}
                  ></div>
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
                      name="mondayhrs"
                      value={element.mondayhrs || ""}
                      onChange={(e) => handleChange(index, e)}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      name="mondaycmmt"
                      size="small"
                      style={{ width: 100 }}
                      value={element.mondaycmmt || ""}
                      onChange={(e) => handleChange(index, e)}
                    />
                    <div
                      style={{
                        width: "100px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                      }}
                    ></div>
                  </TableCell>
                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "990px",
                    }}
                  ></div>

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
                      name="tuesdayhrs"
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: tuesdayColor,
                      }}
                      value={element.tuesdayhrs || ""}
                      onChange={(e) => handleChange(index, e)}
                    />

                    <TextareaAutosize
                      aria-label="minimum height"
                      // minRows={3}
                      maxRows={3}
                      name="tuesdaycmmt"
                      style={{ width: 100, height: "70px" }}
                      value={element.tuesdaycmmt || ""}
                      onChange={(e) => handleChange(index, e)}
                    />
                    <div
                      style={{
                        width: "100px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                      }}
                    ></div>
                  </TableCell>

                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "1070px",
                    }}
                  ></div>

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
                      name="wednesdayhrs"
                      // type="number"
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: wednesdayColor,
                      }}
                      value={element.wednesdayhrs || ""}
                      onChange={(e) => handleChange(index, e)}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      name="wednesdaycmmt"
                      style={{ width: 100 }}
                      value={element.wednesdaycmmt || ""}
                      onChange={(e) => handleChange(index, e)}
                    />
                    <div
                      style={{
                        width: "100px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                      }}
                    ></div>
                  </TableCell>

                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "1080px",
                    }}
                  ></div>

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
                      name="thursdayhrs"
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: thursdayColor,
                      }}
                      value={element.thursdayhrs || ""}
                      onChange={(e) => handleChange(index, e)}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      name="thursdaycmmt"
                      style={{ width: 100 }}
                      value={element.thursdaycmmt || ""}
                      onChange={(e) => handleChange(index, e)}
                    />
                    <div
                      style={{
                        width: "100px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                      }}
                    ></div>
                  </TableCell>
                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "1080px",
                    }}
                  ></div>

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
                      value={element.fridayhrs || ""}
                      onChange={(e) => handleChange(index, e)}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      name="fridaycmmt"
                      style={{ width: 100 }}
                      value={element.fridaycmmt || ""}
                      onChange={(e) => handleChange(index, e)}
                    />
                    <div
                      style={{
                        width: "100px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                      }}
                    ></div>
                  </TableCell>
                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "1080px",
                    }}
                  ></div>

                  <TableCell
                    sx={{
                      fontSize: "16px",
                      position: "relative",
                      right: "960px",
                    }}
                  >
                    <TextField
                      disabled
                      size="small"
                      label="  "
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: saturdayColor,
                      }}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      disabled
                      minRows={3}
                      style={{ width: 100 }}
                    />
                    <div
                      style={{
                        width: "100px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                      }}
                    ></div>
                  </TableCell>
                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "1090px",
                    }}
                  ></div>

                  <TableCell
                    sx={{
                      fontSize: "16px",
                      position: "relative",
                      right: "960px",
                    }}
                  >
                    <TextField
                      size="small"
                      disabled
                      label="  "
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: sundayColor,
                      }}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      disabled
                      minRows={3}
                      style={{ width: 100 }}
                    />
                    <div
                      style={{
                        width: "100px",
                        backgroundColor: "#99b6d1",
                        height: "40px",
                        textAlign: "center",
                      }}
                    ></div>
                  </TableCell>
                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "1090px",
                    }}
                  ></div>

                  <TableCell
                    sx={{
                      fontSize: "16px",
                      position: "relative",
                      right: "940px",
                    }}
                  >
                    {total}
                  </TableCell>
                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "990px",
                    }}
                  ></div>

                  <TableCell
                    sx={{
                      fontSize: "16px",
                      position: "relative",
                      right: "940px",
                    }}
                  >
                    <Button onClick={() => removeFormFields(index)}>X</Button>{" "}
                  </TableCell>
                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "1020px",
                    }}
                  ></div>

                  <TableCell></TableCell>
                  <div
                    style={{
                      borderLeft: "1px solid #99b6d1",
                      height: "200px",
                      position: "relative",
                      right: "972px",
                    }}
                  ></div>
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
          onClick={() => addFormFields()}
        >
          Add
        </Button>
        <Button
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
