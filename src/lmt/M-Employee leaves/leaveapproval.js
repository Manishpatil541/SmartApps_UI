import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import Leavereports from './leavereports'
import Leavebalance from './leavebalance'
import Button from "@mui/material/Button";
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Chip from "@mui/material/Chip";
import { Container, TableContainer, TableHead, FormControl } from "@mui/material";
import { InputLabel } from '@mui/material';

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
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function Leaveapproval() {
  const [value, setValue] = React.useState(0);
  const [Fromdate, setFormdate] = useState(null);
  const [Todate, setTodate] = useState(null);
  const [age, setAge] = React.useState('');

  const handleChange1 = (event) => {
      setAge(event.target.value);
  };

  const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // const handleChange1 = (newValue) => {
  //   setFormdate(newValue);
  // };

  // const handleChange2 = (newValue) => {
  //   setTodate(newValue);
  // };

  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));

  return (
    <Box sx={{ width: '80%',marginLeft:"280px",position:"relative",bottom:"850px" }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs sx={{marginLeft:"30%"}} value={value} onChange={handleChange}  aria-label="basic tabs example">
          <Tab label="Employee Leaves Approvals" {...a11yProps(0)} />
          <Tab label="Employee Leave Reports" {...a11yProps(1)} />
          <Tab label="Employee Leaves Balance" {...a11yProps(2)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
      <Chip
              label="Employee Leave Approvals"
              variant="outlined"
              style={{
                marginLeft: "40%",
                width: "340px",
                marginBottom: "10px",
                fontSize: "20px",
                fontWeight: "600",
                // backgroundColor:"#056449"
              }}
            />
            {/* <Divider /> */}

            <Box sx={{ padding: "20px", marginTop: "10px",  borderRadius: "15px",
            boxShadow:"1px 1px 2px 1px #888888",position:"relative",width:"1300px",marginLeft:"8%"}}>
                <Grid container spacing={2}>
                <Grid item xs={1.7} sx={{position:"relative",bottom:"23px",marginLeft:"40px"}}>
                      <Typography>Search Employee</Typography> 
                        <FormControl size="small">
                        <InputLabel sx={{ color: "#000000", }}  
                         id="demo-simple-select-label">First Name</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            sx={{ width: "180px", height: "35px" }}
                            id="demo-simple-select"
                            value={age}
                            label="First Name"
                            size="small"
                            onChange={handleChange1}
                        >
                            <MenuItem value={10}>HR</MenuItem>
                            <MenuItem value={20}>User</MenuItem>
                            <MenuItem value={30}>Delivery Head</MenuItem>
                            <MenuItem value={30}>Admin HR</MenuItem>
                        </Select>
                        </FormControl>
                    </Grid>
                     <h6 style={{position:"relative",left:"18px",top:"24px"}}>or</h6>
                    <Grid item xs={1.7} sx={{left:"10px",position:"relative"}}>
                      
                        <FormControl size="small">
                        <InputLabel sx={{ color: "#000000", }}  
                         id="demo-simple-select-label">Employee ID</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            sx={{ width: "180px", height: "35px" }}
                            id="demo-simple-select"
                            value={age}
                            label="Employee ID"
                            size="small"
                            onChange={handleChange1}
                        >
                            <MenuItem value={10}>HR</MenuItem>
                            <MenuItem value={20}>User</MenuItem>
                            <MenuItem value={30}>Delivery Head</MenuItem>
                            <MenuItem value={30}>Admin HR</MenuItem>
                        </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={1.7} sx={{left:"20px",position:"relative"}}>
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="From Date"
                // value={Fromdate}
                //  onChange={(e) => setFormdate(e.target.value)}
                onChange={handleChange1}
                renderInput={(params) => <TextField size="small" {...params} />}
                required
              />
            </LocalizationProvider>
                    </Grid>

                    <Grid item xs={1.7} sx={{left:"15px",position:"relative"}}>
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="To Date"
                // value={Fromdate}
                //  onChange={(e) => setFormdate(e.target.value)}
                onChange={handleChange}
                renderInput={(params) => <TextField size="small" {...params} />}
                required
              />
            </LocalizationProvider>
                    </Grid>

                    <Grid item xs={1.7} sx={{left:"10px",position:"relative"}}>
                        {/* <InputLabel sx={{ color: "#000000" }}       id="demo-simple-select-label"> Period On Probation</InputLabel> */}
                        <FormControl size="small">
                        <InputLabel sx={{ color: "#000000", }}  
                         id="demo-simple-select-label">Select Leave Status</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            sx={{ width: "190px", height: "35px" }}
                            id="demo-simple-select"
                            value={age}
                            label="Select Leave Status"
                            onChange={handleChange1}
                        >
                            <MenuItem value={10}>HR</MenuItem>
                            <MenuItem value={20}>User</MenuItem>
                            <MenuItem value={30}>Delivery Head</MenuItem>
                            <MenuItem value={30}>Admin HR</MenuItem>
                        </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={1.7} sx={{left:"30px",position:"relative"}}>
                        <FormControl size="small">
                        <InputLabel sx={{ color: "#000000", }}  
                         id="demo-simple-select-label">Select Employee</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            sx={{ width: "180px", height: "35px" }}
                            id="demo-simple-select"
                            value={age}
                            label=" Select Employee"
                            onChange={handleChange1}
                        >
                            <MenuItem value={10}>HR</MenuItem>
                            <MenuItem value={20}>User</MenuItem>
                            <MenuItem value={30}>Delivery Head</MenuItem>
                            <MenuItem value={30}>Admin HR</MenuItem>
                        </Select>
                        </FormControl>
                    </Grid>

                    
                    
                     {/* <div> */}
                        <Button style={{height:"36px",left:"60px",backgroundColor: "#20ad96",color:"white",top:"15px"}}>Search</Button>
                        {/* <Button style={{left:"90px",backgroundColor: "#20ad96",color:"white"}}>Generate Excel report</Button> */}
                        {/* </div> */}
                </Grid>

                
            </Box>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Leavereports/>
      </TabPanel>
      <TabPanel value={value} index={2}>
        <Leavebalance/>
      </TabPanel>
    </Box>
  );
}












{/* <Card  style={{ maxWidth: 500, padding: "10px 5px", margin: "60px auto",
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
    > */}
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
      {/* <Typography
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
      </Typography> */}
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

      {/* <Button variant="outlined">search</Button>  */}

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

