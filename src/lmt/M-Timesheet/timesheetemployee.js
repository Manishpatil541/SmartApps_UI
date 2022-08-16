import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Card, Typography } from "@mui/material";
import LeaveService from "../lmtservices";
import Chip from '@mui/material/Chip';


export default function Timesheetemployee() {
 
  return (
    <div className="paper">
      {/* <Card sx={{boxShadow:"2px 2px 2px 2px #888888",marginRight:"300px",width:"100%"}}> */}
       {/* <Chip label="Employee Timesheet" variant="outlined"  style={{position:"relative",left:"800px", width:"240px",
      marginBottom:"10px",fontSize:"20px",fontWeight:"600" }}/> */}
      <TableContainer component={Paper} sx={{position:"relative",}}  >
        
        <Table  aria-label="simple table">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#eceff1", fontWeight: "600",whiteSpace:"nowrap" }}>
              <TableCell sx={{ fontWeight: "600", color: "black" }}>
                Employee ID
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" ,whiteSpace:"nowrap"}}
              >
                Employee name
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                30/05/2022
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                 06/06/2022
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                13/06/2022
              </TableCell>
              {/* <TableCell align="right">Requested Leaves</TableCell> */}
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                20/06/2022
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                27/06/2022
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                04/07/2022
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                13/06/2022
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                13/06/2022
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                11/07/2022
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                18/07/2022
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                25/07/2022
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                01/08/2022
              </TableCell>
              
            </TableRow>
          </TableHead>
        </Table>
      </TableContainer>
      {/* </Card> */}
    </div>
  );
}
