import React, { useCallback, useEffect } from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import {
  Card,
  Select,
  TextareaAutosize,
  TextField,
  Typography,
} from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useState } from "react";
import Button from "@mui/material/Button";
import HRService from "./hrservice";
import moment from "moment";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { connect } from "react-redux";
import Dynamic from "./dynamic";

const leaveService = new HRService();
function Addholiday({ user }) {
  const [Fromdate, setFormdate] = useState(null);
  const [holiday, setHoliday] = useState("");
  const [location, setLocation] = useState("");
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [profileDetail, setProfileDetail] = useState({});


  const getProfile = useCallback(() => {
    if (user) {
      leaveService
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  console.log('profileDetail',profileDetail)
  let userRole = profileDetail.role

  useEffect(() => {
    getProfile();
}, [getProfile]);


  const getList = () => {
    leaveService
      .getHolidayDetails("api/holiday/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }
  React.useEffect(() => {
    getList();
  }, []);

 
  let newDate = moment(Fromdate).format("YYYY-MM-DD");

  const [options, setOptions] = useState({
    location: { choices: [] },
  });

  const onSubmitHandle = () => {
    const data = {
      date: newDate,
      holiday: holiday,
      location: location,
      // comment: comment,
    };
    leaveService
      .postHolidayDetails(data)
      .then((_) => {
        setFormdate("");
        setHoliday("");
        setLocation("");
        getList();
      })
      .catch((err) => {
        console.error(err);
      });
    // navigate("/lmt/createleaves");
  };

  const handleChange = (newValue) => {
    setFormdate(newValue);
  };

  const getOptions = () => {
    leaveService
      .getHolidayOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getOptions();
  }, []);

  const deleteRow = (id) => {
    leaveService.deleteHolidays(id);
    getList();
  };
  return (
    <div>

      {
        userRole === "CEO" || userRole === "HR" || userRole === "Admin" ?
          
      
      <Card
        sx={{
          boxShadow: "5px 10px 18px #888888",
          width: "40%",
          position: "relative",
          left: "520px",
          top: '50px'
        }}
      >
        <Box
          component="form" //#f3e5f5
          sx={{
            "& > :not(style)": {
              m: 0,
              width: "96%",
              marginLeft: "1ch",
              marginTop: "1ch",
            },
          }}
        >
          <Chip
            label="Add holidays"
            variant="outlined"
            style={{
              marginLeft: "25%",
              width: "340px",
              //   marginTop:"60px",
              fontSize: "20px",
              fontWeight: "600",
            }}
          />

          <Typography>From Date</Typography>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DesktopDatePicker
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              label="Form Date"
              value={Fromdate}
              //  onChange={(e) => setFormdate(e.target.value)}
              onChange={handleChange}
              renderInput={(params) => <TextField size="small" {...params} />}
              required
            />
          </LocalizationProvider>

          {/* <Typography>Select Type</Typography> */}
          <TextField
            label="holiday"
            value={holiday}
            onChange={(e) => setHoliday(e.target.value)}
          />
          <Typography>Location</Typography>
          <Select
            sx={{ fullWidth: true }}
            variant="outlined"
            size="small"
            name="Select Type"
            label="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          >
            {options.location.choices.map((name) => (
              <MenuItem key={name.value} value={name.value}>
                {name.display_name}
              </MenuItem>
            ))}
          </Select>



          <Button
            variant="outlined"
            onClick={onSubmitHandle}
            style={{
              backgroundColor: "#20ad96",
              color: "white",
              position: "relative",
              left: "300px",
              width: "160px",
            }}
          >
            Add Holiday
          </Button>
        </Box>
      </Card>:''}
      <Box
        sx={{
          width: "100%",
          maxWidth: 1000,
          position: "relative",
          left: "435px",
          top: "100px",
          boxShadow: "5px 10px 18px #888888",
        }}
      >
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 550 }} aria-label="simple table">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#eceff1" }}>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  S.NO
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Holiday Name
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Date
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Location
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Select
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Leavedetails.map((Leavedetail) => {
                return (
                  <TableRow>
                    <TableCell align="center">{Leavedetail.id}</TableCell>
                    <TableCell align="center">{Leavedetail.holiday}</TableCell>
                    <TableCell align="center">{Leavedetail.date}</TableCell>
                    <TableCell align="center">{Leavedetail.location}</TableCell>
                    <TableCell align="center">
                      <Button
                        variant="outlined"
                        color="error"
                        onClick={() => deleteRow(Leavedetail.id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </div>
  );
}
const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};


export default connect(mapStateToProps)(Addholiday);



