import * as React from 'react';
import Stack from '@mui/material/Stack';
 import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { MobileDatePicker } from '@mui/x-date-pickers/MobileDatePicker';
import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import ForgotSwipe from '../forgotswipe';
import { func } from 'prop-types';
import OutTime from './OutTime';
 
 

export default function InTime() {
	 

     console.log("intime called");
     const [value, setValue] = React.useState("")
    const [projectName, setProjectName] = React.useState("");
    
    
  const handleChange = (newValue: Date | null) => {
    setValue(newValue);
  };

   
 
  return (
    <div>
			      <Card
        style={{
          maxWidth: 400,
          padding: "20px 5px",
          margin: "40px auto",

        }}
      >
        <Box
          component="form"
          sx={{
            "& > :not(style)": {
              m: 0,
              width: "96%",
              marginLeft: "1ch",
              marginTop: "2ch"
            }
          }}
        >
           <FormControl sx={{ m: 1, minWidth: 220 }}>
            <InputLabel
              id="demo-simple-select-helper-label"
             
            >
              Select Type
            </InputLabel>

            <Select
              labelId="demo-simple-select-helper-label"
              id="demo-simple-select-helper"
             // value={projectName}
              
              label="Project Name"
              size="small"
            //  onChange={e => setProjectName(e.target.value)}
        
            >
        
              <MenuItem value=""></MenuItem>
              <MenuItem value={"In&Out"}>In & Out</MenuItem>
               
              <MenuItem value={"In-Time"}>In-Time</MenuItem>
               
              <MenuItem value={"Out-Time"}>Out-Time</MenuItem>
              <MenuItem value={"ODD"}>ODD</MenuItem>
            </Select>
          </FormControl>  
					<Typography style={{   fontSize: "20px" }}  >
            in-Time
          </Typography>
					<LocalizationProvider dateAdapter={AdapterDateFns}>
					<DateTimePicker
          label="in-Time"
          size="small"
          value={value}
          onChange={handleChange}
          renderInput={(params) => <TextField {...params} />}
        />
				</LocalizationProvider>
       
         
           
          <Typography style={{  fontSize: "20px" }}>
            Comment
          </Typography>
          <TextareaAutosize
            label="Hardware Requirement"
            aria-label="minimum height"
            
            style={{ width: "96%" }}
            variant="outlined"
            // value={comment}
            // onChange={(e) => setcomment(e.target.value)}
          />
          <Button style={{ color:"primary", fontSize: "20px" }}>Apply</Button>
 
        </Box>
      </Card>
    </div>
  );
}
 
 

 