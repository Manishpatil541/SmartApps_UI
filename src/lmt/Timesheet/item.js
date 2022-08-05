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
             <TableContainer component={Paper} >       
        
        <Table sx={{minWidth:1300 }} >
          <TableHead >
            <TableRow style={{ backgroundColor: "#eceff1" }}>
                <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", }}
              >
             project
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black",width:"300px",whiteSpace:"nowrap" }}
              >
                project code
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black",whiteSpace:"nowrap" }}
              >
                part no
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black" }}
              >
               activities
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black"}}
              >
               est.hours
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black",whiteSpace:"nowrap" }}
              >
                start date
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black",whiteSpace:"nowrap" }}
              >
               end date
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black"}}
              >
               status
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black" }}
              >
                monday
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black" }}
              >
                tuesday
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              >
                wednesday
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              >
                thursday
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black",  }}
              >
                friday
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black",  }}
              >
                saturday
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", }}
              >
                sunday
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", }}
              >
                total
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black",}}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
           <TableBody>
                        
                       
                        <TableRow>
                            <TableCell ><Select id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell  ><Select id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell  ><Select id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell  ><Select id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell ><TextField id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell ><TextField id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell ><TextField id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell ><Select id="outlined-basic"
                                       variant="outlined" label=" "/></TableCell>
                            <TableCell>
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