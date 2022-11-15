import React, { useState } from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import Box from "@mui/material/Box";


export default function EnableTimeSheet() {
  const [weeks, setWeeks] = useState("");

  function getMondayOfCurrentWeek() {
    const today = new Date();
    const first = today.getDate() - today.getDay() + 1;
    const monday = new Date(today.setDate(first));
    return monday;
  }

  let currMonday = getMondayOfCurrentWeek();

  function getPreviousDay(currMonday, number) {
    let date = new Date(currMonday);
    const previous = new Date(date.getTime());
    previous.setDate(date.getDate() - number);
    return previous;
  }

  const handleChange = (e) => {
    setWeeks(e.target.value);
  };

  let listOfWeeks = [0, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70].map((t) =>
    getPreviousDay(currMonday, t).toString().slice(3, 16)
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center ",
      }}
    >
      <Box sx={{padding:"15px"}}  >Timesheet For Week:</Box>

      <FormControl size="small" sx={{ width: "200px" }}>
        <InputLabel id="demo-simple-select-label">Select Week</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={weeks}
          size="small"
          label="Select Week"
          onChange={(e) => handleChange(e)}
        >
          {listOfWeeks.map((name, id) => (
            <MenuItem value={name}>{name}</MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
