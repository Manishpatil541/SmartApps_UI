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

  const [date1, setDate1] = useState("");
  const [date2, setDate2] = useState("");
  const [date3, setDate3] = useState("");
  const [date4, setDate4] = useState("");
  const [date5, setDate5] = useState("");

  const [enable, setEnable] = useState([1]);
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [holidaysData, setHolidaysData] = React.useState([]);
  const [timesheetDataweekwise, setTimesheetData1] = React.useState([]);
  const [Compoffdetails, setCompoffDetails] = React.useState([]);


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

  const onSubmitHandle = () => {
    onSubmitHandle1();
    onSubmitHandleFir();
    onSubmitHandleThu();
    onSubmitHandleWed();
    onSubmitHandleTue();
    onSubmitHandleMon();
  };

  const Projectdata = {
    project_id: project,
    project_code_assign_id: projectcode,
    project_part_id:  8,
    activity: activity,
    status: status,
    estimated_hour: hours,
    startdate: startdate,
    enddate: enddate,
  };

  const onSubmitHandle1 = () => {
    const data =  {
      project_id: project,
      project_code_assign_id: projectcode,
      project_part_id: 8,
      activity: activity,
      status: status,
      estimated_hour: hours,
      startdate: startdate,
      enddate: enddate,
    };
    leaveService
      .postTimesheet(data)
      .then((_) => {
        setProject("");
        setProjectcode("");
        setProjectid("");
        setActivity("");
        setHours("");
        setStatus("");
        setStartdate("");
        setEnddate("");
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const onSubmitHandleMon = () => {
    const data = {
      entry_hour: mondayhrs,
      entry_description: mondaycmmt,
      entry_date: moment(mondays).format("YYYY-MM-DD")
    };
    leaveService
      .postDataTimesheet(data)
      .then((_) => {
        setMondayhrs("");
        setMondaycmmt("")
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const onSubmitHandleTue = () => {
    const data = {
      entry_hour: tuesdayhrs,
      entry_description: tuesdaycmmt,
      entry_date: moment(tuesdays).format("YYYY-MM-DD")
    };
    leaveService
      .postDataTimesheet(data)
      .then((_) => {
        setTuesdayhrs("");
        setTuesdaycmmt("")
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const onSubmitHandleWed = () => {
    const data = {
      entry_hour: wednesdayhrs,
      entry_description: wednesdaycmmt,
      entry_date: moment(wednesdays).format("YYYY-MM-DD")
    };
    leaveService
      .postDataTimesheet(data)
      .then((_) => {
        setWednesdayhrs("");
        setWednesdaycmmt("")
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const onSubmitHandleThu = () => {
    const data = {
      entry_hour: thursdayhrs,
      entry_description: thursdaycmmt,
      entry_date: moment(thursdays).format("YYYY-MM-DD")
    };
    leaveService
      .postDataTimesheet(data)
      .then((_) => {
        setThursdayhrs("");
        setThursdaycmmt("")
      })
      .catch((err) => {
        console.error(err);
      });
  };


  const onSubmitHandleFir = () => {
    const data = {
      entry_hour: fridayhrs,
      entry_description: fridaycmmt,
      entry_date: moment(fridays).format("YYYY-MM-DD")
    };
    leaveService
      .postDataTimesheet(data)
      .then((_) => {
        setFridayhrs("");
        setFridaycmmt("")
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


  let total =0.0;
  total=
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
  };;

  let mondayColor, tuesdayColor, wednesdayColor, thursdayColor, fridayColor, saturdayColor, sundayColor;

  let newData = Leavedetails.concat(holidaysData, Compoffdetails)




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
        if (dayName === "Monday" && Leavedetail.leave_status === "Approved" && Leavedetail.from_date === mondays1) {
          mondayColor = "#ffee58";
        }
        if (dayName === "Monday" && Leavedetail.leave_status === "Requested" && Leavedetail.from_date === mondays1) {
          mondayColor = "#ffb74d";
        }
        else if (Leavedetail.date === mondays1) {
          mondayColor = "#7e57c2";
        }

        else if (Compoffdetails.level1_compoffc_status === "Requested" && dayName === "Monday") {
          mondayColor = "#f48fb1";
        }
        else if (Leavedetail.level1_compoffc_status == "Approved" && dayName === "Monday") {
          mondayColor = "#64ffda";
        }

        else if (Leavedetail.leave == "Halfday_Leave" && dayName === "Monday" && Leavedetail.leave_status === "Approved") {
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


      if (dayName === "Tuesday" && Leavedetail.leave_status === "Approved" && Leavedetail.from_date === tuesday1) {
        tuesdayColor = "#ffee58";
      }
      if (dayName === "Tuesday" && Leavedetail.leave_status === "Requested" && Leavedetail.from_date === tuesday1) {
        tuesdayColor = "#ffb74d";
      }
      else if (Leavedetail.date === tuesday1) {
        tuesdayColor = "#7e57c2";
      }
      else if (Leavedetail.level1_compoffc_status === "Requested" && dayName === "Tuesday") {
        tuesdayColor = "#f48fb1";
      }
      else if (Leavedetail.level1_compoffc_status == "Approved" && dayName === "Tuesday") {
        tuesdayColor = "#64ffda";
      }
      else if (Leavedetail.leave == "Halfday_Leave" && dayName === "Tuesday" && Leavedetail.leave_status === "Approved") {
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


      if (dayName === "Wednesday" && Leavedetail.leave_status === "Approved" && Leavedetail.from_date === wednesday1) {
        wednesdayColor = "#ffee58";
      }
      if (dayName === "Wednesday" && Leavedetail.leave_status === "Requested" && Leavedetail.from_date === wednesday1) {
        wednesdayColor = "#ffb74d";
      }
      else if (Leavedetail.date === wednesday1) {
        wednesdayColor = "#7e57c2";
      }

      else if (Leavedetail.level1_compoffc_status === "Requested" && dayName === "Wednesday") {
        wednesdayColor = "#f48fb1";
      }
      else if (Leavedetail.level1_compoffc_status == "Approved" && dayName === "Wednesday") {
        wednesdayColor = "#64ffda";
      }
      else if (Leavedetail.leave == "Halfday_Leave" && dayName === "Wednesday" && Leavedetail.leave_status === "Approved") {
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

      if (dayName === "Thursday" && Leavedetail.leave_status === "Approved" && Leavedetail.from_date === thursday1) {
        thursdayColor = "#ffee58";
      }
      if (dayName === "Thursday" && Leavedetail.leave_status === "Requested" && Leavedetail.from_date === thursday1) {
        thursdayColor = "#ffb74d";
      }
      else if (Leavedetail.date === thursday1) {
        thursdayColor = "#7e57c2";
      }
      else if (Leavedetail.level1_compoffc_status === "Requested" && dayName === "Thursday") {

        thursdayColor = "#f48fb1";
      }

      else if (Leavedetail.level1_compoffc_status == "Approved" && dayName === "Thursday") {
        thursdayColor = "#64ffda";
      }
      else if (Leavedetail.leave == "Halfday_Leave" && dayName === "Thursday" && Leavedetail.leave_status === "Approved") {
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

      if (dayName === "Friday" && Leavedetail.leave_status === "Approved" && Leavedetail.from_date === friday1) {
        fridayColor = "#ffee58";
      }
      if (dayName === "Friday" && Leavedetail.leave_status === "Requested" && Leavedetail.from_date === friday1) {
        fridayColor = "#ffb74d";
      }
      else if (Leavedetail.date === friday1) {
        fridayColor = "#7e57c2";
      }
      else if (Leavedetail.level1_compoffc_status === "Requested" && dayName === "Friday") {
        fridayColor = "#f48fb1";
      }
      else if (Leavedetail.level1_compoffc_status == "Approved" && dayName === "Friday") {
        fridayColor = "#64ffda";
      }
      else if (Leavedetail.leave == "Halfday_Leave" && dayName === "Friday" && Leavedetail.leave_status === "Approved") {
        fridayColor = "#64b5f6";

      }

    });
  }
  
  

  return (
    <div style={{ top: "20px", position: "relative" }}>


      <TableContainer
        component={Paper}
        sx={{ width: "1550px" }}
        className="table3"
      >
        <Table>
          <TableHead>
            <TableRow
              sx={{ height: "60px" }}
              style={{ backgroundColor: "#eceff1" , }}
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
                sx={{ fontWeight: "600", color: "black", paddingLeft: "50px"  }}
                 
              >
               <p style={{position:"relative",left:"60px"}}>activities</p>  
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black" ,paddingLeft:"60px"}}
              >
                est.hours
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
                start date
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
                end date
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", paddingLeft: "60px" }}
              >
                status
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black"  }}
              >
                Mon
                <p style={{ whiteSpace: "nowrap" }}>{mondays}</p>
                 
              </TableCell>

              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", paddingLeft: "10px " }}
     
              >
                Tue
                <p style={{ whiteSpace: "nowrap" }}>{tuesdays}</p>
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", paddingLeft: "20px "  }}
            
              >
                Wed
                <p>{wednesdays}</p>
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              
              >
                Thu
                <p>{thursdays}</p>
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
            
              >
                Fri
                <p>{fridays}</p>
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
            
              >
                Sat
                <p>{saturdays}</p>
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
               
              >
             Sun
                <p>{sundays}</p>
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              >
                total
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
            {enable.map((i) => {
              return (
                <TableRow>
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
                        sx={{ width: "140px" }}
                        value={project}
                        onChange={(e) => setProject(e.target.value)}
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
                    <div style={{ width: "140px", backgroundColor: "#99b6d1", height: "40px", textAlign: 'center',position:"relative",top:"50px" }} ><h4  style={{position:"relative",top:"10px"}}>Total</h4> </div>
                       </TableCell>
                       <div style={{borderLeft:"1px solid #99b6d1",  height: "200px"}}></div>
                       
                  <TableCell>
                    <FormControl fullWidth size="small" style={{position:"relative", right:"140px" }}>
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
                        sx={{ width: "140px" }}
                        value={projectcode}
                        onChange={(e) => setProjectcode(e.target.value)}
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
                    <div style={{ width: "140px", backgroundColor: "#99b6d1", height: "40px", textAlign: 'center',position:"relative",top:"50px" ,right:"140px" }} ></div>
                                       </TableCell>
                  <div style={{borderLeft:"1px solid #99b6d1",  height: "200px",position:"relative",right:"140px"}}></div>
                  
                  <TableCell>
                    <FormControl fullWidth size="small" style={{position:"relative", right:"260px" }}>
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
                        sx={{ width: "140px" }}
                        value={partNumber}
                        onChange={(e) => setPartNumber(e.target.value)}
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
                    <div style={{ width: "140px", backgroundColor: "#99b6d1", height: "40px", textAlign: 'center' ,position:"relative",top:"50px" ,right:"260px"}} >{ }</div>

                  </TableCell>
                  <div style={{borderLeft:"1px solid #99b6d1",  height: "200px",position:"relative",right:"260px"}}></div>
                   
                  <TableCell>
                    <FormControl fullWidth size="small" style={{position:"relative", right:"390px" }}>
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
                        sx={{ width: "140px" }}
                        value={activity}
                        onChange={(e) => setActivity(e.target.value)}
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
                    <div style={{ width: "140px", backgroundColor: "#99b6d1", height: "40px", textAlign: 'center',position:"relative",top:"50px" ,right:"390px" }} >{ }</div>

                  </TableCell>
                  <TableCell>
                    <TextField
                      label="Hrs "
                      size="small"
                      sx={{ width: "60px", margin: 1, marginLeft: "17px" }}
                      style={{position:"relative", right:"370px" }}
                      value={hours}
                      onChange={(e) => setHours(e.target.value)}
                    />
                    <div   style={{width:"140px",backgroundColor:"#99b6d1",height:"40px",textAlign:'center',position:"relative",top:"42px"  }} >{ }</div>
                
                  </TableCell>
                  <div style={{borderLeft:"1px solid #99b6d1",  height: "200px",position:"relative",right:"540px"}}></div>
                 
                  <TableCell>
                    <TextField
                      sx={{ width: "180px" }}
                      id="outlined-basic"
                      variant="outlined"
                      size="small"
                      type="datetime-local"
                      label=" "
                      value={startdate}
                      onChange={(e) => setStartdate(e.target.value)}
                    />
                    <div   style={{width:"180px",backgroundColor:"#99b6d1",height:"40px",textAlign:'center' ,position:"relative",top:"50px" }} >{ }</div>
                
                  </TableCell>
                  <TableCell>
                    <TextField
                      sx={{ width: "180px" }}
                      id="outlined-basic"
                      size="small"
                      variant="outlined"
                      type="datetime-local"
                      label=" "
                      value={enddate}
                      onChange={(e) => setEnddate(e.target.value)}
                    />
                    <div style={{ width: "180px", backgroundColor: "#99b6d1", height: "40px", textAlign: 'center',position:"relative",top:"50px"  }} >{ }</div>

                  </TableCell>
                  <TableCell>
                    <FormControl fullWidth size="small">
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
                        sx={{ width: "140px" }}
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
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
                    <div style={{ width: "140px", 
                    backgroundColor: "#99b6d1", height: "40px",
                     textAlign: 'center',position:"relative",top:"50px"  }} >{ }</div>

                  </TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>
                    {""}
                    <TextField
                      label="  "
                      size="small"
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: mondayColor,
                        //  backgroundColor: mondayss === "Monday" ? 'black' : null
                      }}
                      value={mondayhrs}
                      onChange={(e) => setMondayhrs(e.target.value)}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      size="small"
                      style={{ width: 100 }}
                      value={mondaycmmt}
                      onChange={(e) => setMondaycmmt(e.target.value)}
                    />
                    <div style={{ width: "100px", backgroundColor: "#99b6d1", height: "40px", textAlign: 'center' }} >{mondayhrs}</div>
       
                  </TableCell>

                  <TableCell style={{ fontSize: "16px",   position:"relative" , right:"20px" }}>
                    {" "}
                    <TextField
                      label="  "
                      size="small"
                      // type="number"

                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: tuesdayColor,
                      }}
                      value={tuesdayhrs}
                      onChange={(e) => setTuesdayhrs(e.target.value)}
                    />

                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      style={{ width: 100 }}
                      value={tuesdaycmmt}
                      onChange={(e) => setTuesdaycmmt(e.target.value)}
                    />
                    <div style={{ width: "100px", backgroundColor: "#99b6d1", height: "40px", textAlign: 'center' }} >{tuesdayhrs}</div>
                  </TableCell>

                  <TableCell style={{ fontSize: "16px",   position:"relative" , right:"40px" }}>
                    {" "}
                    <TextField
                      label=" Hrs "
                      size="small"
                      // type="number"
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: wednesdayColor,
                      }}
                      value={wednesdayhrs}
                      onChange={(e) => setWednesdayhrs(e.target.value)}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      style={{ width: 100 }}
                      value={wednesdaycmmt}
                      onChange={(e) => setWednesdaycmmt(e.target.value)}
                    />{" "}
                    <div style={{ width: "100px", backgroundColor: "#99b6d1", height: "40px", textAlign: 'center' }} >{wednesdayhrs}</div>

                  </TableCell>
                  <TableCell style={{ fontSize: "16px",   position:"relative" , right:"60px" }}>
                    {" "}
                    <TextField
                      label=" Hrs "
                      size="small"
                      // type="number"
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: thursdayColor,
                      }}
                      value={thursdayhrs}
                      onChange={(e) => setThursdayhrs(e.target.value)}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      style={{ width: 100 }}
                      value={thursdaycmmt}
                      onChange={(e) => setThursdaycmmt(e.target.value)}
                    />{" "}
                    <div style={{ width: "100px", backgroundColor: "#99b6d1", height: "40px", textAlign: 'center' }} >{thursdayhrs}</div>

                  </TableCell>
                  <TableCell style={{ fontSize: "16px",   position:"relative" , right:"78px" }}>
                    {" "}
                    <TextField
                      label="  "
                      size="small"
                      // type="number"
                      sx={{
                        width: "60px",
                        margin: 1,
                        marginLeft: "17px",
                        backgroundColor: fridayColor,
                      }}
                      value={fridayhrs}
                      onChange={(e) => setFridayhrs(e.target.value)}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      minRows={3}
                      style={{ width: 100 }}
                      value={fridaycmmt}
                      onChange={(e) => setFridaycmmt(e.target.value)}
                    />{" "}
                    <div style={{ width: "100px", backgroundColor: "#99b6d1", height: "40px", textAlign: 'center' }} >{fridayhrs}</div>

                  </TableCell>
                  <TableCell style={{ fontSize: "16px",   position:"relative" , right:"98px" }}>
                    {" "}
                    <TextField
                      disabled
                      size="small"
                      label=" Hrs "
                      // type="number"
                      sx={{ width: "60px", margin: 1, marginLeft: "17px", backgroundColor: saturdayColor }}
                    // value={saturday}
                    // onChange={(e) => setSaturday(e.target.value)}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      disabled
                      minRows={3}
                      style={{ width: 100 }}
                    // value={saturday1}
                    // onChange={(e) => setSaturday1(e.target.value)}
                    />
                    <div style={{ width: "100px", backgroundColor: "#99b6d1", height: "40px", textAlign: 'center' }} >{mondayhrs}</div>

                  </TableCell>
                  <TableCell style={{ fontSize: "16px",   position:"relative" , right:"110px" }}>
                    {" "}
                    <TextField
                      size="small"
                      disabled
                      label="  "
                      // type="number"
                      sx={{ width: "60px", margin: 1, marginLeft: "17px", backgroundColor: sundayColor }}
                    // value={sunday}
                    // onChange={(e) => setSunday(e.target.value)}
                    />
                    <TextareaAutosize
                      aria-label="minimum height"
                      disabled
                      minRows={3}
                      style={{ width: 100 }}
                    // value={sunday1}
                    // onChange={(e) => setSunday1(e.target.value)}
                    />
                    <div style={{ width: "100px", backgroundColor: "#99b6d1", height: "40px", textAlign: 'center' }} >{mondayhrs}</div>

                  </TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>{total}</TableCell>
                  {/* <TableCell sx={{ fontSize: "16px" }}>* </TableCell> */}
                  <TableCell sx={{ fontSize: "16px" }}>
                    <Button onClick={() => handledelete(i)}>X</Button>{" "}
                  </TableCell>
                </TableRow>
              );
            })}


          </TableBody>
        </Table>
      </TableContainer>

      <div style={{ position: "relative", top: "20px" }}>
        <Button variant="outlined" style={{ left: "520px" }} onClick={addTimeSheetRow}>
          Add
        </Button>
        <Button
          variant="outlined"
          onClick={onSubmitHandle}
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
