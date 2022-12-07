import React, { useState, useEffect, useRef, useMemo } from "react";
import EmployeeSearchService from "./EmployeeSearchService";
import { Select, Typography, Box, TextField, IconButton, Autocomplete, Button, MenuItem } from "@mui/material";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import classes from "./Employee.module.css";
import Grid from '@mui/material/Grid';

const EmployeeSearchservice = new EmployeeSearchService();
function EmpolyeeSearch() {
  const [searchField, setSearchField] = useState("");
  const [empolyeeSearch, setEmpolyeeSearch] = useState([]);
  const [colors, setColors] = useState(false);
  useEffect(() => {
    getList();

  }, []);
  function getList() {
    EmployeeSearchservice.getEmplyeesearch()
      .then(res => setEmpolyeeSearch(res))
      .catch(err => console.error(err));
  }

  const names = empolyeeSearch.map((d) => {
    return d.username
  })
  const result = empolyeeSearch.filter((user) => user.username === searchField)

  const color = () => {
    setColors("blue")
  }
  const colorLight = () => {
    setColors("")
  }
  return (
    <> 
    <Grid
      container
      direction="column"
      justifyContent="center"
      alignItems="center"
      style={{backgroundColor:`${colors}`}}
    >
      <Autocomplete
        disablePortal
        options={names}
        onChange={(event, value) => setSearchField(value)}
        sx={{ width: 300, position: "relative", top: "20px" }}
        renderInput={(params) => <TextField   {...params} label="Search " />}

      />
      {searchField === "" ? "" : <div className={classes.cards}>
        {result.map((re) => {
          return (<>
            {searchField === "" ? "" : <>
              < p style={{ display: "block" }}>Employee ID<span style={{ position: "relative", left: "220px" }}>{re.id}</span> </p>
              <p style={{ display: "block" }}>Name <span style={{ position: "relative", left: "260px" }}>{re.username}</span> </p>
              <p style={{ display: "block" }}>Blood Group:<span style={{ position: "relative", left: "220px" }}>{re.blood_group}</span> </p>
              <p style={{ display: "block" }}> Reporting Manager<span style={{ position: "relative", left: "180px" }}>{re.reports_to}</span>  </p>
              <p style={{ display: "block" }}>Location<span style={{ position: "relative", left: "240px" }}>{"India"}</span> </p>
              <p style={{ display: "block" }}>Employee Email<span style={{ position: "relative", left: "180px" }}>{re.email}</span> </p>
              <p style={{ display: "block" }}>Contact No <span style={{ position: "relative", left: "160px" }}>{re.contact_number}</span> </p>  </>}
          </>)
        })}
      </div>}
    </Grid>
    <button onClick={color}>Dark</button>
    <button onClick={colorLight}>Light</button>
    </>
  );
}
export default EmpolyeeSearch;
