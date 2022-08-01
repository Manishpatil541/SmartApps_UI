import React from 'react'
import { Select, TextareaAutosize, TextField } from "@mui/material";
import { useState } from "react";
import Button from "@mui/material/Button";
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

export default function Wisetimesheet() {
    return (
        <div>
             <Card  style={{ maxWidth: 500, padding: "10px 5px", margin: "60px auto",
             boxShadow:"5px 10px 18px #888888"}}>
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
              label="Employee Wise Timesheet"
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
                  textAlign: "center",
                  color: "white",
                }}
                gutterBottom
                variant="h5"
              >
                Employee Leave Balance
              </Typography> */}
                <div>
              <Typography>Search Employee</Typography>
              <TextField
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="Search Employee"
                label="First Name"
                // value={SelectType}
                // onChange={(e) => setSelectType(e.target.value)}
                required
              />
               <Button  variant="outlined" sx={{marginLeft:"50px"}}>Search</Button>
              </div>
              
                <h6 style={{textAlign:"center"}}>or</h6>
               <TextField
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="Search Employee"
                label="Employee id"
                // value={SelectType}
                // onChange={(e) => setSelectType(e.target.value)}
                required
              />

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
              <FormGroup>
      <FormControlLabel control={<Checkbox defaultChecked />} label="Include Inactive Employees" />
    </FormGroup>
            </Box>
            </Card>
        </div>
    )
}
