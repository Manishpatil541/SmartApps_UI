import React, { useState, useEffect, useRef } from "react";
import EmployeeSearchService from "./EmployeeSearchService";
import { Select, Typography, Box, TextField, IconButton, Autocomplete } from "@mui/material";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import classes from "./Employee.module.css";
 

const EmployeeSearchservice = new EmployeeSearchService();
function EmpolyeeSearch() {
  const [searchField, setSearchField] = useState("");
  const [empolyeeSearch, setEmpolyeeSearch] = useState([]);

  useEffect(() => {
    getList();

  }, []);
  function getList() {
    EmployeeSearchservice.getEmplyeesearch()
      .then(res => setEmpolyeeSearch(res))
      .catch(err => console.error(err));
  }

  const handleChange = e => {
    setSearchField(e.target.value);
  };
  const result = empolyeeSearch.filter((user) => user.username.startsWith(searchField) || user.id == searchField)
 
  return (

    <div style={{position:"absolute",top:"80px", left:"100px"}}>
      <h1>Employee Search</h1>
      <TextField label="search" onChange={handleChange} value={searchField} autoFocus={true} />
      <IconButton
        style={{ position: "relative", right: "40px", top: "10px" }}
        onClick={() => setSearchField("")}
      >
        <HighlightOffIcon color="error" />

      </IconButton>
      
 {result.length===0?<p style={{color:"red",position:"absolute",top:"120px"}}>please enter the valid Name or ID</p>:''}

      {searchField === "" ? "" : <div className={classes.card}>
        {result.map((re) => {
          return (<>
            {searchField === "" ? "" : <>
              < p style={{ display: "block" }}>Employee ID<span style={{ position: "relative", left: "220px" }}>{re.id}</span> </p>
              <p style={{ display: "block" }}>Name <span style={{ position: "relative", left: "260px" }}>{re.username}</span> </p>
              <p style={{ display: "block" }}>Blood Group:<span style={{ position: "relative", left: "120px" }}>{re.blood_group}</span> </p>
              <p style={{ display: "block" }}> Reporting Manager<span style={{ position: "relative", left: "180px" }}>{re.reports_to}</span>  </p>
              <p style={{ display: "block" }}>Location<span style={{ position: "relative", left: "240px" }}>{"India"}</span> </p>
              <p style={{ display: "block" }}>Employee Email<span style={{ position: "relative", left: "180px" }}>{re.email}</span> </p>
              <p style={{ display: "block" }}>Contact No <span style={{ position: "relative", left: "160px" }}></span> </p>  </>}
          </>)
        })}
      </div>}

        
    </div>
  );
}
export default EmpolyeeSearch;
