import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import dayjs from "dayjs";
import {
  Container,
  Typography,
  TableContainer,
  TableHead,
  Button,
  FormControl,
} from "@mui/material";
import { InputLabel, MenuItem, Select, TextField } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import TableCell from "@mui/material/TableCell";
import Table from "@mui/material/Table";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import TableRow from "@mui/material/TableRow";
import LeaveService from "./ManagerServicePage";
import TableBody from "@mui/material/TableBody";
import Fuse from "fuse.js";
// import SearchBar from "material-ui-search-bar";

const leaveService = new LeaveService();

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

export default function Timesheetreports() {
  const [age, setAge] = React.useState("");
  const [timeSheetData, setTimeSheetData] = React.useState([]);
  const [startDate, setStartDate] = React.useState(null);
  const [toDate, setToDate] = React.useState(null);
  const [filteredTimeSheetData, setfilteredData] = React.useState([]);
  const [filterValue, setFilterValue] = React.useState("");
  const [query, setQuery] = React.useState("");
  const [searched, setSearched] = React.useState("");
  const [rows, setRows] = React.useState(timeSheetData);
  const [ nestedData, setNestedData] = React.useState([]);

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  const getTimesheet = () => {
    leaveService.getTimesheet().then((data) => setTimeSheetData(data));
  };

  const handleFilter = (e) => {
    
    if (e.target.value == "") {
      setFilterValue(e.target.value);
    } else {
      const result =
        timeSheetData.length > 0
          ? timeSheetData.filter((item) =>
              item.project_id.includes(e.target.value)
            )
          : "";
      setTimeSheetData(result);
    }
  };

  const fuse = new Fuse(filteredTimeSheetData, {
    keys: ["project_id"],
  });

  const results = fuse.search(query);
  const searchResults = query
    ? results.map((character) => character.item)
    : filteredTimeSheetData;

  function hadleOnSearch({ currentTarget }) {
    setQuery(currentTarget.value);
  }

  const handleFilterDate = () => {
    let _filteredData = timeSheetData;
    if (startDate) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.week_startd_date).isAfter(dayjs(startDate))
      );
    }
    if (toDate) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.week_startd_date).isBefore(dayjs(toDate) + 1)
      );
    }
    setfilteredData(_filteredData);
  };

  React.useEffect(() => {
    handleFilterDate();
  }, [timeSheetData, startDate, toDate]);
   
  console.log(nestedData, "kk");
  const resume = timeSheetData.map(dataIn => {
         dataIn.timesheet_data.map( dt => {
          
         }
    )
  });

  const [options, setOptions] = React.useState({
    supervisor: { choices: [] },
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
    getTimesheet();
  }, []);

  const label = { inputProps: { "aria-label": "Checkbox demo" } };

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

  const requestSearch = (searchedVal) => {
    const filteredRows = timeSheetData.filter((row) => {
      return row.name.toLowerCase().includes(searchedVal.toLowerCase());
    });
    setRows(filteredRows);
  };

  const cancelSearch = () => {
    setSearched("");
    requestSearch(searched);
  };

  return (
    <div>
      <Box sx={{ flexGrow: 1, top: "50px", position: "relative" }}>
        <Grid container spacing={2} className="text1">
          <Grid item xs={12} sm={8} lg={2.2} xl={1.8}>
            {/* <Typography>From Date</Typography> */}
            <FormControl fullWidth size="small">
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Filter Start Date "
                  value={startDate}
                  onChange={(newValue) => {
                    setStartDate(newValue);
                  }}
                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                />
              </LocalizationProvider>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={8} lg={2.2} xl={1.8}>
            {/* <InputLabel sx={{ color: "#000000" }}  id="demo-simple-select-label"> DOJ</InputLabel> */}
            <FormControl fullWidth size="small">
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Filetr To Date "
                  value={toDate}
                  onChange={(newValue) => {
                    setToDate(newValue);
                  }}
                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                />
              </LocalizationProvider>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={8} lg={2.2} xl={1.8}>
            <TextField
              id="outlined-basic"
              label="Search Project..."
              variant="outlined"
              size="small"
              onChange = {(e) => handleFilter(e)}
            >
            </TextField>
           
          </Grid>

          <Grid item xs={12} sm={8} lg={2.2} xl={1.8}>
            {/* <InputLabel sx={{ color: "#000000" }}       id="demo-simple-select-label"> Period On Probation</InputLabel> */}
            <FormControl size="small">
              <InputLabel
                sx={{ color: "#000000" }}
                id="demo-simple-select-label"
              >
                Select project code
              </InputLabel>
              <Select
                labelId="demo-simple-select-label"
                sx={{ width: "180px", height: "35px" }}
                id="demo-simple-select"
                value={age}
                label="Employee"
                onChange={handleChange}
              >
                <MenuItem value={10}>1002</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={8} lg={2.2} xl={1.8}>
            {/* <InputLabel sx={{ color: "#000000" }} id="demo-simple-select-label"> Location</InputLabel> */}
            <FormControl size="small">
              <InputLabel
                sx={{ color: "#000000" }}
                id="demo-simple-select-label"
              >
                Select part no
              </InputLabel>
              <Select
                labelId="demo-simple-select-label"
                sx={{ width: "180px", height: "35px" }}
                id="demo-simple-select"
                value={age}
                label="Employee"
                onChange={handleChange}
              >
                <MenuItem value={10}>12</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={8} lg={2.2} xl={3}>
            {/* <InputLabel sx={{ color: "#000000" }}   id="demo-simple-select-label">Confirm Due Date</InputLabel> */}
            <FormControl size="small">
              <InputLabel
                sx={{ color: "#000000" }}
                id="demo-simple-select-label"
              >
                Select employee
              </InputLabel>
              <Select
                labelId="demo-simple-select-label"
                sx={{ width: "180px", height: "35px" }}
                id="demo-simple-select"
                value={age}
                label="Employee"
                onChange={handleChange}
                MenuProps={MenuProps}
              >
                {options.supervisor.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={8} lg={1.3} xl={1} className="button">
            <Button
              variant="outlined"
              style={{
                backgroundColor: "#20ad96",
                color: "white",
              }}
            >
              Search
            </Button>
          </Grid>
          <Grid item xs={12} sm={8} lg={3} xl={3}>
            <Button
              variant="outlined"
              style={{
                backgroundColor: "#20ad96",
                color: "white",
              }}
            >
              Generate Excel report
            </Button>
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
                  Activity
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
                  Description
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
            

              {/* {searchResults.map((data, index) => (
                <TableRow key={index}>
                  <TableCell align="left"> {data.week_startd_date}</TableCell>
                  <TableCell align="left">{data.project_id}</TableCell>
                  <TableCell align="left">{data.project_id}</TableCell>
                  <TableCell align="left">{data.project_id}</TableCell>
                  <TableCell align="left">{data.project_part_id}</TableCell>
                  <TableCell align="left">{data.employee_name}</TableCell>
                  <TableCell align="left">{data.activity}</TableCell>
                  <TableCell>
                    <Table>
                      <TableBody>
                        {data.timesheet_data.map((c, i) => (
                          <TableRow key={i}>
                            <TableCell align="left">{c.entry_date}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableCell>
                  <TableCell>
                    <Table>
                      <TableBody>
                        {data.timesheet_data.map((c, i) => (
                          <TableRow key={i}>
                            <TableCell align="left">
                              {c.entry_description}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableCell>
                  <TableCell>
                    <Table>
                      <TableBody>
                        {data.timesheet_data.map((c, i) => (
                          <TableRow key={i}>
                            <TableCell align="left"> {c.entry_hour}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableCell>
                </TableRow>
              ))} */}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </div>
  );
}
