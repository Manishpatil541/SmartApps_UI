import React from 'react'
import { Select, TextareaAutosize, TextField } from "@mui/material";
import { useState } from "react";
import Button from "@mui/material/Button";
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import { Container, TableContainer, TableHead, FormControl } from "@mui/material";
import { InputLabel } from '@mui/material';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import MenuItem from "@mui/material/MenuItem";
import LeaveService from "../leaves/leaveservice";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import { DataGrid, GridToolbar, GridToolbarContainer } from "@mui/x-data-grid";

const leaveService = new LeaveService();
export default function Leavebalance() {
  const [age, setAge] = React.useState('');
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const[enable,setEnable]=React.useState(false)

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  const handleChange1 = (event) => {
      setAge(event.target.value);
  };


  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));
    return (
        <div>
            {/* <Chip
              label="Employee Leave Balance"
              variant="outlined"
              style={{
                position:"relative",
                left:"790px",
                width: "340px",
                marginBottom: "10px",
                fontSize: "20px",
                fontWeight: "600",
                // backgroundColor:"#056449"
              }}
            /> */}
              <Box sx={{ flexGrow: 1,top:"50px",position:"relative" }} >
      <Grid container spacing={2} className='text'>
        <Grid    item xs={12} sm={8}   lg={2} xl={2} >
        <TextField id="outlined-basic" label="Fristname/Id" 
                    variant="outlined"/> 
        </Grid>
        
        <Grid item xs={12} sm={8} xl={2.2} lg={2.7} sx={{top:"6px",position:"relative"}} >
        <FormControl sx={{ minWidth: 220  }}>
            <InputLabel size="small">Select Employee</InputLabel>
             

            <Select
               
              value={age}
              
              label="Select Employee"
              size="small"
              >
           
              <MenuItem value=""></MenuItem>
              <MenuItem  value={ "In-Time"} >In-Time</MenuItem>
               
              <MenuItem value={ "Out-Time"}>Out-Time</MenuItem>
               
              <MenuItem value={ "In-Out Time"}>In-Out Time</MenuItem>
              <MenuItem value={ "ODD"}>ODD</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={8} xl={2} lg={1} className="search">
        <Button  
                     onClick={()=>setEnable(!enable)}  
                      style={{
                        color:"white",
                        position:"relative",
                       backgroundColor:"#20ad96",
                       top:"6px"
                    }}>Search</Button>
        </Grid>
        
      </Grid>
      </Box>
            <Box 
              sx={{
                height: 400,
                width: "88%",
                position: "relative",
                top: "90px",
              }}
            >
              {enable === true ?
              <DataGrid
                rows={Leavedetails}     
                columns={columns}
                pageSize={10}
                rowsPerPageOptions={[5]}
                components={{ Toolbar: GridToolbar }}
              />
              : ''}
            </Box>
        </div>
    )
}
const columns = [
  {
    field: "from_date",
    headerName: "   From Date",
    width: 280,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "to_date",
    headerName: "To Date",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "employee_name",
    headerName: " Leave Requested By",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "id",
    headerName: "Employee Id",
    width: 120,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "leave_type",
    headerName: " Leave Type",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "3",
    headerName: " Leave Avail",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
 
];


