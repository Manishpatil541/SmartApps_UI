import React, { useState, useEffect, useContext } from "react";
import styles from "./ManagerTimsheet.module.css"
import Requestedtimesheet from "./requestedtimesheet";
import ColorBox from "../Timesheet/ColorBox";
import LeaveService from "./ManagerServicePage";
import { ToastContext } from "../../providers/ToastProvider";
import moment from "moment";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Button, TextField, Box, Checkbox, Typography } from "@mui/material";
import { Stack } from "@mui/system";
// import SearchBar from "material-ui-search-bar";


export default function Wisetimesheet() {

    const leaveService = new LeaveService();
    const [applyTimeSheet, setApplyTimeSheet] = useState([]);
    const [visible, setVisible] = useState(false);
    const [id, setId] = React.useState([]);
    const [selectedData, setData] = useState([])
    const [status, setStatus] = useState(" ");
    const [search, setSearch] = useState();
    const [searchName, setSearchName] = useState();
    const toast = useContext(ToastContext);
    // const [searched, setSearched] = useState<string>("");

    let filteredData = applyTimeSheet.filter(
        (data) => data.approval_status === "Requested"
    );

    const getTimesheet = () => {
        leaveService.getTimesheet().then((data) => setApplyTimeSheet(data));
    };
    useEffect(() => {
        getTimesheet();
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
        totalmondayConverted9 = "";

    let names;
    const getName = (data) => {
        let found = applyTimeSheet.find((d) => d.employee_id === data);

        if (found) {

            applyTimeSheet.map((hours) => {
                getHours = hours.timesheet_data.map(value => {
                    return value.entry_hour;
                })

                if (hours.week_startd_date === mondayConverted && hours.employee_id === data) {
                    totalMondayConverted = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                }

                if (hours.week_startd_date === mondayConverted3 && hours.employee_id === data) {
                    totalmondayConverted3 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                }
                if (hours.week_startd_date === mondayConverted1 && hours.employee_id === data) {
                    totalmondayConverted1 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                }
                if (hours.week_startd_date === mondayConverted2 && hours.employee_id === data) {
                    totalmondayConverted2 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                }
                if (hours.week_startd_date === mondayConverted4 && hours.employee_id === data) {
                    totalmondayConverted4 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                }
                if (hours.week_startd_date === mondayConverted5 && hours.employee_id === data) {
                    totalmondayConverted5 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                }
                if (hours.week_startd_date === mondayConverted6 && hours.employee_id === data) {
                    totalmondayConverted6 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                }
                if (hours.week_startd_date === mondayConverted7 && hours.employee_id === data) {
                    totalmondayConverted7 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                }
                if (hours.week_startd_date === mondayConverted8 && hours.employee_id === data) {
                    totalmondayConverted7 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                }
                if (hours.week_startd_date === mondayConverted9 && hours.employee_id === data) {
                    totalmondayConverted9 = getHours.reduce((previous_value, current_value, i) => previous_value + current_value, 0);
                }

                names = applyTimeSheet.map((names) => {
                    return names.employee_name
                })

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

    const handleAddData = (data) => {
        selectedData.push(data);
    };

    const handleChange = (event) => {
        setStatus(event.target.value);
    };

    const finalData = filteredData.filter((value) => value.employee_id === visible);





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

    // const requestSearch = (searchedVal: string) => {
    //     const filteredRows = originalRows.filter((row) => {
    //       return row.name.toLowerCase().includes(searchedVal.toLowerCase());
    //     });
    //     setRows(filteredRows);
    //   };
    
    //   const cancelSearch = () => {
    //     setSearched("");
    //     requestSearch(searched);
    //   };

    return (
        <div>
            {/* <SearchBar
                value={searched}
                onChange={(searchVal) => requestSearch(searchVal)}
                onCancelSearch={() => cancelSearch()}
            /> */}
            <TextField placeholder="Enter Employee ID" value={search} onChange={(e) => setSearch(e.target.value)} />

            <Typography>--OR--</Typography>

            <TextField placeholder="Enter Employee Name" value={searchName} onChange={(e) => setSearchName(e.target.value)} />

            {searchName &&
                <TableContainer
                    component={Paper}
                    style={{ marginTop: "80px", position: "relative", right: "60px" }}
                >
                    <Table>
                        <TableHead>
                            <TableRow style={{ backgroundColor: "#eceff1" }}>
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

                            {uniqueid.map(values => {
                                return (<>
                                    <TableRow>
                                        <TableCell align="center">
                                            <Button variant="outlined" onClick={() => setVisible(values)}>{values}</Button>
                                        </TableCell>
                                        <TableCell align="center"> {getName(values)}  </TableCell>
                                        {totalmondayConverted9 === "" ? <TableCell align="center">0</TableCell> : <TableCell align="center">{totalmondayConverted9}</TableCell>}
                                        {totalmondayConverted8 === "" ? <TableCell align="center">0</TableCell> : <TableCell align="center">{totalmondayConverted8}</TableCell>}
                                        {totalmondayConverted7 === "" ? <TableCell align="center">0</TableCell> : <TableCell align="center">{totalmondayConverted7}</TableCell>}
                                        {totalmondayConverted6 === "" ? <TableCell align="center">0</TableCell> : <TableCell align="center">{totalmondayConverted6}</TableCell>}
                                        {totalmondayConverted5 === "" ? <TableCell align="center">0</TableCell> : <TableCell align="center">{totalmondayConverted5}</TableCell>}
                                        {totalmondayConverted4 === "" ? <TableCell align="center">0</TableCell> : <TableCell align="center">{totalmondayConverted4}</TableCell>}
                                        {totalmondayConverted3 === "" ? <TableCell align="center">0</TableCell> : <TableCell align="center">{totalmondayConverted3}</TableCell>}
                                        {totalmondayConverted2 === "" ? <TableCell align="center">0</TableCell> : <TableCell align="center">{totalmondayConverted2}</TableCell>}
                                        {totalmondayConverted1 === "" ? <TableCell align="center">0</TableCell> : <TableCell align="center">{totalmondayConverted1}</TableCell>}
                                        {totalMondayConverted === "" ? <TableCell align="center">0</TableCell> : <TableCell align="center">{totalMondayConverted}</TableCell>}
                                    </TableRow>
                                </>)
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>}
            {visible && <>
                <div style={{ position: "relative", top: "60px", right: "60px" }}>
                    <ColorBox />
                    <TableContainer sx={{ marginTop: "10px" }} component={Paper}>
                        <Table sx={{ minWidth: 650 }} aria-label="simple table">
                            <TableHead sx={{ backgroundColor: "#e0e0e0", fontSize: "20px" }}>
                                <TableRow style={{ backgroundColor: "#4db6ac" }}>
                                    <TableCell className={styles.tableheadcell}>Select</TableCell>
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
                                            <Checkbox
                                                onClick={() => handleAddData(data)}
                                            />
                                        </TableCell>
                                        <TableCell align="left">
                                            <Box
                                                sx={{
                                                    width: 70,
                                                    maxWidth: "100%",
                                                }}
                                            >
                                                <TextField size="small" value={data.id} />
                                            </Box>
                                        </TableCell>
                                        <TableCell align="left"> {data.employee_name}</TableCell>
                                        <TableCell align="left">{data.week_startd_date}</TableCell>
                                        <TableCell align="left">{data.approval_status}</TableCell>
                                        <TableCell align="center">
                                            <Box className={styles.box}>
                                                <TextField
                                                    className={styles.tablecellvaluesh}
                                                    size="small"
                                                    value={
                                                        getDataOrNull(
                                                            data.timesheet_data,
                                                            "entry_date",
                                                            "Mon",
                                                            "entry_date"
                                                        ).split('-')[2] || ""
                                                    }
                                                />
                                                <TextField
                                                    className={styles.tablecellvalues}
                                                    size="small"
                                                    value={
                                                        getDataOrNull(
                                                            data.timesheet_data,
                                                            "entry_date",
                                                            "Mon",
                                                            "entry_hour"
                                                        ) || ""
                                                    }
                                                />
                                            </Box>
                                        </TableCell>
                                        <TableCell align="center" >
                                            <Box className={styles.box}>
                                                <TextField
                                                    size="small"
                                                    className={styles.tablecellvaluesh}
                                                    value={
                                                        getDataOrNull(
                                                            data.timesheet_data,
                                                            "entry_date",
                                                            "Tue",
                                                            "entry_date"
                                                        ).split('-')[2] || ""
                                                    }
                                                />
                                                <TextField
                                                    className={styles.tablecellvalues}
                                                    size="small"
                                                    value={
                                                        getDataOrNull(
                                                            data.timesheet_data,
                                                            "entry_date",
                                                            "Tue",
                                                            "entry_hour"
                                                        ) || ""
                                                    }
                                                />
                                            </Box>
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box className={styles.box}>
                                                <TextField
                                                    size="small"
                                                    className={styles.tablecellvaluesh}
                                                    value={
                                                        getDataOrNull(
                                                            data.timesheet_data,
                                                            "entry_date",
                                                            "Wed",
                                                            "entry_date"
                                                        ).split('-')[2] || " "
                                                    }
                                                />
                                                <TextField
                                                    size="small"
                                                    className={styles.tablecellvalues}
                                                    value={
                                                        getDataOrNull(
                                                            data.timesheet_data,
                                                            "entry_date",
                                                            "Wed",
                                                            "entry_hour"
                                                        ) || ""
                                                    }
                                                />
                                            </Box>
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box className={styles.box}>
                                                <TextField
                                                    size="small"
                                                    className={styles.tablecellvaluesh}
                                                    value={
                                                        getDataOrNull(
                                                            data.timesheet_data,
                                                            "entry_date",
                                                            "Thu",
                                                            "entry_date"
                                                        ).split('-')[2] || " "
                                                    }
                                                />
                                                <TextField
                                                    size="small"
                                                    className={styles.tablecellvalues}
                                                    value={
                                                        getDataOrNull(
                                                            data.timesheet_data,
                                                            "entry_date",
                                                            "Thu",
                                                            "entry_hour"
                                                        ) || ""
                                                    }
                                                />
                                            </Box>
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box className={styles.box}>
                                                <TextField
                                                    size="small"
                                                    className={styles.tablecellvaluesh}
                                                    value={
                                                        getDataOrNull(
                                                            data.timesheet_data,
                                                            "entry_date",
                                                            "Fri",
                                                            "entry_date"
                                                        ).split('-')[2] || " "
                                                    }
                                                />
                                                <TextField
                                                    size="small"
                                                    className={styles.tablecellvalues}
                                                    value={
                                                        getDataOrNull(
                                                            data.timesheet_data,
                                                            "entry_date",
                                                            "Fri",
                                                            "entry_hour"
                                                        ) || ""
                                                    }
                                                />
                                            </Box>
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box className={styles.box}>
                                                <TextField
                                                    className={styles.tablecellvaluesh}
                                                    size="small"
                                                    value={
                                                        getDataOrNull(
                                                            data.timesheet_data,
                                                            "entry_date",
                                                            "Sat",
                                                            "entry_date"
                                                        ).split('-')[2] || " "
                                                    }
                                                />
                                                <TextField
                                                    size="small"
                                                    className={styles.tablecellvalues}
                                                    value={
                                                        getDataOrNull(
                                                            data.timesheet_data,
                                                            "entry_date",
                                                            "Sat",
                                                            "entry_hour"
                                                        ) || ""
                                                    }
                                                />
                                            </Box>
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box className={styles.box}>
                                                <TextField
                                                    size="small"
                                                    className={styles.tablecellvaluesh}
                                                    value={
                                                        getDataOrNull(
                                                            data.timesheet_data,
                                                            "entry_date",
                                                            "Sun",
                                                            "entry_date"
                                                        ).split('-')[2] || ""
                                                    }
                                                />
                                                <TextField
                                                    size="small"
                                                    className={styles.tablecellvalues}
                                                    value={
                                                        getDataOrNull(
                                                            data.timesheet_data,
                                                            "entry_date",
                                                            "Sun",
                                                            "entry_hour"
                                                        ) || " "
                                                    }
                                                />
                                            </Box>
                                        </TableCell>
                                        <TableCell align="center">
                                            <TextField size="small" label="Comment" />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
                <div style={{ justifyContent: "center" }}>
                    <Button onClick={handleSubmit} sx={{ marginTop: "6%", marginLeft: "45%" }} variant="contained" color="success">
                        Approve Selected
      </Button>
                    <Button sx={{ marginTop: "3%", marginLeft: "45%" }} variant="contained" color="error">
                        Reject Selected
      </Button>
                </div>
            </>}
        </div>
    );
}
