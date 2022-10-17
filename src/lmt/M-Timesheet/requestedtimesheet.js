import * as React from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import { styled } from "@mui/material/styles";
import ColorBox from "../Timesheet/ColorBox";
import Requestedhistory from "./requestedhistory";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Checkbox from "@mui/material/Checkbox";
import TextField from "@mui/material/TextField";

function createData(name, calories, fat) {
  return { name, calories, fat };
}

const rows = [
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0)
];

export default function Requestedtimesheet() {
  const [age, setAge] = React.useState("");

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  const label = { inputProps: { "aria-label": "Checkbox demo" } };

  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl sx={{ width: "500px" }} className="req">
        <InputLabel>Requested timesheet</InputLabel>
        <Select
          className="req2"
          sx={{ fullWidth: true }}
          variant="outlined"
          size="small"
          value={age}
          label="Requested timesheet"
          onChange={handleChange}
        >
          <MenuItem value={10}>Requested</MenuItem>
          <MenuItem value={20}>Not requested</MenuItem>
          {/* <MenuItem value={30}>Thirty</MenuItem> */}
        </Select>
      </FormControl>
      <div style={{ marginTop: "40px" }}>
        <ColorBox />
      </div>
      {/* <Requestedhistory/> */}

      <TableContainer sx={{ marginTop: "10px" }} component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead sx={{ backgroundColor: "#e0e0e0", fontSize: "20px" }}>
            <TableRow style={{ backgroundColor: "#4db6ac" }}>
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
            {rows.map((row) => (
              <TableRow
                key={row.name}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  <Checkbox {...label} />
                </TableCell>
                <TableCell align="left">
                  <Box
                    sx={{
                      width: 70,
                      maxWidth: "100%",
                    }}
                  >
                    <TextField
                      size="small"
                      sx={{
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell align="left"> Employee Name</TableCell>
                <TableCell align="left">10/17/2022</TableCell>
                <TableCell align="left">Requested</TableCell>
                <TableCell align="center">
                  <Box
                    // component="span"
                    sx={{ border:"2px solid green ",
                    height: 90,
                    width: 50,  }}
                  >
                    <TextField
                      size="small"
                      sx={{
                        width:"10px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                     <TextField
                      size="small"
                      sx={{
                        width:"10px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                    
                  </Box>
                  
                      
                    
                </TableCell>
                <TableCell align="center"> 
                <Box
                    // component="span"
                    sx={{ border: "2px solid green ",
                    height: 90,
                    width: 50,  }}
                  >
                    <TextField
                      size="small"
                      sx={{
                        width:"10px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                     <TextField
                      size="small"
                      sx={{
                        width:"10px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                    
                  </Box>
                </TableCell>
                <TableCell align="center"> 
                <Box
                    sx={{ border: "2px solid green ",
                    height: 90,
                    width: 50,  }}
                  >
                    <TextField
                      size="small"
                      sx={{
                        width:"10px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                     <TextField
                      size="small"
                      sx={{
                        width:"10px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                    
                  </Box>
                </TableCell>
                <TableCell align="center"> 
                <Box
                    sx={{ border: "2px solid green ",
                    height: 90,
                    width: 50,  }}
                  >
                    <TextField
                      size="small"
                      sx={{
                        width:"10px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                     <TextField
                      size="small"
                      sx={{
                        width:"10px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                    
                  </Box>
                </TableCell>
                <TableCell align="center"> 
                <Box
                    sx={{ border: "2px solid green ",
                    height: 90,
                    width: 50,  }}
                  >
                    <TextField
                      size="small"
                      sx={{
                        width:"10px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                     <TextField
                      size="small"
                      sx={{
                        width:"10px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                    
                  </Box>
                </TableCell>
                <TableCell align="center"> 
                <Box
                    sx={{ border: "2px solid green ",
                    height: 90,
                    width: 50,  }}
                  >
                    <TextField
                      size="small"
                      sx={{
                        width:"10px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                     <TextField
                      size="small"
                      sx={{
                        width:"10px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                    
                  </Box>
                </TableCell>
                <TableCell align="center"> 
                <Box
                    sx={{ border: "2px solid green ",
                    height: 90,
                    width: 50,  }}
                  >
                    <TextField
                      size="small"
                      sx={{
                        width:"10px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                     <TextField
                      size="small"
                      sx={{
                        width:"10px",
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                    
                  </Box>
                </TableCell>
                
                <TableCell align="center">
                <Box
                    sx={{
                      width: 160,
                      maxWidth: "100%",
                    }}
                  >
                    <TextField
                      size="small"
                      sx={{
                        "& legend": { display: "none" },
                        "& fieldset": { top: 0 },
                      }}
                    />
                  </Box>
                  </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
