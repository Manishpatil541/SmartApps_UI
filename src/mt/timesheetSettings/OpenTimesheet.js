import "bootstrap/dist/css/bootstrap.min.css";
import React, { useEffect, useState } from "react";
import Select from "@mui/material/Select";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const userData = [
  { name: "Jeevan" },
  { name: "Manish" },
  { name: "Prince" },
  { name: "Arti" },
  { name: "rahul" }
];

function SelectApp() {
  const [users, setUsers] = useState([]);

  console.log(users)
  
  useEffect(() => {
    setUsers(userData);
  }, []);

  

  return (
    <div className="container my-4" style={{ width: "500px" }}>
     
     <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center ",
        }}
      >
        <InputLabel sx={{ fontWeight:"bold" }} id="demo-simple-select-label">
        Open TimeSheet From the  Week : 
        </InputLabel>

        <Box>
          <FormControl size="small" sx={{ width: "200px" }}>
            <Select
              sx={{
                "& legend": { display: "none" },
                "& fieldset": { top: 0 },
              }}
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              // value={weeks}
              size="small"
              label="Select Week"
              // onChange={(e) => handleChange(e)}
            >
              {/* {listOfWeeks.map((name, id) => (
                <MenuItem value={name}>{name}</MenuItem>
              ))} */}
            </Select>
          </FormControl>
        </Box>
      </div>
    </div>
  );
}

export default SelectApp;
