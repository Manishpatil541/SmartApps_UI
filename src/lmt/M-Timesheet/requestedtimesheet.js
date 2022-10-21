import * as React from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import { styled } from "@mui/material/styles";
import ColorBox from "../Timesheet/ColorBox";
import Requestedhistory from "./requestedhistory";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Checkbox from "@mui/material/Checkbox";
import TextField from "@mui/material/TextField";
import LeaveService from "./ManagerServicePage";
import Button from '@mui/material/Button';

const leaveService = new LeaveService();



export default function Requestedtimesheet() {
  const [id, setId] = React.useState([]);
  const [timeSheetData, setTimeSheetData] = React.useState([]);
  const [status, setStatus] = React.useState("Requested");
  const [isTrue, setIsTrue] = React.useState(false);

  const handleChangeData = (event) => {
    setIsTrue(event.target.isTrue);
  };

 
  let filteredData = timeSheetData.filter(
    (data) => data.approval_status === "Requested"
  );
  console.log(filteredData );

  const handleChange = (event) => {
    setStatus(event.target.value);
  };

  const getTimesheet = () => {
    leaveService.getTimesheet().then((data) => setTimeSheetData(data));
  };

  const handleAddData = (data) => {
     id.push(data)
  }

  React.useEffect(() => {
    getTimesheet();
  }, []);

  const label = { inputProps: { "aria-label": "Checkbox demo" } };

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
    return  "";
  };

  const handleRowClicked = (row) => {
    const timeSheetData = timeSheetData.map((item) => {
      if (row.id !== item.id) {
        return item;
      }

      return {
        ...item,
      };
    });

    // setData(updatedData);
  };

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
          
        </Select>
      </FormControl>
      <div style={{ marginTop: "40px" }}>
        <ColorBox />
      </div>
      {/* <Requestedhistory/> */}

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
            {filteredData.map((data, index) => (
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
                    <TextField
                      size="small"
                      value={data.id}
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
                    sx={{ border: "2px solid green ", height: 90, width: 50 }}
                  >
                    <TextField
                      size="small"
                      value={
                        getDataOrNull(
                          data.timesheet_data,
                          "entry_date",
                          "Mon",
                          "entry_date"
                        ).split('-' )[2] || ""
                      }
                      sx={{
                        width: "40px",
                        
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
                        width: "40px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </Box>
                </TableCell>

                <TableCell align="center">
                  <Box
                    // component="span"
                    sx={{ border: "2px solid green ", height: 90, width: 60 }}
                  >
                    <TextField
                      size="small"
                      value={
                        getDataOrNull(
                          data.timesheet_data,
                          "entry_date",
                          "Tue",
                          "entry_date"
                          ).split('-' )[2]  || ""
                      }
                      sx={{
                        width: "40px",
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
                        width: "40px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell align="center">
                  <Box
                    sx={{ border: "2px solid green ", height: 90, width: 50 }}
                  >
                    <TextField
                      size="small"
                      value={
                        getDataOrNull(
                          data.timesheet_data,
                          "entry_date",
                          "Wed",
                          "entry_date"
                        ).split('-' )[2]  || " " 
                      }
                      sx={{
                        width: "40px",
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
                        width: "40px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell align="center">
                  <Box
                    sx={{ border: "2px solid green ", height: 90, width: 50 }}
                  >
                    <TextField
                      size="small"
                      value={
                        getDataOrNull(
                          data.timesheet_data,
                          "entry_date",
                          "Thu",
                          "entry_date"
                        ).split('-' )[2]  || " " 
                      }
                      sx={{
                        width: "40px",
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
                        width: "40px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell align="center">
                  <Box
                    sx={{ border: "2px solid green ", height: 90, width: 50 }}
                  >
                    <TextField
                      size="small"
                      value={
                        getDataOrNull(
                          data.timesheet_data,
                          "entry_date",
                          "Fri",
                          "entry_date"
                        ).split('-' )[2]  || " " 
                      }
                      sx={{
                        width: "40px",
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
                        width: "40px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell align="center">
                  <Box
                    sx={{ border: "2px solid green ", height: 90, width: 50 }}
                  >
                    <TextField
                      size="small"
                      value={
                        getDataOrNull(
                          data.timesheet_data,
                          "entry_date",
                          "Sat",
                          "entry_date"
                        ).split('-' )[2]  || " " 
                      }
                      sx={{
                        width: "40px",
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
                        width: "40px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell align="center">
                  <Box
                    sx={{ border: "2px solid green ", height: 90, width: 50 }}
                  >
                    <TextField
                      size="small"
                      value={
                        getDataOrNull(
                          data.timesheet_data,
                          "entry_date",
                          "Sun",
                          "entry_date"
                        ).split('-')[2] || ""
                      }
                      sx={{
                        width: "40px",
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
                        )  || " " 
                      }
                      sx={{
                        width: "40px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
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
                      size="small"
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
    </Box>
    <div style={{ justifyContent:"center" }}>
    <Button sx={{  marginTop:"3%", marginLeft:"45%" }} variant="contained" color="success">
      Approve Selected
      </Button>
      <Button sx={{  marginTop:"3%", marginLeft:"45%" }} variant="contained" color="error">
      Reject Selected
      </Button>
    </div>
    </div>
    
  );
}
