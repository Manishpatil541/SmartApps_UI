import React, { useState, useEffect } from "react";
import LeaveService from "../Timesheet/TimesheetService";
import moment from "moment";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
 
export default function Wisetimesheet() {
    const LeaveServices = new LeaveService();

    const [applyTimeSheet, setApplyTimeSheet] = useState([]);

    useEffect(() => {
        LeaveServices.getTimesheet()
            .then(res => setApplyTimeSheet(res))
            .catch(err => console.error(err));
    }, []);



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



    let name = [],
        total = [],
        startdate = [],
        getHours = [],
        total1 = [],
        total2 = [],
        total3 = [];



    startdate = applyTimeSheet.map(start_date => {
        return start_date.week_startd_date;
    });

    name = applyTimeSheet.map(name => {
        return name.employee_name;
    });
    const uniqueArray = [...new Set(name)]



    applyTimeSheet.map((hours, index) => {


        getHours = hours.timesheet_data.map(value => {
            return value.entry_hour
        });

        // console.log(index, getHours, hours.employee_name, hours.week_startd_date)

        if (hours.week_startd_date === mondayConverted) {
            total = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
            // console.log("total", total)
        }
        if (hours.week_startd_date === mondayConverted1) {
            total1 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
            // console.log("total1", total1)
        }
        if (hours.week_startd_date === mondayConverted3) {
            total2 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
            // console.log("total1", total2)
        }
    });


    const isvalid = startdate.some((date) => date === mondayConverted)
    const isvalid1 = startdate.some((date) => date === mondayConverted1)
    const isvalid2 = startdate.some((date) => date === mondayConverted3)
    const isvalid3 = startdate.some((date) => date === mondayConverted4)

    return (
        < >
            <TableContainer
                component={Paper}
                style={{ marginTop: "80px", position: "relative", right: "100px" }}
            >
                <Table>
                    <TableHead>
                        <TableRow style={{ backgroundColor: "#eceff1" }}>
                            <TableCell
                                align="center"
                                sx={{
                                    fontWeight: "600",
                                    color: "black",
                                    fontSize: "16px",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                <p> Employee ID</p>
                            </TableCell>
                            <TableCell
                                align="center"
                                sx={{
                                    fontWeight: "600",
                                    color: "black",
                                    fontSize: "16px",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                <p>Employee Name</p>
                            </TableCell>
                            <TableCell
                                align="center"
                                sx={{
                                    fontWeight: "600",
                                    color: "black",
                                    fontSize: "16px",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                <p>{mondayConverted9}</p>
                            </TableCell>
                            <TableCell
                                align="center"
                                sx={{
                                    fontWeight: "600",
                                    color: "black",
                                    fontSize: "16px",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                <p>{mondayConverted8}</p>
                            </TableCell>
                            <TableCell
                                align="center"
                                sx={{
                                    fontWeight: "600",
                                    color: "black",
                                    fontSize: "16px",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                <p>{mondayConverted7}</p>
                            </TableCell>
                            <TableCell
                                align="center"
                                sx={{
                                    fontWeight: "600",
                                    color: "black",
                                    fontSize: "16px",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                <p>{mondayConverted6}</p>
                            </TableCell>
                            <TableCell
                                align="center"
                                sx={{
                                    fontWeight: "600",
                                    color: "black",
                                    fontSize: "16px",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                <p>{mondayConverted5}</p>
                            </TableCell>
                            <TableCell
                                align="center"
                                sx={{
                                    fontWeight: "600",
                                    color: "black",
                                    fontSize: "16px",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                <p>{mondayConverted4}</p>
                            </TableCell>
                            <TableCell
                                align="center"
                                sx={{
                                    fontWeight: "600",
                                    color: "black",
                                    fontSize: "16px",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                <p>{mondayConverted3}</p>
                            </TableCell>
                            <TableCell
                                align="center"
                                sx={{
                                    fontWeight: "600",
                                    color: "black",
                                    fontSize: "16px",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                <p>{mondayConverted2}</p>
                            </TableCell>
                            <TableCell
                                align="center"
                                sx={{
                                    fontWeight: "600",
                                    color: "black",
                                    fontSize: "16px",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                <p>{mondayConverted1}</p>
                            </TableCell>
                            <TableCell
                                align="center"
                                sx={{
                                    fontWeight: "600",
                                    color: "black",
                                    fontSize: "16px",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                <p>{mondayConverted}</p>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>

                        {uniqueArray.map(name => {
                            return (<>
                                <TableRow>
                                    <TableCell></TableCell>
                                    <TableCell>{name}</TableCell>
                                    <TableCell>0</TableCell>
                                    <TableCell>0</TableCell>
                                    <TableCell>0</TableCell>
                                    <TableCell>0</TableCell>
                                    <TableCell>0</TableCell>
                                    <TableCell>0</TableCell>
                                    {isvalid2 && <TableCell>{total2} </TableCell>}
                                    <TableCell>0</TableCell>
                                    {isvalid1 && <TableCell>{total1} </TableCell>}
                                    {isvalid && <TableCell>{total} </TableCell>}

                                </TableRow>
                            </>)
                        })}

                    </TableBody>
                </Table>
            </TableContainer>
        </ >
    );
}
