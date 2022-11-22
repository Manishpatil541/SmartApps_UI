import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import LeaveService from "./holidayservice";
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Button from '@mui/material/Button';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const leaveService = new LeaveService();

export default function Holiday() {


  const [value, setValue] = React.useState(0);
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [holidaydate, setHolidayDate] = React.useState("");
  const [age, setAge] = React.useState('');
  const [filteredData, setFilteredData] = React.useState([]);

  // const handleChange1 = (event) => {
  //   setAge(event.target.value);
  // };
  // const [count,setCount]=React.useState(0);
  
// let holidayData = Leavedetails.filter((dt) => (dt.date).slice(0,4) == value )
console.log('Leavedetails',Leavedetails)

  React.useEffect(() => {
    leaveService
      .getHolidayDetails("api/holiday/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  let d = new Date();
  let currentyear = d.getFullYear();
  let previousyear = currentyear - 1;
  let comingyear = currentyear + 1;
  console.log('currentyear',currentyear)

  const result = Leavedetails.filter((data)=>{
    let dates = data.date.substr(0,4);
       if(dates==currentyear)
      {
        return {
          ...data,
       }
      }
      
  })
  const result1 = Leavedetails.filter((data)=>{
    let dates = data.date.substr(0,4);
       if(dates==previousyear)
      {
        return {
          ...data,
       }
      }
      
  })
  console.log('result',result)
 
  return (
    <Box
      sx={{
        width: "90%",
        maxWidth: 600,
        position: "relative",
        left: "390px",
        boxShadow: "5px 10px 18px #888888",
      }}
    >
      {/* <FormControl sx={{width:"140px",marginLeft:"230px",top:"10px"}} size="small" fullWidth>
        <InputLabel id="demo-simple-select-label">Select Year</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={age}
          label="Select Year"
          onChange={(e)=>setAge(e.target.value)}
        >
          <MenuItem value={ previousyear}> {previousyear}</MenuItem>
          <MenuItem value={currentyear}>{currentyear} </MenuItem>
          <MenuItem value={comingyear}>{comingyear} </MenuItem>
          
        </Select>
      </FormControl> */}
      

      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
          sx={{ position: "relative", left: "235px" }}
        >
          <Tab label={currentyear}  {...a11yProps(0)} />
          <Tab label={previousyear}  {...a11yProps(1)} />
        </Tabs>
      </Box>

      <TabPanel value={value} index={0}>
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
                  Holiday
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
                  Month
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Day
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {result.map((Leavedetail) => {
                // console.log(Leavedetail.id);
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
                      <TableCell align="center">{Leavedetail.id}</TableCell>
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
        {/* </Card> */}
      </TabPanel>

      <TabPanel value={value} index={1}>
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
                  Holiday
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
                  Month
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Day
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {result1.map((Leavedetail) => {
                // console.log(Leavedetail.id);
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
                      <TableCell align="center">{Leavedetail.id}</TableCell>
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
        {/* </Card> */}
      </TabPanel>

    </Box>
  );
}
