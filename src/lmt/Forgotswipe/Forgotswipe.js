import * as React from 'react';
import PropTypes, { func } from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import { useState } from 'react';
import Button from "@mui/material/Button";
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  console.log("values"+value)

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

export default function Swipe() {
 
  const [Fromdate,setFromdate]= useState(null);
  const [Todate, setTodate]= useState(null);

  const [value, setValue] = React.useState(0);

  const handleChange4 = (event, value) => {
    setValue(value);
  };
  

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const handleChange1 = (newValue) => {
    setFromdate(newValue);
  };

  const handleChange2 = (newValue) => {
    setTodate(newValue);
  };

  return (
    <Box sx={{ width: '100%'  }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider',bgcolor: '#2196f3' }}>
        <Tabs value={value} onChange={handleChange4} aria-label="basic tabs example" indicatorColor="secondary" >
          <Tab label=" In-Out Time" {...a11yProps(0)} style={{   position:"relative", left:"360px",   color:"white",fontSize:"18px"}}  />
          <Tab label="In-Time" {...a11yProps(1)}   style={{   position:"relative", left:"440px",   color:"white",fontSize:"18px"}} />
          <Tab label="Out-Time" {...a11yProps(2)} style={{   position:"relative", left:"560px",   color:"white",fontSize:"18px"}}/>
          <Tab label="ODD" {...a11yProps(3)}  style={{   position:"relative", left:"660px",   color:"white",fontSize:"18px"}}/>
     
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}   >
      <Card
            style={{ maxWidth: 700, padding: "10px 5px", margin: "0 auto",border:"1px solid black" }}
          >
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
            >
              <Typography style={{ padding: 5,backgroundColor:" black",textAlign:"center",color:"white" }} gutterBottom variant="h5">
             In Time
              </Typography>
             
              <Typography>In Time</Typography>
              
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label=" In-Out "
                value={Fromdate}
                onChange={(e) => setFromdate(e.target.value)}
                onChange={handleChange1}
                renderInput={(params) => <TextField {...params} />}
                required
              />
              </LocalizationProvider>    
           
              <Typography>To Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="To Date"
                value={Todate}
                onChange={(e) => setTodate(e.target.value)}
                onChange={handleChange2}
                renderInput={(params) => <TextField {...params} />}
                required
              />
              </LocalizationProvider>
              <Typography>Comment</Typography>
              <TextareaAutosize
                label="Hardware Requirement"
                aria-label="minimum height"
                minRows={3}
                //   placeholder="Hardware Requirement"
                style={{ width: "96%" }}
                variant="outlined"
                // value={comment}
                // onChange={(e) => setcomment(e.target.value)}
              />
               <Button  style={{width:'180px',backgroundColor:"green",color:"white",marginLeft:"200px"}}>Send for Approval</Button>
               </Box>
          </Card>
               <TableContainer component={Paper}>
        <Typography
          style={{ padding: 5,width:"10%",
          textAlign:"center",
          marginLeft:"40%",fontWeight: "600",
          color:"black"}}
          gutterBottom
          variant="h5"
        >
        </Typography>
        <Table sx={{ minWidth: 300}} aria-label="simple table">
          <TableHead>
            <TableRow sx={{backgroundColor:"#116699"}}>
              {/* <TableCell>Employee Name</TableCell> */}
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>S.No</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white"}}>Swipe Type</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>In-Date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>In-Time</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Out-Date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Out-Time</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>User Comment</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Status</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Manager Comment</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Action</TableCell>
            </TableRow>
          </TableHead>

           
        </Table>
      </TableContainer> 
             
      </TabPanel>
     <TabPanel value={value} index={1} >
      
     <Card
            style={{ maxWidth: 700, padding: "10px 5px", margin: "0 auto",border:"1px solid black" }}
          >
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
            >
              <Typography style={{ padding: 5,backgroundColor:" black",textAlign:"center",color:"white" }} gutterBottom variant="h5">
             In Time
              </Typography>
             
              <Typography>In Time</Typography>
              
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label=" In-Out "
                value={Fromdate}
                onChange={(e) => setFromdate(e.target.value)}
                onChange={handleChange1}
                renderInput={(params) => <TextField {...params} />}
                required
              />
              </LocalizationProvider>    
           
               
              <Typography>Comment</Typography>
              <TextareaAutosize
                label="Hardware Requirement"
                aria-label="minimum height"
                minRows={3}
                //   placeholder="Hardware Requirement"
                style={{ width: "96%" }}
                variant="outlined"
                // value={comment}
                // onChange={(e) => setcomment(e.target.value)}
              />
               <Button style={{width:'180px',backgroundColor:"green",color:"white",marginLeft:"200px"}}> Send for Approval</Button>
               </Box>
          </Card>
               <TableContainer component={Paper}>
        <Typography
          style={{ padding: 5,width:"10%",
          textAlign:"center",
          marginLeft:"40%",fontWeight: "600",
          color:"black"}}
          gutterBottom
          variant="h5"
        >
        </Typography>
        <Table sx={{ minWidth: 300}} aria-label="simple table">
          <TableHead>
            <TableRow sx={{backgroundColor:"#116699"}}>
              {/* <TableCell>Employee Name</TableCell> */}
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>S.No</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white"}}>Swipe Type</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>In-Date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>In-Time</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Out-Date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Out-Time</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>User Comment</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Status</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Manager Comment</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Action</TableCell>
            </TableRow>
          </TableHead>

           
        </Table>
      </TableContainer> 
          
         
       </TabPanel>
      <TabPanel value={value} index={2}>
      <Card
            style={{ maxWidth: 700, padding: "10px 5px", margin: "0 auto",border:"1px solid black" }}
          >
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
            >
               <Typography style={{ padding: 5,backgroundColor:"black ",textAlign:"center",color:"white" }} gutterBottom variant="h5">
               Out-Time
              </Typography>
              <Typography>Out-Time</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="Out-Time"
                value={Todate}
                onChange={(e) => setTodate(e.target.value)}
                onChange={handleChange2}
                renderInput={(params) => <TextField {...params} />}
                required
              />
              </LocalizationProvider>
              <Typography>Comment</Typography>
              <TextareaAutosize
                label="Hardware Requirement"
                aria-label="minimum height"
                minRows={3}
                //   placeholder="Hardware Requirement"
                style={{ width: "96%" }}
                variant="outlined"
                // value={comment}
                // onChange={(e) => setcomment(e.target.value)}
              />
               <Button style={{width:'180px',backgroundColor:"green",color:"white",marginLeft:"200px"}}  >Send for Approval</Button>
               </Box>
          </Card>
               <TableContainer component={Paper}>
        <Typography
          style={{ padding: 5,width:"10%",
          textAlign:"center",
          marginLeft:"40%",fontWeight: "600",
          color:"black"}}
          gutterBottom
          variant="h5"
        >
        </Typography>
        <Table sx={{ minWidth: 300}} aria-label="simple table">
          <TableHead>
            <TableRow sx={{backgroundColor:"#116699"}}>
              {/* <TableCell>Employee Name</TableCell> */}
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>S.No</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white"}}>Swipe Type</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>In-Date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>In-Time</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Out-Date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Out-Time</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>User Comment</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Status</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Manager Comment</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Action</TableCell>
            </TableRow>
          </TableHead>

           
        </Table>
      </TableContainer> 
          
       </TabPanel>
      <TabPanel value={value} index={3}>
      <Card
            style={{ maxWidth: 700, padding: "10px 5px", margin: "0 auto",border:"1px solid black" }}
          >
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
            >
              <Typography style={{ padding: 5,backgroundColor:" black",textAlign:"center",color:"white" }} gutterBottom variant="h5">
            ODD
              </Typography>
             
              <Typography>In Time</Typography>
              
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label=" In-Out "
                value={Fromdate}
                onChange={(e) => setFromdate(e.target.value)}
                onChange={handleChange1}
                renderInput={(params) => <TextField {...params} />}
                required
              />
              </LocalizationProvider>    
           
              <Typography>Out-Time</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="Out-Time"
                value={Todate}
                onChange={(e) => setTodate(e.target.value)}
                onChange={handleChange2}
                renderInput={(params) => <TextField {...params} />}
                required
              />
              </LocalizationProvider>
              <Typography>Comment</Typography>
              <TextareaAutosize
                label="Hardware Requirement"
                aria-label="minimum height"
                minRows={3}
                //   placeholder="Hardware Requirement"
                style={{ width: "96%" }}
                variant="outlined"
                // value={comment}
                // onChange={(e) => setcomment(e.target.value)}
              />
               <Button style={{width:'180px',backgroundColor:"green",color:"white",marginLeft:"200px"}}>Send for Approval</Button>
               </Box>
          </Card>
               <TableContainer component={Paper}>
        <Typography
          style={{ padding: 5,width:"10%",
          textAlign:"center",
          marginLeft:"40%",fontWeight: "600",
          color:"black"}}
          gutterBottom
          variant="h5"
        >
        </Typography>
        <Table sx={{ minWidth: 300}} aria-label="simple table">
          <TableHead>
            <TableRow sx={{backgroundColor:"#116699"}}>
              {/* <TableCell>Employee Name</TableCell> */}
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>S.No</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white"}}>Swipe Type</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>In-Date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>In-Time</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Out-Date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Out-Time</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>User Comment</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Status</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Manager Comment</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"white" }}>Action</TableCell>
            </TableRow>
          </TableHead>

           
        </Table>
      </TableContainer> 
            
       </TabPanel>
        
    </Box>
  );
}

