import React from 'react';
import Box from '@mui/material/Box';
import { useState } from 'react';
import Button from "@mui/material/Button";
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import Card from "@mui/material/Card";
import { Select, TextField } from "@mui/material";
import { display, height } from '@mui/system';
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
function Mcompoffleaveapprovals()
{
    const [Fromdate,setFromdate]= useState(null);
    const [Todate, setTodate]= useState(null);
    const [projectName, setProjectName] = React.useState("");
    const [value, setValue] = React.useState(0);
    const theme = useTheme();
    
  
    const handleChange4 = (event, value) => {
      setValue(value);
    };
    
  
  
    const handleChange1 = (newValue) => {
      setFromdate(newValue);
    };
  
    const handleChange2 = (newValue) => {
      setTodate(newValue);
    };
 

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChangeIndex = (index) => {
    setValue(index);
  };

    return(
        <div>
  <div>
           <Card
            style={{ maxWidth: 800, padding: "10px 5px", margin: "60px auto" }}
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
               <Typography
                style={{
                  padding: 10,
                  backgroundColor: "#e0e0e0",
                  textAlign: "center",
                  color: "black",
                }}
                gutterBottom
                variant="h5"
              >
             Employee CompOff
              </Typography>
              <div style={{ height:"60px"}}> 
               
             <TextField id="outlined-basic" label="Fristname" variant="outlined" /> 
                
             <label  style={{position:"relative",left:"20px",top:"18px"}}>(OR)</label>
              <TextField     style={{marginLeft:"40px"}}    id="outlined-basic" label="Employee Id" variant="outlined" />
              <Button style={{width:'100px'  ,color:"white",marginLeft:"540px",bottom:"40px",backgroundColor:"#20ad96"}}  >Search</Button>
           
           <Button     style={{width:'100px'  ,color:"white",marginLeft:"660px",bottom:"74px",backgroundColor:"#20ad96"}}   >Download</Button>
              </div>

               <Typography>From date</Typography>
              
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
               
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label=" From date "
                value={Fromdate}
                onChange={(e) => setFromdate(e.target.value)}
                onChange={handleChange1}
                renderInput={(params) => <TextField {...params} />}
                required
              />
              </LocalizationProvider>    
           
              <Typography>To Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
              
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
              <FormControl sx={{ m: 1, minWidth: 100 }} style={{marginTop:"20px"}}>
            <InputLabel
              id="demo-simple-select-helper-label"
             
            >
              Select Employee
            </InputLabel>

            <Select
              labelId="demo-simple-select-helper-label"
              id="demo-simple-select-helper"
              value={projectName}
              
              label="Project Name"
              size="small"
              onChange={e => setProjectName(e.target.value)}
               
            >
        
              <MenuItem value=""></MenuItem>
              <MenuItem  value={ "In-Time"} >In-Time</MenuItem>
               
              <MenuItem value={ "Out-Time"}>Out-Time</MenuItem>
               
              <MenuItem value={ "In-Out Time"}>In-Out Time</MenuItem>
              <MenuItem value={ "ODD"}>ODD</MenuItem>
            </Select>
          </FormControl>
              <FormControl sx={{ m: 1, minWidth: 100 }} style={{marginTop:"20px"}}>
            <InputLabel
              id="demo-simple-select-helper-label"
             
            >
                Swipe Status
            </InputLabel>

            <Select
              labelId="demo-simple-select-helper-label"
              id="demo-simple-select-helper"
              value={projectName}
              
              label="Project Name"
              size="small"
              onChange={e => setProjectName(e.target.value)}
               
            >
        
              <MenuItem value=""></MenuItem>
              <MenuItem  value={ "In-Time"} >In-Time</MenuItem>
               
              <MenuItem value={ "Out-Time"}>Out-Time</MenuItem>
               
              <MenuItem value={ "In-Out Time"}>In-Out Time</MenuItem>
              <MenuItem value={ "ODD"}>ODD</MenuItem>
            </Select>
          </FormControl>
          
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
            <TableRow sx={{backgroundColor:"#eceff1"}}>
              {/* <TableCell>Employee Name</TableCell> */}
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Select</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black"}}>From date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>To Date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Compoff Requested By</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Employee id</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Compoff Status</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Total Days</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>User Comment</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Manager Comment</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Action</TableCell>
            </TableRow>
          </TableHead>

           
        </Table>
      </TableContainer> 
        </div>
        </div>
    );
}
export default Mcompoffleaveapprovals