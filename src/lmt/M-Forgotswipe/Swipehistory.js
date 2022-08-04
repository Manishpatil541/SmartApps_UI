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
export default function MforgotSwipe()
{
 
 
  
    return(
      
       <div  className="MforgotSwipe">
 
      <Box sx={{ width: '100%' }}>
 
     <TableContainer component={Paper} style={{ marginTop:"140px",position:"relative",right:"90px"}}>
        
        <Table style={{width:"1280px"}}>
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
                S.No
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Employee name
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               Swipe Type
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               In Date
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                In  Time
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               Out Date
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               User Comment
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
                Manager Comment
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
           <TableBody>
                        
                       
                        <TableRow  className="a">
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
                            </TableRow>
                            <TableRow className="a">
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
                            </TableRow>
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