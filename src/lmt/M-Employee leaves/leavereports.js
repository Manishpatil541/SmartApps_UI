import React from 'react'
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import { useState } from "react";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";

export default function Leavereports() {
    const [Fromdate, setFormdate] = useState(null);
    const [Todate, setTodate] = useState(null);

    const handleChange1 = (newValue) => {
        setFormdate(newValue);

      };
    
      const handleChange2 = (newValue) => {
        setTodate(newValue);
      };

    return (
        <div>
             <Card  style={{ maxWidth: 500, padding: "10px 5px", 
             margin: "60px auto",boxShadow:"5px 10px 18px #888888" }}>
      <Box
              component="form"
              sx={{
                "& > :not(style)": {
                  m: 0,
                  width: "96%",
                  marginLeft: "1ch",
                  marginTop: "1ch",
                },
              }}
            >
              <Chip
              label="Employee Leave Reports"
              variant="outlined"
              style={{
                marginLeft: "15%",
                width: "340px",
                marginBottom: "10px",
                fontSize: "20px",
                fontWeight: "600",
                // backgroundColor:"#80deea"
              }}
            />
              {/* <Typography
                style={{
                  padding: 10,
                  backgroundColor: "#f57f17",
                   textalign: "center",
                  color: "white",
                }}
                gutterbottom
                variant="h5"
              >
                Employee Leave Reports
              </Typography> */}

              <Typography>Search Employee</Typography>
              <Select
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="Search Employee"
                label="Search Employee"
                // value={SelectType}
                // onChange={(e) => setSelectType(e.target.value)}
                required
              >
              </Select>

              <Typography>From Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  name="Form Date"
                  label="Form Date"
                  type="date"
                  value={Fromdate}
                  //  onChange={(e) => setFormdate(e.target.value)}
                  onChange={handleChange1}
                  renderInput={(params) => <TextField size="small" {...params} />}
                  required
                />
              </LocalizationProvider>

              <Typography>To Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="To Date"
                  value={Todate}
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange2}
                  renderInput={(params) => <TextField size="small" {...params} />}
                  required
                />
              </LocalizationProvider>
              
              <Typography>Select Leave Status</Typography>
              <Select
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="Select Leave Status"
                label="Select Leave Status"
                // value={SelectType}
                // onChange={(e) => setSelectType(e.target.value)}
                required
              >
              </Select>

              <Typography>Select Employee</Typography>
              <Select
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="Select Employee"
                label="Select Employee"
                // value={SelectType}
                // onChange={(e) => setSelectType(e.target.value)}
                required
              >
              </Select>
            </Box>
            <Button sx={{top:"5px",left:"36%", backgroundColor: "#20ad96", color: "white" }}>submit</Button>
            <Button sx={{top:"5px",marginLeft:"39%", backgroundColor: "#20ad96", color: "white"}}>Generate excel report</Button>
            </Card>
        </div>
    )
}

