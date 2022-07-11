import React from 'react'
import { Select,  Typography } from "@mui/material";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";
import Card from "@mui/material/Card";
import FormControl from "@mui/material/FormControl"
function EmpolyeeSearch()
{
    const [projectName, setProjectName] = React.useState("");
    const [input, setInput] = React.useState("");
    
    console.log("input "+input)
    return(
        <div>

<Card
        style={{
          maxWidth: 340,
          padding: "20px 5px",
          margin: "40px auto",
         backgroundColor:"#f5f5f5"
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
 
  
      <TextField id="outlined-basic" label="Search Employee" variant="outlined"  onChange={(e) => setInput(e.target.value)} />
      <Button  variant="contained" color="primary" >Search</Button>
      <FormControl sx={{ m: 1, minWidth: 100 }}>
            <InputLabel
              id="demo-simple-select-helper-label"
             
            >
              Select Employee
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
              <MenuItem  value={input} ></MenuItem>
               
              <MenuItem ></MenuItem>
               
              <MenuItem ></MenuItem>
              <MenuItem ></MenuItem>
            </Select>
          </FormControl>
          </Box>
      </Card>
 </div>
 
        
    )
}
export default EmpolyeeSearch