import React from 'react'
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import Button from "@mui/material/Button";
import { useState } from 'react';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

export default function Availcompoff() {
  const [Fromdate,setFromdate]= useState(null);
  const [Todate, setTodate]= useState(null);

  const handleChange = (newValue) => {
    setFromdate(newValue);
  };

  const handleChange1 = (newValue) => {
    setTodate(newValue);
  };

    return (
        <div>
             <Card
            style={{ maxWidth: 700, padding: "20px 5px", margin: "0 auto",border:"1px solid black" }}
          >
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
              <Typography style={{ padding: 5,backgroundColor:"darkblue",textAlign:"center",color:"white" }} gutterBottom variant="h5">
                Avail Compoff
              </Typography>

              <Typography>Select Type</Typography>
              <Select
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="Select Type"
                label="Select Type"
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
                label="Form Date"
                value={Fromdate}
                onChange={(e) => setFromdate(e.target.value)}
                onChange={handleChange}
                renderInput={(params) => <TextField {...params} />}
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
                onChange={(e) => setTodate(e.target.value)}
                onChange={handleChange1}
                renderInput={(params) => <TextField {...params} />}
                required
              />
              </LocalizationProvider>

              <Typography>Comment</Typography>
              <TextareaAutosize
                label="Hardware Requirement"
                aria-label="minimum height"
                minRows={3}
                //   placeholder="Hardware Requirement"
                style={{ width: "96%" }}
                variant="outlined"
                // value={comment}
                // onChange={(e) => setcomment(e.target.value)}
              />
              <Button variant='contained'>Apply</Button>
            </Box>
          </Card>
        </div>
    )
}


