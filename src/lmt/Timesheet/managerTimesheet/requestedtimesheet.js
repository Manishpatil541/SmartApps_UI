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
import { DataGrid } from "@mui/x-data-grid";
import SaveIcon from '@mui/icons-material/Save';
import Modal from '@mui/material/Modal';
import { Typography } from "@mui/material";

const leaveService = new LeaveService();

function Requestedtimesheet({ user }) {
  const [selectedData, setData] = React.useState([]);
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [compoffdetails, setCompoffDetails] = React.useState([]);
  const [holidaysData, setHolidaysData] = React.useState([]);
  const [timeSheetData, setTimeSheetData] = React.useState([]);
  const [managerComment, setManagerComment] = useState([]);
  const [status, setStatus] = React.useState(null);
  const [_, setIsTrue] = React.useState(false);
  const toast = useContext(ToastContext);
  const [filteredDt, setFilteredDt] = useState([]);
  const [visible, setVisible] = useState(false);
  const [hours, setHours] = useState(0);
  const [open, setOpen] = React.useState(false);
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

  // console.log(filteredDt, 'filteredDt')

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

  // const [checked, setChecked] = React.useState([true, false ]);

  // const handleChange1 = (event) => {
  //   setChecked([event.target.checked ]);
  // };




  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  React.useEffect(() => {
    getHoliday();
  }, []);

  const getHoliday = () => {
    leaveService
      .getHolidayData()
      .then((res) => setHolidaysData(res))
      .catch((err) => console.error(err));
  };

  React.useEffect(() => {
    leaveService
      .getCompoffavaliedlDetails()
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }, []);

  const handleChange = (event) => {
    setStatus(event.target.value);
  };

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

  React.useEffect(() => {
    getTimesheet();
  }, []);

  const handleChangeManagerComment = (value, index) => {
    managerComment[index] = value;
    setManagerComment(managerComment);
  };

  const handleSubmit = () => {
    console.log("sdsadasdasdasd")
    let dt = filteredDt.filter((d) => d.isChecked == true);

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
  let entry_hour, entry_date;

  const handleSubmitEdit = (id) => {
    console.log("sddaaaaaaaaaaaa", id)
    const data = {
      entry_hour: 1231,
      // entry_date: entry_date

    }

    leaveService
      .putTimesheetDataEdit(id, data)
      .then((res) => {
        toast.showSuccess("TimeSheet  data Changed Succssfully !!!!");
        // getTimesheet();
      })
      .catch((err) => {
        console.log(err);
      })


  }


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
  const columns = [
    {
      field: "entry_date",
      headerName: "Date",
      headerClassName: "super-app-theme--header",
      width: 140,
      renderCell: (params) => {
        entry_date = params.row.entry_date

      },

    },
    {
      field: "entry_day",
      headerName: "Day",
      headerClassName: "super-app-theme--header",
      width: 140,
    },
    {
      field: "project_name",
      headerName: "Project Name",
      headerClassName: "super-app-theme--header",
      width: 170,


    },

    {
      field: "project_code_assign_id",
      headerClassName: "super-app-theme--header",
      headerName: "Project Code",
      width: 180,


    },
    {
      field: "project_part_id",
      headerName: "Part No",
      headerClassName: "super-app-theme--header",
      width: 120,
    },
    {
      field: "activity",
      headerName: "Activity",
      headerClassName: "super-app-theme--header",
      width: 150,


    },


    {
      field: "estimated_hour",
      headerName: "Est.hours",
      headerClassName: "super-app-theme--header",
      width: 100,
    },

    {
      field: "week_startd_date",
      headerName: "Start Date",
      headerClassName: "super-app-theme--header",
      width: 100,


    },
    {
      field: "week_end_date",
      headerName: "End Date",
      headerClassName: "super-app-theme--header",
      width: 100,

    },
    {
      field: "status",
      headerName: "Status",
      headerClassName: "super-app-theme--header",
      width: 100,
    },
    {
      field: "entry_hour",
      headerName: "Daily Hours",
      headerClassName: "super-app-theme--header",
      width: 144,
      editable: true,
      renderCell: (params) => {
        entry_hour = params.row.entry_hour
        // hours = params.row.entry_hour
        console.log(hours, 'hhhhhhhhhhhhh')
        if (params) {
          return <TextField value={entry_hour} onChange={(e) => setHours(e.target.value)} />
        }
      },
    },
    {
      field: "entry_description",
      headerName: "Comments",
      headerClassName: "super-app-theme--header",
      width: 200,
    },
    {
      field: "Action",
      headerName: "Action",
      headerClassName: "super-app-theme--header",
      width: 200,

      renderCell: (params) => {
        const id = params.row.id

        return (<>
          <Button onClick={() => handleSubmitEdit(id)}>
            save
          </Button>

        </>)

      },
    },


  ];
  const getDay = (dt) => {
    let date = new Date(dt);
    let day = date.toLocaleString("en-us", { weekday: "long" });
    return day;
  };



  let rows = [];

  filteredDt.forEach((d) => {
    d.timesheet_data.forEach((dayData) => {
      if (d.week_startd_date === visible) {
        rows.push({
          id: dayData.id,
          project_id: d.project_id,
          project_name: d.project_id_name,
          employee_name: d.employee_name,
          project_code_assign_id: d.project_code_assign_id_name,
          entry_date: dayData.entry_date,
          entry_day: getDay(dayData.entry_date),
          entry_hour: dayData.entry_hour,
          activity: d.activity_name,
          project_part_id: d.project_part_id_name,
          entry_description: dayData.entry_description,
          employee_id: d.id
        });
      }
    });
  });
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
                        <Button variant="contained" onClick={() => setVisible(data.week_startd_date)}> {data.employee_id}</Button>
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
              <Button onClick={handleOpen}>Open modal</Button>
              <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"

              >
                <Box
                  sx={{
                    height: 450,
                    width: "100%",
                    "& .super-app-theme--header": {
                      backgroundColor: "#20ad96",
                    },
                    position: "relative",
                    top: "40px"
                  }}
                >
                  <DataGrid
                    columns={columns}
                    rows={rows}

                  />

                </Box>

              </Modal>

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
          {/* <TextField  value={entry_hour} onChange={(e)=>setHours(e.target.value)}/> */}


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
