import React, { useState, useEffect, useContext } from "react";
import styles from "../ManagerTimsheet.module.css"
import Requestedtimesheet from "./requestedtimesheet";
import ColorBox from "../EmployeeTimesheet/ColorBox";
import LeaveService from "../ManagerServicePage";
import { ToastContext } from "../../../providers/ToastProvider";
import moment from "moment";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Button, TextField, Box, Checkbox, Typography, FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { Stack } from "@mui/system";
import { connect } from "react-redux";
const initialValues =
{

    employee: ""

};
function Wisetimesheet({ user }) {
    const leaveService = new LeaveService();
    const [applyTimeSheet, setApplyTimeSheet] = useState([]);
    const [visible, setVisible] = useState(false);
    const [selectedData, setData] = useState([])
    const [status, setStatus] = useState(" ");
    const [Leavedetails, setLeaveDetails] = React.useState([]);
    const [Leavedetails1, setLeaveDetails1] = React.useState([]);
    const [compoffdetails, setCompoffDetails] = React.useState([]);
    const [holidaysData, setHolidaysData] = React.useState([]);
    const [managerComment, setManagerComment] = useState([]);
    const [profileDetails, setProfileDetails] = useState([])
    const [formValues, setFormValues] = useState(initialValues);
    const toast = useContext(ToastContext);

    let filteredData = applyTimeSheet.filter(
        (data) => data.approval_status === "Requested"
    );

    useEffect(() => {
        user && leaveService
            .getProfileDetails(`api/profile/?reports_to=${user.id}`)
            .then((res) => setProfileDetails(res))
            .catch((err) => console.error(err));

    }, [])

    const a = profileDetails.filter((d) => d.username === formValues.employee)
    const id = a.map((d) => {
        return d.id
    })


    useEffect(() => {
        user && leaveService
            .getDetails(`api/timesheet/Apply_Timesheet/?employee_name=${id}`)
            .then((res) => setLeaveDetails1(res))
            .catch((err) => console.error(err));
    }, [formValues]);

    let ids = Leavedetails1.map((value) => {
        return value.employee_id
    })
    ids = [...new Set(ids)]

    useEffect(() => {
        getTimesheet();
    }, []);
    const getTimesheet = () => {
        leaveService.getTimesheet().then((data) => setApplyTimeSheet(data));
    };
    let monday, monday1, monday2, monday3, monday4, monday5, monday6, monday7, monday8, monday9;
    const today = new Date();

    const first = today.getDate() - today.getDay() + 1;
    monday = new Date(today.setDate(first));
    const mondayConverted = moment(monday).format("YYYY-MM-DD");

    const first1 = today.getDate() - today.getDay() - 6;
    monday1 = new Date(today.setDate(first1));
    const mondayConverted1 = moment(monday1).format("YYYY-MM-DD");

    const first2 = today.getDate() - today.getDay() - 6;
    monday2 = new Date(today.setDate(first2));
    const mondayConverted2 = moment(monday2).format("YYYY-MM-DD");

    const first3 = today.getDate() - today.getDay() - 6;
    monday3 = new Date(today.setDate(first3));
    const mondayConverted3 = moment(monday3).format("YYYY-MM-DD");

    const first4 = today.getDate() - today.getDay() - 6;
    monday4 = new Date(today.setDate(first4));
    const mondayConverted4 = moment(monday4).format("YYYY-MM-DD");

    const first5 = today.getDate() - today.getDay() - 6;
    monday5 = new Date(today.setDate(first5));
    const mondayConverted5 = moment(monday5).format("YYYY-MM-DD");

    const first6 = today.getDate() - today.getDay() - 6;
    monday6 = new Date(today.setDate(first6));
    const mondayConverted6 = moment(monday6).format("YYYY-MM-DD");

    const first7 = today.getDate() - today.getDay() - 6;
    monday7 = new Date(today.setDate(first7));
    const mondayConverted7 = moment(monday7).format("YYYY-MM-DD");

    const first8 = today.getDate() - today.getDay() - 6;
    monday8 = new Date(today.setDate(first8));
    const mondayConverted8 = moment(monday8).format("YYYY-MM-DD");

    const first9 = today.getDate() - today.getDay() - 6;
    monday9 = new Date(today.setDate(first9));
    const mondayConverted9 = moment(monday9).format("YYYY-MM-DD");

    let uniqueid = [...new Set(applyTimeSheet.map(item => item.employee_id))];
    uniqueid = uniqueid.sort((a, b) => a - b)


    let getHours = [],
        totalMondayConverted = "",
        totalmondayConverted3 = "",
        totalmondayConverted1 = "",
        totalmondayConverted2 = "",
        totalmondayConverted4 = "",
        totalmondayConverted5 = "",
        totalmondayConverted6 = "",
        totalmondayConverted7 = "",
        totalmondayConverted8 = "",
        totalmondayConverted9 = "",
        mondayStatus = "",
        mondayStatus1 = "",
        mondayStatus2 = "",
        mondayStatus3 = "",
        mondayStatus4 = "",
        mondayStatus5 = "",
        mondayStatus6 = "",
        mondayStatus7 = "",
        mondayStatus8 = "",
        mondayStatus9 = "";

    const getName = (data) => {
        let found = applyTimeSheet.find((d) => d.employee_id === data);
        if (found) {

            applyTimeSheet.map((hours) => {
                getHours = hours.timesheet_data.map(value => {
                    return value.entry_hour;
                })

                if (hours.week_startd_date === mondayConverted && hours.employee_id === data) {
                    totalMondayConverted = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                    mondayStatus = hours.approval_status
                }

                if (hours.week_startd_date === mondayConverted3 && hours.employee_id === data) {
                    totalmondayConverted3 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                    mondayStatus3 = hours.approval_status
                }
                if (hours.week_startd_date === mondayConverted1 && hours.employee_id === data) {
                    totalmondayConverted1 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                    mondayStatus1 = hours.approval_status
                }
                if (hours.week_startd_date === mondayConverted2 && hours.employee_id === data) {
                    totalmondayConverted2 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                    mondayStatus2 = hours.approval_status
                }
                if (hours.week_startd_date === mondayConverted4 && hours.employee_id === data) {
                    totalmondayConverted4 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                    mondayStatus4 = hours.approval_status
                }
                if (hours.week_startd_date === mondayConverted5 && hours.employee_id === data) {
                    totalmondayConverted5 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                    mondayStatus5 = hours.approval_status
                }
                if (hours.week_startd_date === mondayConverted6 && hours.employee_id === data) {
                    totalmondayConverted6 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                    mondayStatus6 = hours.approval_status
                }
                if (hours.week_startd_date === mondayConverted7 && hours.employee_id === data) {
                    totalmondayConverted7 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                    mondayStatus7 = hours.approval_status
                }
                if (hours.week_startd_date === mondayConverted8 && hours.employee_id === data) {
                    totalmondayConverted8 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                    mondayStatus8 = hours.approval_status
                }
                if (hours.week_startd_date === mondayConverted9 && hours.employee_id === data) {
                    totalmondayConverted9 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                    mondayStatus9 = hours.approval_status
                }
            })
            return found["employee_name"];
        }
        return "";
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

    function handleAddData(item) {
        var index = selectedData.findIndex((x) => x.id == item.id);
        if (index == -1) {
            selectedData.push(item);
        } else {
            selectedData.splice(index, 1);
        }

    }
    const handleChangeManagerComment = (value, index) => {
        managerComment[index] = value;
        setManagerComment(managerComment);
    };
    const handleChange = (event) => {
        setStatus(event.target.value);
    };
    const handleSubmit = () => {
        selectedData.map((data) => {
            data = { ...data, approval_status: "Approved" };

            leaveService
                .putTimesheetData(data.id, data)
                .then((res) => {
                    getTimesheet();
                    toast.showSuccess("Approved")
                })
                .catch((err) => {
                    console.log(err);
                });
        });
    };
    const finalData = filteredData.filter((value) => value.employee_id === visible);
    const handleSubmitReject = () => {
        selectedData.map((data, index) => {
            data = {
                ...data,
                approval_status: "Rejected",
                manager_comment: managerComment[index],
            };

            leaveService
                .putTimesheetData(data.id, data)
                .then((res) => {
                    getTimesheet();
                    toast.showError("TimeSheet Rejected  Succssfully !!!!");
                })
                .catch((err) => {
                    console.log(err);
                });
        });
    };
    let colour = status === "Requested" ? "green" : "red";
    const addDays = (date, n) => {
        const oneDayInMs = 86400 * 1000;
        return new Date(Date.parse(date) + n * oneDayInMs);
    };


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

    const getColor = (data = [], searchKey, searchValue, date) => {
        const getDay = (datestring) => {
            let d = new Date(datestring);
            let dayName = d.toString().split(" ")[0];
            return dayName;
        };
        let dt = moment(date).format("YYYY-MM-DD");

        let ifholidayDtfound = holidaysData.find((item) => item.date === dt);
        let ifLeaveDtfound = Leavedetails.find((item) => item.from_date === dt);
        let ifCompOffDtfound = compoffdetails.find((item) => item.from_date === dt);
        let found = data.find((dt) => getDay(dt[searchKey]) === searchValue);
        let mondayColor, tuesdayColor;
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
                    if (dayName === "Monday" && Leavedetail.leave_status === "Approved") {
                        mondayColor = "#ffee58";
                    }
                    if (dayName === "Monday" && Leavedetail.leave_status === "Requested") {
                        mondayColor = "#ffb74d";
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
                    Leavedetail.leave_status === "Approved"
                    // Leavedetail.from_date === tuesdayDt
                ) {
                    tuesdayColor = "#ffee58";
                }
                if (
                    dayName === "Tuesday" &&
                    Leavedetail.leave_status === "Requested"
                    // Leavedetail.from_date === tuesdayDt
                ) {
                    tuesdayColor = "#ffb74d";
                }
                if (
                    Leavedetail.level1_compoffc_status === "Requested" &&
                    // Leavedetail.from_date === tuesdayDt
                    dayName === "Tuesday"
                ) {
                    tuesdayColor = "#f48fb1";
                }
                if (
                    Leavedetail.level1_compoffc_status == "Approved" &&
                    // Leavedetail.from_date === tuesdayDt &&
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
    const handleFormValues = (e) => {
        setFormValues({
            ...formValues,
            [e.target.name]: e.target.value
        })
    }
    return (

        <div>

            <FormControl sx={{ m: 0.5, minWidth: 170, }}   >
                <InputLabel>Select Employee</InputLabel>
                <Select name="employee" value={formValues.employee} onChange={handleFormValues} label="Select Employee"sx={{ height: "56px", bottom: "4px" }}>
                    {profileDetails.map((name) => (
                        <MenuItem key={name.id} value={name.username}>
                            {name.username}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <>
                <TableContainer
                    component={Paper}
                    style={{ marginTop: "80px" }}
                >
                    {Leavedetails1.length === 0 && <span style={{ color: "red" }}>No Data Available!!!</span>}
                    <Table>
                        <TableHead>
                            <TableRow style={{ backgroundColor: "#4db6ac" }}>
                                <TableCell  >
                                    <p className={styles.tablecell}> Employee ID</p>
                                </TableCell>
                                <TableCell>
                                    <p className={styles.tablecell}>Employee Name</p>
                                </TableCell>
                                <TableCell>
                                    <p className={styles.tablecell}>{mondayConverted9}</p>
                                </TableCell>
                                <TableCell>
                                    <p className={styles.tablecell}>{mondayConverted8}</p>
                                </TableCell>
                                <TableCell>
                                    <p className={styles.tablecell}>{mondayConverted7}</p>
                                </TableCell>
                                <TableCell>
                                    <p className={styles.tablecell}>{mondayConverted6}</p>
                                </TableCell>
                                <TableCell>
                                    <p className={styles.tablecell}>{mondayConverted5}</p>
                                </TableCell>
                                <TableCell>
                                    <p className={styles.tablecell}>{mondayConverted4}</p>
                                </TableCell>
                                <TableCell>
                                    <p className={styles.tablecell}>{mondayConverted3}</p>
                                </TableCell>
                                <TableCell>
                                    <p className={styles.tablecell}>{mondayConverted2}</p>
                                </TableCell>
                                <TableCell>
                                    <p className={styles.tablecell}>{mondayConverted1}</p>
                                </TableCell>
                                <TableCell>
                                    <p className={styles.tablecell}>{mondayConverted}</p>
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>

                            {ids.map(values => {
                                return (<>
                                    <TableRow>
                                        <TableCell align="center">
                                            <Button variant="outlined" onClick={() => setVisible(values)}>{values}</Button>
                                        </TableCell>
                                        <TableCell align="center"> {getName(values)}  </TableCell>

                                        <TableCell sx={{ color: mondayStatus9 === "Requested" ? "red" : "green" }} align="center">{totalmondayConverted9 === "" ? 0 : totalmondayConverted9}</TableCell>
                                        <TableCell sx={{ color: mondayStatus8 === "Requested" ? "red" : "green" }} align="center">{totalmondayConverted8 === "" ? 0 : totalmondayConverted8}</TableCell>
                                        <TableCell sx={{ color: mondayStatus7 === "Requested" ? "red" : "green" }} align="center">{totalmondayConverted7 === "" ? 0 : totalmondayConverted7}</TableCell>
                                        <TableCell sx={{ color: mondayStatus6 === "Requested" ? "red" : "green" }} align="center">{totalmondayConverted6 === "" ? 0 : totalmondayConverted6}</TableCell>
                                        <TableCell sx={{ color: mondayStatus5 === "Requested" ? "red" : "green" }} align="center">{totalmondayConverted5 === "" ? 0 : totalmondayConverted5}</TableCell>
                                        <TableCell sx={{ color: mondayStatus4 === "Requested" ? "red" : "green" }} align="center">{totalmondayConverted4 === "" ? 0 : totalmondayConverted4}</TableCell>
                                        <TableCell sx={{ color: mondayStatus3 === "Requested" ? "red" : "green" }} align="center">{totalmondayConverted3 === "" ? 0 : totalmondayConverted3}</TableCell>
                                        <TableCell sx={{ color: mondayStatus2 === "Requested" ? "red" : "green" }} align="center">{totalmondayConverted2 === "" ? 0 : totalmondayConverted2}</TableCell>
                                        <TableCell sx={{ color: mondayStatus1 === "Requested" ? "red" : "green" }} align="center">{totalmondayConverted1 === "" ? 0 : totalmondayConverted1}</TableCell>
                                        <TableCell sx={{ color: mondayStatus === "Requested" ? "red" : "green" }} align="center">{totalMondayConverted === "" ? 0 : totalMondayConverted}</TableCell>
                                    </TableRow>
                                </>)
                            })}


                        </TableBody>
                    </Table>
                </TableContainer></>
            {visible &&
                <div style={{ position: "relative", top: "60px" }}>
                    <ColorBox />
                    <TableContainer sx={{ marginTop: "10px" }} component={Paper}>
                        <Table sx={{ minWidth: 650 }} aria-label="simple table">
                            <TableHead sx={{ backgroundColor: "#e0e0e0", fontSize: "20px" }}>
                                <TableRow style={{ backgroundColor: "#4db6ac" }}>
                                    <TableCell className={styles.tableheadcell}>Select
                                    </TableCell>
                                    <TableCell className={styles.tableheadcell}> Employee ID </TableCell>
                                    <TableCell className={styles.tableheadcell}> Employee Name</TableCell>
                                    <TableCell className={styles.tableheadcell}> Week Start Date </TableCell>
                                    <TableCell className={styles.tableheadcell} >Status </TableCell>
                                    <TableCell className={styles.tableheadcell}>Mon</TableCell>
                                    <TableCell className={styles.tableheadcell}>Tue </TableCell>
                                    <TableCell className={styles.tableheadcell}> Wed</TableCell>
                                    <TableCell className={styles.tableheadcell}> Thu</TableCell>
                                    <TableCell className={styles.tableheadcell} >Fri </TableCell>
                                    <TableCell className={styles.tableheadcell}> Sat</TableCell>
                                    <TableCell className={styles.tableheadcell} >Sun </TableCell>
                                    <TableCell className={styles.tableheadcell} >Manager Comment </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {finalData.map((data, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                                    >
                                        <TableCell component="th" scope="row">
                                            <Checkbox onClick={() => handleAddData(data)} />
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
                                                    value={data.employee_id}
                                                    sx={{
                                                        "& legend": { display: "none" },
                                                        "& fieldset": { top: 0 },
                                                    }}
                                                />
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
                                                    height: 90,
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
                                            </Box>
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box
                                                sx={{
                                                    border: "2px solid green ",
                                                    height: 90,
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
                                            </Box>
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box
                                                sx={{
                                                    border: "2px solid green ",
                                                    height: 90,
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
                                            </Box>
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box
                                                sx={{
                                                    border: "2px solid green ",
                                                    height: 90,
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
                                            </Box>
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box
                                                sx={{
                                                    border: "2px solid green ",
                                                    height: 90,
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
                                            </Box>
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box
                                                sx={{
                                                    border: "2px solid green ",
                                                    height: 90,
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
                                            </Box>
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box
                                                sx={{
                                                    border: "2px solid green ",
                                                    height: 90,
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
                                                        backgroundColor: "#bdbdbd"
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

                    <div style={{ justifyContent: "center" }}>
                        <Button
                            onClick={handleSubmit}
                            sx={{ marginTop: "3%", marginLeft: "45%" }}
                            variant="contained"
                            color="success"
                        >
                            Approve Selected
                        </Button>
                        <Button
                            onClick={handleSubmitReject}
                            sx={{ marginTop: "3%", marginLeft: "45%" }}
                            variant="contained"
                            color="error"
                        >
                            Reject Selected
                        </Button>
                    </div>
                </div>}
        </div>
    );
}

const mapStateToProps = (state) => {
    return {
        user: state.user,
    };
};

export default connect(mapStateToProps)(Wisetimesheet);