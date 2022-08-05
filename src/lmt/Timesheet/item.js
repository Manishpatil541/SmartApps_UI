import React from 'react'
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Select, TextField } from '@mui/material';
import TextareaAutosize from '@mui/material/TextareaAutosize';

export default function Item(){
    return(
        <div style={{top:"20px",position:"relative"}}>
             <TableContainer component={Paper} sx={{width:"100%"}}>       
        
        <Table sx={{minWidth:900 }} >
          <TableHead >
            <TableRow style={{ backgroundColor: "#eceff1" }}>
                <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
             project
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                project code
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                part no
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",width:"50%" }}
              >
               activities
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               est.hours
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                start date
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               end date
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               status
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                monday
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                tuesday
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                wednesday
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                thursday
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                friday
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                saturday
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                sunday
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                total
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
                        
                       
                        <TableRow>
                            <TableCell sx={{ fontSize: "16px"  }}><Select id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell sx={{ fontSize: "16px" }} ><Select id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell sx={{ fontSize: "16px" }} ><Select id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell sx={{ fontSize: "16px" }}  ><Select id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell sx={{ fontSize: "16px" }}><TextField id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell sx={{ fontSize: "16px" }}><TextField id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell sx={{ fontSize: "16px" }}><TextField id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell sx={{ fontSize: "16px" }}><Select id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>
                                          <TextareaAutosize
                                         aria-label="minimum height"
                                             minRows={3}
                                         style={{ width: 100 }}
                                           /></TableCell>
                            <TableCell sx={{ fontSize: "16px" }}> <TextareaAutosize
                                         aria-label="minimum height"
                                             minRows={3}
                                         style={{ width: 100 }}
                                           /></TableCell>
                          
                            <TableCell sx={{ fontSize: "16px" }}> <TextareaAutosize
                                         aria-label="minimum height"
                                             minRows={3}
                                         style={{ width: 100 }}
                                           /> </TableCell>
                            <TableCell sx={{ fontSize: "16px" }}> <TextareaAutosize
                                         aria-label="minimum height"
                                             minRows={3}
                                         style={{ width: 100 }}
                                           /> </TableCell>
                            <TableCell sx={{ fontSize: "16px" }}> <TextareaAutosize
                                         aria-label="minimum height"
                                             minRows={3}
                                         style={{ width: 100 }}
                                           /> </TableCell>
                            <TableCell sx={{ fontSize: "16px" }}> <TextareaAutosize
                                         aria-label="minimum height"
                                             minRows={3}
                                         style={{ width: 100 }}
                                           /></TableCell>
                            <TableCell sx={{ fontSize: "16px" }}> <TextareaAutosize
                                         aria-label="minimum height"
                                             minRows={3}
                                         style={{ width: 100 }}
                                           /></TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>0</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>Select </TableCell>
                            </TableRow>
                     </TableBody> 
          </Table>
          </TableContainer>
 
        </div>
    )
}