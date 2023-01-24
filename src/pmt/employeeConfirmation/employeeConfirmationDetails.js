import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { Grid } from '@mui/material';
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useState } from 'react';
import ProjectService from "../service";
import { useEffect } from 'react';

const projectService = new ProjectService();
function EmployeeConfirmationDetails() {
    const [age, setAge] = React.useState('');
    const [employeeDetails,setEmployeeDetails]=useState([]);

    const handleChange = (event) => {
      setAge(event.target.value);
    };

    function getList() {
        projectService
          .getConfirmationDataDetails()
          .then((res) => setEmployeeDetails(res))
          .catch((err) => console.error(err));
      }

      useEffect(()=>{
       getList();
      },[])
    
      console.log('employeeDetails',employeeDetails)
  return (
    // <Box sx={{ minWidth: 120 }}>
    <>
        <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
      <FormControl fullWidth size='small' sx={{width:'200px',mt:5}}>
        <InputLabel id="demo-simple-select-label">Status</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={age}
          label="status"
          onChange={handleChange}
        >
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
      </Grid>
    {/* </Box> */}

<Grid
container
direction="row"
justifyContent="center"
alignItems="center"
>
<Box sx={{ mt: 5, width: "80%", }}>
<TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow sx={{ backgroundColor: "#57C4BE"}}>
            <TableCell align="center" sx={{fontWeight:600,fontSize: "15px",}}>View</TableCell>
            <TableCell align="center" sx={{fontWeight:600,fontSize: "15px",}}>Employee Name</TableCell>
            <TableCell align="center" sx={{fontWeight:600,fontSize: "15px",}}>Status</TableCell>
            <TableCell align="center" sx={{fontWeight:600,fontSize: "15px",}}>Approved/Rejected By</TableCell>
            <TableCell align="center" sx={{fontWeight:600,fontSize: "15px",}}>View Pdf</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
            <TableRow>
              <TableCell align="center"></TableCell>
              <TableCell align="center"></TableCell>
              <TableCell align="center"></TableCell>
              <TableCell align="center"></TableCell>
              <TableCell align="center"></TableCell>
            </TableRow>

        </TableBody>
      </Table>
    </TableContainer>
</Box>
</Grid>
</>
  )
  
}

export default EmployeeConfirmationDetails;