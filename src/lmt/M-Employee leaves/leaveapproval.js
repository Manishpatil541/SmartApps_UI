import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import Leavereports from "./leavereports";
import Leavebalance from "./leavebalance";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import {
  Container,
  TableContainer,
  TableHead,
  FormControl,
} from "@mui/material";
import { InputLabel } from "@mui/material";
import Approvalhistory from "./approvalhistory";
import Stack from '@mui/material/Stack';
import Approvalleave from './approvalleave'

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

export default function Leaveapproval() {
  const [value, setValue] = React.useState(0);
  const [Fromdate, setFromdate] = useState(null);
  const [Todate, setTodate] = useState(null);
  const [age, setAge] = React.useState('');
  const [projectName, setProjectName] = React.useState("");

  const handleChange1 = (event) => {
    setAge(event.target.value);
  };

  const label = { inputProps: { "aria-label": "Checkbox demo" } };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChange3 = (newValue) => {
    setFromdate(newValue);
  };

  const handleChange4 = (newValue) => {
    setTodate(newValue);
  };

  // const Item = styled(Paper)(({ theme }) => ({
  //   backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  //   ...theme.typography.body2,
  //   padding: theme.spacing(1),
  //   textAlign: "center",
  //   color: theme.palette.text.secondary,
  // }));

  return (
    <Box  
      sx={{
        width: "100%",
        // marginLeft:"220px",
        top:"40px",
        position: "relative",
    
      }}
    >
      <Box sx={{ borderBottom: 1, borderColor: "divider" }} className="tab">
       
        <Tabs
    
          sx={{ position:"relative",left:"450px" }}
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
         
        
        >
          <Tab label="Employee Leaves Approvals" {...a11yProps(0)}   className="jv"/>
          <Tab label="Employee Leave Reports" {...a11yProps(1)}  className="jv"/>
          <Tab label="Employee Leaves Balance" {...a11yProps(2)}  className="jv" />
        </Tabs>
         
      </Box>
      <TabPanel value={value} index={0}>
        <Approvalleave/>
        
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Leavereports />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <Leavebalance />
      </TabPanel>
      
    </Box>
  );
}

{
  /* <Card  style={{ maxWidth: 500, padding: "10px 5px", margin: "60px auto",
boxShadow:"5px 10px 18px #888888" }}>
<Box
      component="form"
      sx={{
        "& > :not(style)": {
          m: 0,
          width: "96%",
          marginLeft: "1ch",
          marginTop: "1ch",
        },
      }}
    > */
}
//   <Chip
//   label="Employee Leave Approvals"
//   variant="outlined"
//   style={{
//     marginLeft: "15%",
//     width: "340px",
//     marginBottom: "10px",
//     fontSize: "20px",
//     fontWeight: "600",
//     // backgroundColor:"#056449"
//   }}
// />
{
  /* <Typography
        style={{
          padding: 10,
          backgroundColor: "#f57f17",
           textalign: "center",
          color: "white",
        }}
        gutterbottom
        variant="h5"
      >
        Employee Leave Approvals
      </Typography> */
}
//   <div>
// <Typography>Search Employee</Typography>
// <TextField
//   sx={{ fullWidth: true }}
//   variant="outlined"
//   size="small"
//   name="Search Employee"
//   label="First Name"
//   // value={SelectType}
//   // onChange={(e) => setSelectType(e.target.value)}
//   required
// />

//  <Button  variant="outlined" sx={{marginLeft:"50px"}}>Search</Button>
//   </div>

//     <h6 style={{ textalign:"center"}}>or</h6>
//    <TextField
//     sx={{ fullWidth: true }}
//     variant="outlined"
//     size="small"
//     name="Search Employee"
//     label="Employee id"
//     // value={SelectType}
//     // onChange={(e) => setSelectType(e.target.value)}
//     required
//   />

{
  /* <Button variant="outlined">search</Button>  */
}

// <Typography>From Date</Typography>
// <LocalizationProvider dateAdapter={AdapterDateFns}>
//   <DesktopDatePicker
//     sx={{ fullWidth: true }}
//     variant="outlined"
//     size="small"
//     name="Form Date"
//     label="Form Date"
//     type="date"
//     value={Fromdate}
//     //  onChange={(e) => setFormdate(e.target.value)}
//     onChange={handleChange1}
//     renderInput={(params) => <TextField size="small" {...params} />}
//     required
//   />
// </LocalizationProvider>

// <Typography>To Date</Typography>
// <LocalizationProvider dateAdapter={AdapterDateFns}>
//   <DesktopDatePicker
//     sx={{ fullWidth: true }}
//     variant="outlined"
//     size="small"
//     label="To Date"
//     value={Todate}
//     // onChange={(e) => setTodate(e.target.value)}
//     onChange={handleChange2}
//     renderInput={(params) => <TextField size="small" {...params} />}
//     required
//   />
// </LocalizationProvider>

// <Typography>Select Leave Status</Typography>
// <Select
//   sx={{ fullWidth: true }}
//   variant="outlined"
//   size="small"
//   name="Select Leave Status"
//   label="Select Leave Status"
//   // value={SelectType}
//   // onChange={(e) => setSelectType(e.target.value)}
//   required
// >
// </Select>

//   <Typography>Select Employee</Typography>
//   <Select
//     sx={{ fullWidth: true }}
//     variant="outlined"
//     size="small"
//     name="Select Employee"
//     label="Select Employee"
//     // value={SelectType}
//     // onChange={(e) => setSelectType(e.target.value)}
//     required
//   >
//   </Select>
// </Box>
// </Card>
