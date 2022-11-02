import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { Container, Typography, TableContainer, TableHead, Button, FormControl } from "@mui/material";
import { InputLabel, MenuItem, Select, TextField } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import Divider from '@mui/material/Divider';
import Chip from "@mui/material/Chip";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns"
import Timesheethistory from './timesheethistory'
import TableCell from "@mui/material/TableCell";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import LeaveService from "./ManagerServicePage";
import TableBody from "@mui/material/TableBody";


const leaveService = new LeaveService();




const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));

export default function Timesheetreports() {

    const [age, setAge] = React.useState('');
    const [timeSheetData, setTimeSheetData] = React.useState([]);
    console.log(timeSheetData, "kk")
    let tuesdayColor;
    let filteredData = timeSheetData.filter(
        (data) => data.approval_status === "Requested"
    );

    const handleChange = (event) => {
        setAge(event.target.value);
    };

    const getTimesheet = () => {
        leaveService.getTimesheet().then((data) => setTimeSheetData(data));
    };

    //   const handleAddData = (data) => {
    //     selectedData.push(data);
    //   };

    React.useEffect(() => {
        getTimesheet();
    }, []);

    const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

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

    const getColor = (data = [], searchKey, searchValue, getKey) => {
        const getDay = (datestring) => {
            let d = new Date(datestring);
            let dayName = d.toString().split(" ")[0];
            return dayName;
        };
    }

    return (

        <div>

            <Box sx={{ flexGrow: 1, top: "50px", position: "relative" }}>
                <Grid container spacing={2} className="text1">
                    <Grid item xs={12} sm={8} lg={2.2} xl={1.8} >
                        {/* <Typography>From Date</Typography> */}
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DesktopDatePicker
                                sx={{ fullWidth: true }}
                                variant="outlined"
                                size="small"
                                label="Select Form Date"
                                // value={Fromdate}
                                //  onChange={(e) => setFormdate(e.target.value)}
                                onChange={handleChange}
                                renderInput={(params) => <TextField size="small" style={{ width: "180px" }}{...params} />}
                                required
                            />
                        </LocalizationProvider>


                    </Grid>
                    <Grid item xs={12} sm={8} lg={2.2} xl={1.8} >
                        {/* <InputLabel sx={{ color: "#000000" }}  id="demo-simple-select-label"> DOJ</InputLabel> */}
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DesktopDatePicker
                                sx={{ fullWidth: true }}
                                variant="outlined"
                                size="small"
                                label="Select To Date"
                                // value={Fromdate}
                                //  onChange={(e) => setFormdate(e.target.value)}
                                onChange={handleChange}
                                renderInput={(params) => <TextField size="small" style={{ width: "180px" }} {...params} />}
                                required
                            />
                        </LocalizationProvider>
                    </Grid>

                    <Grid item xs={12} sm={8} lg={2.2} xl={1.8} >
                        {/* <InputLabel sx={{ color: "#000000" }}  id="demo-simple-select-label"> Employee Grade</InputLabel> */}
                        <FormControl size="small">
                            <InputLabel sx={{ color: "#000000", }}
                                id="demo-simple-select-label">Select Project</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                sx={{ width: "180px", height: "35px" }}
                                id="demo-simple-select"
                                value={age}
                                label="Employee"
                                size="small"
                                onChange={handleChange}
                            >
                                <MenuItem value={10}>HR</MenuItem>
                                <MenuItem value={20}>User</MenuItem>
                                <MenuItem value={30}>Delivery Head</MenuItem>
                                <MenuItem value={30}>Admin HR</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={8} lg={2.2} xl={1.8} >
                        {/* <InputLabel sx={{ color: "#000000" }}       id="demo-simple-select-label"> Period On Probation</InputLabel> */}
                        <FormControl size="small">
                            <InputLabel sx={{ color: "#000000", }}
                                id="demo-simple-select-label">Select project code</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                sx={{ width: "180px", height: "35px" }}
                                id="demo-simple-select"
                                value={age}
                                label="Employee"
                                onChange={handleChange}
                            >
                                <MenuItem value={10}>HR</MenuItem>
                                <MenuItem value={20}>User</MenuItem>
                                <MenuItem value={30}>Delivery Head</MenuItem>
                                <MenuItem value={30}>Admin HR</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={8} lg={2.2} xl={1.8} >
                        {/* <InputLabel sx={{ color: "#000000" }} id="demo-simple-select-label"> Location</InputLabel> */}
                        <FormControl size="small">
                            <InputLabel sx={{ color: "#000000", }}
                                id="demo-simple-select-label">Select part no</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                sx={{ width: "180px", height: "35px" }}
                                id="demo-simple-select"
                                value={age}
                                label="Employee"
                                onChange={handleChange}
                            >
                                <MenuItem value={10}>HR</MenuItem>
                                <MenuItem value={20}>User</MenuItem>
                                <MenuItem value={30}>Delivery Head</MenuItem>
                                <MenuItem value={30}>Admin HR</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={8} lg={2.2} xl={3} >
                        {/* <InputLabel sx={{ color: "#000000" }}   id="demo-simple-select-label">Confirm Due Date</InputLabel> */}
                        <FormControl size="small">
                            <InputLabel sx={{ color: "#000000", }}
                                id="demo-simple-select-label">Select employee</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                sx={{ width: "180px", height: "35px" }}
                                id="demo-simple-select"
                                value={age}
                                label="Employee"
                                onChange={handleChange}
                            >
                                <MenuItem value={10}>HR</MenuItem>
                                <MenuItem value={20}>User</MenuItem>
                                <MenuItem value={30}>Delivery Head</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={8} lg={1.3} xl={1} className="button" >
                        <Button variant="outlined" style={{
                            backgroundColor: "#20ad96", color: "white"
                        }}>Search</Button>
                    </Grid>
                    <Grid item xs={12} sm={8} lg={3} xl={3} >
                        <Button variant="outlined" style={{
                            backgroundColor: "#20ad96", color: "white"
                        }}>Generate Excel report</Button>
                    </Grid>


                </Grid>


                {/* </Box> */}
                <TableContainer sx={{ marginTop: "10px" }} component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead sx={{ backgroundColor: "#e0e0e0", fontSize: "20px" }}>
                            <TableRow style={{ backgroundColor: "#4db6ac" }}>
                                <TableCell
                                    align="left"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                                >
                                 Date
                                </TableCell>
                                <TableCell
                                    align="left"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                                >
                                 Day
                                </TableCell>
                                <TableCell
                                    align="left"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                                >
                                 Project ID
                                </TableCell>
                                <TableCell
                                    align="left"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                                >
                                 Project Name
                                </TableCell>
                                <TableCell
                                    align="left"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                                >
                                    Part NO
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
                                    Entry Description
                                </TableCell>
                               
                                <TableCell
                                    align="left"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                                >
                                    Activities
                                </TableCell>
                                <TableCell
                                    align="left"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                                >
                                Entry Hours
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {timeSheetData.map((data, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                                >
                                    <TableCell align="left"> {data.week_startd_date}</TableCell>
                                    <TableCell align="left"> {data.employee_name}</TableCell>
                                    <TableCell align="left">{data.id}</TableCell>
                                    <TableCell align="left">{data.approval_status}</TableCell>
                                    <TableCell align="left">{data.project_part_id}</TableCell>
                                    <TableCell align="left">{data.employee_name}</TableCell>
                                    
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

        </div>

    );
}


