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
import Button from '@mui/material/Button';
import useMediaQuery from '@mui/material/useMediaQuery';
export default function MforgotSwipehistory()
{
 
 
  
    return(
      
       <div >
 
      <Box sx={{ width: '100%' }}>
 
     <TableContainer component={Paper} style={{position:"relative",right:"100px"}}   >
        
        <Table>
          <TableHead>
            <TableRow style={{ backgroundColor: "#eceff1" }}>
                <TableCell 
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
                align="left"
            
              >
             Select
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                S.No
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
                 >
                Employee name
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
               Swipe Type
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
               In Date
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
                In  Time
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
               Out Date
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
               User Comment
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
                Status
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
                Manager Comment
              </TableCell>
              <TableCell
                align="center"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
           <TableBody>
                        
                       
                        <TableRow  className="a"   align="center"  sx={{ whiteSpace: "nowrap"}}>
                   
                            <TableCell sx={{ fontSize: "16px"  }}>-</TableCell>
                            <TableCell sx={{ fontSize: "16px" }} >1</TableCell>
                            <TableCell sx={{ fontSize: "16px" }} >RAJU</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}  >In & Out</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>2022-08-02</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>09:06:00 AM</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>2022-08-02</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>09:06:00 AM</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>Forgot Swiping</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>Approved</TableCell>
                             <TableCell sx={{ fontSize: "16px" }}>Select </TableCell>
                            </TableRow >
                             
                     </TableBody> 
          </Table>
          </TableContainer>
  
          <Button  variant="outlined"  style={{borderColor:"green",position:"relative",left:"320px",top:"60px"}}>Approve Selected</Button>
    <Button  variant="outlined" style={{borderColor:"blue",position:"relative",left:"360px",top:"60px"}}   >Reject Selected</Button>
    <Button  variant="outlined" style={{borderColor:"red",position:"relative",left:"400px",top:"60px"}}   >Select All</Button>
 
   </Box>
   </div>
    )
}