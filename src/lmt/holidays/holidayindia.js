import React, { useState, useEffect, useCallback } from "react";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import LeaveService from "./holidayservice";
import Grid from "@mui/material/Grid";
import style from "./holiday.module.css";
import HRService from "../../mt/Consolidated Timesheet/consolidatedservice";
import { Button } from "@mui/material";
import { connect } from "react-redux";

const leaveService = new LeaveService();
function Holiday({ user }) {
  const [value, setValue] = useState("1");
  const [Leavedetails, setLeaveDetails] = useState([]);
  const [profileDetail, setProfileDetail] = useState({});

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  function getList() {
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

  const location = Leavedetails.filter((d) => d.location === "India");
  const result = location.filter((data) => {
    let dates = data.date.substr(0, 4);
    if (dates == currentyear) {
      return {
        ...data,
      };
    }
  });

  const result1 = location.filter((data) => {
    let dates = data.date.substr(0, 4);
    if (dates == previousyear) {
      return {
        ...data,
      };
    }
  });
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  return (
    <>
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <TabContext value={value}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <TabList
              onChange={handleChange}
              aria-label="lab API tabs example"
              centered
            >
              <Tab label={currentyear} value="1" />
              <Tab label={previousyear} value="2" />
            </TabList>
          </Box>

          <Grid
            item
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            {/* className={style.table} */}
            <Box
              sx={{ mt: 1, width: "40%", boxShadow: "5px 10px 18px #888888" }}
            >
              <TabPanel value="1">
                <TableContainer>
                  <Table sx={{ minWidth: 550 }} aria-label="simple table">
                    <TableHead>
                      <TableRow sx={{ backgroundColor: "#eceff1" }}>
                        <TableCell
                          align="center"
                          sx={{ fontWeight: "600", fontSize: "15px" }}
                        >
                          S.NO
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ fontWeight: "600", fontSize: "15px" }}
                        >
                          Holiday
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ fontWeight: "600", fontSize: "15px" }}
                        >
                          Date
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ fontWeight: "600", fontSize: "15px" }}
                        >
                          Month
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ fontWeight: "600", fontSize: "15px" }}
                        >
                          Day
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {result.map((Leavedetail, index) => {
                        const date = Leavedetail.date.substr(8, 9);
                        const month = Leavedetail.date.substr(5, 2);
                        const monthName = new Date(month);
                        const name = monthNames[monthName.getMonth()];
                        const day = Leavedetail.date.substr(0, 4);
                        const d = new Date(Leavedetail.date);
                        const dayName = days[d.getDay()];

                        return (
                          <TableRow>
                            <TableCell align="center">{index + 1}</TableCell>
                            <TableCell align="center">
                              {Leavedetail.holiday}
                            </TableCell>
                            <TableCell align="center">{date}</TableCell>
                            <TableCell align="center">{name}</TableCell>
                            <TableCell align="center">{dayName}</TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>
              </TabPanel>
            </Box>
          </Grid>

          <Box sx={{ mt: 1, width: "40%", boxShadow: "5px 10px 18px #888888" }}>
            <TabPanel value="2">
              <TableContainer component={Paper}>
                <Table sx={{ minWidth: 550 }} aria-label="simple table">
                  <TableHead>
                    <TableRow sx={{ backgroundColor: "#eceff1" }}>
                      <TableCell
                        align="center"
                        sx={{ fontWeight: "600", fontSize: "15px" }}
                      >
                        S.NO
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{ fontWeight: "600", fontSize: "15px" }}
                      >
                        Holiday
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{ fontWeight: "600", fontSize: "15px" }}
                      >
                        Date
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{ fontWeight: "600", fontSize: "15px" }}
                      >
                        Month
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{ fontWeight: "600", fontSize: "15px" }}
                      >
                        Day
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {result1.map((Leavedetail, index) => {
                      var date = Leavedetail.date.substr(8, 9);
                      var month = Leavedetail.date.substr(5, 2);
                      var day = Leavedetail.date.substr(0, 4);
                      var days = [
                        "Sunday",
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday",
                      ];
                      var d = new Date(Leavedetail.date);
                      var dayName = days[d.getDay()];

                      return (
                        <TableRow>
                          <TableCell align="center">{index + 1}</TableCell>
                          <TableCell align="center">
                            {Leavedetail.holiday}
                          </TableCell>
                          <TableCell align="center">{date}</TableCell>
                          <TableCell align="center">{month}</TableCell>
                          <TableCell align="center">{dayName}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </TabPanel>
          </Box>
        </TabContext>
        {/* </Box> */}
      </Grid>
    </>
  );
}
const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};
export default connect(mapStateToProps)(Holiday);
