import * as React from 'react';
 import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import { display } from '@mui/system';
 
 
 

export default function ForgotSwipe() {
	const [value, setValue] = React.useState("")
	  const [projectName, setProjectName] = React.useState("");
     const[comment,setComment] = React.useState("")
  const handleChange = (newValue: Date | null) => {
    setValue(newValue);
  };
  
  return (
 
    <div>
			      <Card
        style={{
          maxWidth: 340,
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
      
          <FormControl sx={{ m: 1, minWidth: 100 }}>
            <InputLabel
              id="demo-simple-select-helper-label"
             
            >
              Select Type
            </InputLabel>

            <Select
              labelId="demo-simple-select-helper-label"
              id="demo-simple-select-helper"
              value={projectName}
              
              label="Project Name"
              size="small"
              onChange={e => setProjectName(e.target.value)}
               
            >
        
              <MenuItem value=""></MenuItem>
              <MenuItem value={"In&Out"}  >In & Out</MenuItem>
               
              <MenuItem value={"In-Time"}>In-Time</MenuItem>
               
              <MenuItem value={"Out-Time"}>Out-Time</MenuItem>
              <MenuItem value={"ODD"}>ODD</MenuItem>
            </Select>
          </FormControl>
          
				  
           {projectName==="In-Time"  ? ( 
					<LocalizationProvider dateAdapter={AdapterDateFns}>
             <Typography style={{   fontSize: "20px" }}  >
            in-Time
          </Typography>
					<DateTimePicker
          label="in-Time"
          size="small"
          variant="outlined"
          value={value}
          
          onChange={handleChange}
          renderInput={(params) => <TextField {...params} />}
        />
        <Typography style={{  fontSize: "20px" }}>
            Comment
          </Typography>
          <TextareaAutosize
            label="Hardware Requirement"
            aria-label="minimum height"
            
            style={{ width: "96%" }}
            variant="outlined"
             value={comment}
             disabled={false}
             onChange={(e) => setComment(e.target.value)}
          />
          <Button style={{ color:"primary", fontSize: "20px" }}>Apply</Button>
				</LocalizationProvider>
             ): ''}
         
 
         {projectName==="Out-Time"?  ( 
          
					<LocalizationProvider dateAdapter={AdapterDateFns}  >
              <Typography style={{   fontSize: "20px" }}  > 
            Out-Time
            
          </Typography>
					<DateTimePicker  
          label="Out-Time"
          size="small"
    
          value={value}
          onChange={handleChange}
          renderInput={(params) => <TextField {...params} />}
        />
        <Typography style={{  fontSize: "20px" }}>
            Comment
          </Typography>
          <TextareaAutosize
            label="Hardware Requirement"
            aria-label="minimum height"
            
            style={{ width: "96%" }}
            variant="outlined"
             value={comment}
             disabled={false}
             onChange={(e) => setComment(e.target.value)}
          />
          <Button style={{ color:"primary", fontSize: "20px" }}>Apply</Button>
				</LocalizationProvider>
          ):''}

          {projectName==="In&Out" || projectName==="ODD" ? ( 
					<LocalizationProvider dateAdapter={AdapterDateFns}>
             <Typography style={{   fontSize: "20px" }}  >
            in-Time
          </Typography>
					<DateTimePicker
          label="in-Time"
          size="small"
          value={value}
          
          onChange={handleChange}
          renderInput={(params) => <TextField {...params} />}
        />
				  <Typography style={{   fontSize: "20px" }}  >
      Out-Time
     </Typography>
     <DateTimePicker
     label="in-Time"
     size="small"
     value={value}
     
     onChange={handleChange}
     renderInput={(params) => <TextField {...params} />}
   />
   <Typography style={{  fontSize: "20px" }}>
            Comment
          </Typography>
          <TextareaAutosize
            label="Hardware Requirement"
            aria-label="minimum height"
            
            style={{ width: "96%" }}
            variant="outlined"
             value={comment}
             disabled={false}
             onChange={(e) => setComment(e.target.value)}
          />
          <Button style={{ color:"primary", fontSize: "20px" }}>Apply</Button>
   </LocalizationProvider>
             ): ''}
  
   
            
           
  
        </Box>
      </Card>
    </div>
  
  );

  
  
}


 
 
 

  
  