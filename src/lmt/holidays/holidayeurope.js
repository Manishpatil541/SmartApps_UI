import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import LeaveService from "./holidayservice";
import Grid from '@mui/material/Grid';
import style from './holiday.module.css'
import { Button } from '@mui/material';
import { connect } from "react-redux";
import { useCallback } from 'react';

const leaveService = new LeaveService();
function Europe({user}) {
  const [value, setValue] = useState('1');
  const [Leavedetails, setLeaveDetails] = useState([]);
  const [profileDetail, setProfileDetail] = useState({});

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  function getList(){
    leaveService
    .getHolidayDetails("api/holiday/")
    .then((res) => setLeaveDetails(res))
    .catch((err) => console.error(err));
  }
  useEffect(() => {
    getList();
  }, []);

  let d = new Date();
  let currentyear = d.getFullYear();
  let previousyear = currentyear - 1;
  
  const location  = Leavedetails.filter((d)=>d.location==="Europe")
  const result = location.filter((data) => {
    let dates = data.date.substr(0, 4);
    if (dates == currentyear) {
      return {
        ...data,
      }
    }

  })
  const result1 = location.filter((data) => {
    let dates = data.date.substr(0, 4);
    if (dates == previousyear) {
      return {
        ...data,
      }
    }

  })

  const deleteRow = (id) => {
    leaveService.deleteHolidayss(id)
      .then((_) => {
        getList();
      })
  };

  const getProfile = useCallback(() => {
    if (user) {
      leaveService
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  let userRole = profileDetail.role

  useEffect(() => {
    getProfile();
  }, [getProfile]);
  return (
    <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
    {/* <Box sx={{maxWidth: 600,boxShadow: "5px 10px 18px #888888",}}> */}
      <TabContext value={value}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <TabList onChange={handleChange} aria-label="lab API tabs example" centered>
            <Tab label={currentyear} value="1" />
            <Tab label={previousyear} value="2" />
          </TabList>
        </Box>
  
        <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        {/* <Box sx={{ mt:1, width: "40%", boxShadow: "5px 10px 18px #888888"}}> */}
        <Paper elevation={5} sx={{width:'40%',mt:1}}>
        <TabPanel value="1">
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 550 }} aria-label="simple table">
              <TableHead>
                <TableRow sx={{ backgroundColor: "#eceff1" }}>
                  <TableCell align="center" className={style.table}>
                    S.NO
                  </TableCell>
                  <TableCell align="center" className={style.table}>
                    Holiday
                  </TableCell>
                  <TableCell align="center" className={style.table}>
                    Date
                  </TableCell>
                  <TableCell align="center" className={style.table}>
                    Month
                  </TableCell>
                  <TableCell align="center" className={style.table}>
                    Day
                  </TableCell>
                  {userRole === "CEO" || userRole === "HR Admin" || userRole === "Admin" ?
                  <TableCell align="center" className={style.table}>
                    Select
                  </TableCell>:''}
                </TableRow>
              </TableHead>
              <TableBody>
                {result.map((Leavedetail, index) => {
                  var date = Leavedetail.date.substr(8, 9);
                  var month = Leavedetail.date.substr(5, 2);
                  var day = Leavedetail.date.substr(0, 4);
                  var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
                  var d = new Date(Leavedetail.date);
                  var dayName = days[d.getDay()];

                  return (
                    <TableRow>
                      <TableCell align="center">{index + 1}</TableCell>
                      <TableCell align="center">{Leavedetail.holiday}</TableCell>
                      <TableCell align="center">{date}</TableCell>
                      <TableCell align="center">{month}</TableCell>
                      <TableCell align="center">{dayName}</TableCell>
                      {userRole === "CEO" || userRole === "HR Admin" || userRole === "Admin" ?
                      <TableCell align="center">
                          <Button variant="outlined"
                            color="error"
                            onClick={() => deleteRow(Leavedetail.id)}
                          >
                            Delete
                          </Button>
                        </TableCell>:''}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>
        {/* </Box> */}
        </Paper>
        </Grid>

        {/* <Box sx={{ mt:1, width: "40%", boxShadow: "5px 10px 18px #888888"}}> */}
        <Paper elevation={5} sx={{width:'40%',mt:1}}>
        <TabPanel value="2">
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 550 }} aria-label="simple table">
              <TableHead>
                <TableRow sx={{ backgroundColor: "#eceff1" }}>
                  <TableCell align="center" className={style.table}>
                    S.NO
                  </TableCell>
                  <TableCell align="center" className={style.table}>
                    Holiday
                  </TableCell>
                  <TableCell align="center" className={style.table}>
                    Date
                  </TableCell>
                  <TableCell align="center" className={style.table}>
                    Month
                  </TableCell>
                  <TableCell align="center" className={style.table}>
                    Day
                  </TableCell>
                  {userRole === "CEO" || userRole === "HR Admin" || userRole === "Admin" ?
                  <TableCell align="center" className={style.table}>
                    Select
                  </TableCell>:''}
                </TableRow>
              </TableHead>
              <TableBody>
                {result1.map((Leavedetail, index) => {
                  var date = Leavedetail.date.substr(8, 9);
                  var month = Leavedetail.date.substr(5, 2);
                  var day = Leavedetail.date.substr(0, 4);
                  var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday",];
                  var d = new Date(Leavedetail.date);
                  var dayName = days[d.getDay()];

                  return (
                    <TableRow>
                      <TableCell align="center">{index + 1}</TableCell>
                      <TableCell align="center">{Leavedetail.holiday}</TableCell>
                      <TableCell align="center">{date}</TableCell>
                      <TableCell align="center">{month}</TableCell>
                      <TableCell align="center">{dayName}</TableCell>
                      {userRole === "CEO" || userRole === "HR Admin" || userRole === "Admin" ?
                      <TableCell align="center">
                          <Button variant="outlined"
                            color="error"
                            onClick={() => deleteRow(Leavedetail.id)}
                          >
                            Delete
                          </Button>
                        </TableCell>:''}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>
        </Paper>
      </TabContext>
    </Grid>
  );
}
const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};
export default connect(mapStateToProps)(Europe);
