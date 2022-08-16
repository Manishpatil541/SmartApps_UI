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


export default function Approvalhistory()
{
    return(
       <div  style={{top:"80px",
       position:"relative"}} className="table2">
 
      {/* <Box className="table1">      */}
     <TableContainer component={Paper}  className="table" >
        
        <Table >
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
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",whiteSpace:"nowrap" }}
              >
                From Date
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",whiteSpace:"nowrap" }}
              >
                To Date
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",whiteSpace:"nowrap"}}
              >
               Leave Requested By
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",whiteSpace:"nowrap" }}
              >
               Employee Id
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" ,whiteSpace:"nowrap"}}
              >
                Leave Type
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",whiteSpace:"nowrap" }}
              >
               Leave Status
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               Total
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",whiteSpace:"nowrap" }}
              >
                User Comment
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",whiteSpace:"nowrap" }}
              >
                Leave Ava
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",whiteSpace:"nowrap" }}
              >
                Manager Comment
              </TableCell>
            </TableRow>
          </TableHead>
           <TableBody>
                        
                       
                        <TableRow>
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
          {/* </Box>  */}
          
     <Button  variant="outlined"  style={{borderColor:"green",position:"relative",top:"60px ",left:"340px"}}>Approve Selected</Button>
    <Button  variant="outlined" style={{borderColor:"blue",position:"relative",top:" 60px",left:"360px"}}   >Reject Selected</Button>
    <Button  variant="outlined" style={{borderColor:"red",position:"relative",top:" 60px",left:"380px"}  } >Select All</Button>
  
   
   </div>
    )
}