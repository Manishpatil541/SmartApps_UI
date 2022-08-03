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


export default function Requestedhistory()
{
    return(
       <div  className="compoffhistory">
 
      <Box sx={{ width: '90%' }}>
 
     <TableContainer component={Paper} style={{width:"1500px",marginTop:"170px",
     position:"relative",right:"150px"}}>
        
        <Table>
          <TableHead>
            <TableRow style={{ backgroundColor: "#eceff1" }}>
               
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Select
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Employee ID
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               Employee Name
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               Week Start Date
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Status
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               Mon
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               Tue
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Wed
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Thu
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Fri
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Sat
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Sun
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Manager Comment
              </TableCell>
             
              
            </TableRow>
          </TableHead>
           <TableBody>
                        
                       
                        {/* <TableRow>
                            <TableCell sx={{ fontSize: "16px"  }}>-</TableCell>
                            <TableCell sx={{ fontSize: "16px" }} >1</TableCell>
                            <TableCell sx={{ fontSize: "16px" }} >RAJU</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}  >In & Out</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>2022-08-02</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>09:06:00 AM</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>2022-08-02</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>09:06:00 AM</TableCell> */}
                            {/* <TableCell sx={{ fontSize: "16px" }}>Forgot Swiping</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>Approved</TableCell> */}
                          
                            {/* <TableCell sx={{ fontSize: "16px" }}>Select </TableCell>
                            </TableRow> */}
                     </TableBody> 
          </Table>
          </TableContainer>
     <Button  variant="outlined"  style={{borderColor:"green",position:"relative",
     top:"60px ",left:"340px"}}>Approve</Button>
    <Button  variant="outlined" style={{borderColor:"blue",position:"relative",
    top:" 60px",left:"360px"}}>Reject </Button>
    <Button  variant="outlined" style={{borderColor:"red",position:"relative",
    top:" 60px",left:"380px"}}>Select All</Button>
    <Button  variant="outlined" style={{borderColor:"blue",position:"relative",
    top:" 60px",left:"400px"}}>Generate Excel Report</Button>
  
   </Box>
   </div>
    )
}