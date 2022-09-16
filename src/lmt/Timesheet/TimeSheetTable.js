import React, { useState } from "react";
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
import { right } from "@popperjs/core";

const leaveService = new LeaveService();
export default function TimeSheetTable() {
  // const [Leavedetails, setLeaveDetails] = React.useState([]);

  var mondayss;
  const [project, setProject] = useState("");
  const [projectcode, setProjectcode] = useState("");
  const [partNumber, setPartNumber] = useState("");
  const [projectid, setProjectid] = useState("");
  const [activity, setActivity] = useState("");
  const [status, setStatus] = useState("");
  const [hours, setHours] = useState("");
  const [startdate, setStartdate] = useState("");
  const [enddate, setEnddate] = useState("");
  const [mondayhrs, setMondayhrs] = useState("");
  const [tuesdayhrs, setTuesdayhrs] = useState("");
  const [wednesdayhrs, setWednesdayhrs] = useState("");
  const [thursdayhrs, setThursdayhrs] = useState("");
  const [fridayhrs, setFridayhrs] = useState("");

  const [mondaycmmt, setMondaycmmt] = useState("");
  const [tuesdaycmmt, setTuesdaycmmt] = useState("");
  const [wednesdaycmmt, setWednesdaycmmt] = useState("");
  const [thursdaycmmt, setThursdaycmmt] = useState("");
  const [fridaycmmt, setFridaycmmt] = useState("");

  const [enable, setEnable] = useState([1]);
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [holidaysData, setHolidaysData] = React.useState([]);
  const [timesheetDataweekwise, setTimesheetData1] = React.useState([]);
  const [Compoffdetails, setCompoffDetails] = React.useState([]);
  const [formValues, setFormValues] = useState([
    {
      project: "",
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

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  React.useEffect(() => {
    leaveService
      .getTimeSheetdata("api/timesheet/TimesheetData/")
      .then((res) => setTimesheetData1(res))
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

  React.useEffect(() => {
    getHoliday();
  }, []);

  function addTimeSheetRow() {
    const abc = [...enable, [1]];
    setEnable(abc);
  }

  function handledelete(i) {
    const deletenable = [...enable];
    deletenable.splice(i, 1);
    setEnable(deletenable);
  }

  const [options, setOptions] = useState({
    project_id: { choices: [] },
    project_code_assign_id: { choices: [] },
    project_part_id: { choices: [] },
    activity: { choices: [] },
    status: { choices: [] },
  });

  //   let handleSubmit = (event) => {
  //     event.preventDefault();
  //     alert(JSON.stringify(formValues));
  // }

  const onSubmitHandle = () => {
    // handleSubmit();
    onSubmitHandleTu();
  };
  console.log(formValues)
  const handleSubmit = () => {
    const data = {
      project_id: formValues.project,
      project_code_assign_id:formValues.projectcode,
      project_part_id: 8,
      activity:formValues.activity,
      status:formValues.status,
      estimated_hour: formValues.hours,
      startdate: formValues.startdate,
      enddate: formValues.enddate,
    };
    leaveService
      .postTimesheet(data)
      .then((res) => {
        setProject("");
        setProjectcode("");
        setProjectid("");
        setActivity("");
        setHours("");
        setStatus("");
        setStartdate("");
        setEnddate("");
        onSubmitHandleTu(res.id)
        // onSubmitHandleFir(res.id);
        // onSubmitHandleThu(res.id);
        // onSubmitHandleWed(res.id);
        // onSubmitHandleTue(res.id);
        // onSubmitHandleMon(res.id);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const onSubmitHandleMon = (id) => {
    const data = {
      entry_hour: mondayhrs,
      timesheet_row_id: id,
      entry_description: mondaycmmt,
      entry_date: moment(mondays).format("YYYY-MM-DD"),
    };
    leaveService
      .postDataTimesheet(data)
      .then((_) => {
        setMondayhrs("");
        setMondaycmmt("");
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const onSubmitHandleTue = (id) => {
    const data = {
      entry_hour: tuesdayhrs,
      timesheet_row_id: id,
      entry_description: tuesdaycmmt,
      entry_date: moment(tuesdays).format("YYYY-MM-DD"),
    };
    leaveService
      .postDataTimesheet(data)
      .then((_) => {
        setTuesdayhrs("");
        setTuesdaycmmt("");
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const onSubmitHandleWed = (id) => {
    const data = {
      entry_hour: wednesdayhrs,
      timesheet_row_id: id,
      entry_description: wednesdaycmmt,
      entry_date: moment(wednesdays).format("YYYY-MM-DD"),
    };
    leaveService
      .postDataTimesheet(data)
      .then((_) => {
        setWednesdayhrs("");
        setWednesdaycmmt("");
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const days = ["mondays", "tuesdays", "wednesdays", "thursdays", "fridays"];


  let onSubmitHandleTu = (id) => {
  days.forEach((day) =>
  leaveService
    .postDataTimesheet({ 
      entry_hour: formValues[`${day}hrs`],
      entry_description: formValues[`${day}cmmt`],
      entry_date: moment(thursdays).format("YYYY-MM-DD"),
      timesheet_row_id:  id
    
    })
  );
};

  const onSubmitHandleThu = (id) => {
    const data = {
      entry_hour: thursdayhrs,
      timesheet_row_id: id,
      entry_description: thursdaycmmt,
      entry_date: moment(thursdays).format("YYYY-MM-DD"),
    };
    leaveService
      .postDataTimesheet(data)
      .then((_) => {
        setThursdayhrs("");
        setThursdaycmmt("");
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const onSubmitHandleFir = (id) => {
    const data = {
      entry_hour: fridayhrs,
      timesheet_row_id: id,
      entry_description: fridaycmmt,
      entry_date: moment(fridays).format("YYYY-MM-DD"),
    };
    leaveService
      .postDataTimesheet(data)
      .then((_) => {
        setFridayhrs("");
        setFridaycmmt("");
      })
      .catch((err) => {
        console.error(err);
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

  let total = 0.0;
  total =
    parseInt(mondayhrs) +
    parseInt(tuesdayhrs) +
    parseInt(wednesdayhrs) +
    parseInt(thursdayhrs) +
    parseInt(fridayhrs);

  // console.log("total",total)

  var curr = new Date(); // get current date

  var first = curr.getDate() - curr.getDay(); // First day is the day of the month - the day of the week

  var last = first + 7; // last day is the first day + 6

  var firstday = new Date(curr.setDate(first + 1)).toUTCString();

  var seconday = new Date(curr.setDate(first + 2)).toUTCString();

  var thirday = new Date(curr.setDate(first + 3)).toUTCString();

  var fourth = new Date(curr.setDate(first + 4)).toUTCString();

  var fifth = new Date(curr.setDate(first + 5)).toUTCString();

  var sixth = new Date(curr.setDate(first + 6)).toUTCString();

  var seventh = new Date(curr.setDate(first + 7)).toUTCString();

  var mondays = firstday.substr(5, 12);

  var tuesdays = seconday.substr(5, 12);

  var wednesdays = thirday.substr(5, 12);

  var thursdays = fourth.substr(5, 12);

  var fridays = fifth.substr(5, 12);

  var saturdays = sixth.substr(5, 12);

  var sundays = seventh.substr(5, 12);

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
        project: "",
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

  // let handleSubmit = () => {
  //   // alert(JSON.stringify(formValues));
  //   console.log(JSON.stringify(formValues));
  // };

  let removeFormFields = (i) => {
    let newFormValues = [...formValues];
    newFormValues.splice(i, 1);
    setFormValues(newFormValues);
  };

  return (
    <div style={{ top: "30px", position: "relative", alignContent: "center" }}>
      <TableContainer
        component={Paper}
        sx={{ width: "1500px" }}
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
            {/* {Leavedetails.map((Leavedetail) => { */}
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
                        name="project"
                        sx={{ width: "140px" }}
                        value={element.project || ""}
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
                      label="  "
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
                      label="  "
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
                    >
                      {tuesdayhrs}
                    </div>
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
                    >
                      {wednesdaycmmt}
                    </div>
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
                    >
                      {thursdaycmmt}
                    </div>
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
                      label="  "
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
                    >
                      {fridaycmmt}
                    </div>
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
                    >
                      {mondayhrs}
                    </div>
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
                    >
                      {mondayhrs}
                    </div>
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
          onClick={() => onSubmitHandle()}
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
}
