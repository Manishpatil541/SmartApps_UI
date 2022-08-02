import React from 'react'
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Chip from '@mui/material/Chip';
import Typography from "@mui/material/Typography"
import Box from '@mui/material/Box';
export default function Mcompoffhistory()
{
    return(
      <div style={{position:"relative",left:"180px",bottom:"140px"}}>

    
      <Box sx={{ width: '100%' }}>
 
    <TableContainer component={Paper} style={{width:"1200px",position:"relative",right:" 140px  ",top:"280px "}}>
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
   </Box>
   </div>
    )
}