import React, { useState, useEffect, useRef } from "react";
import EmployeeSearchService from "./EmployeeSearchService";
import { Select, Typography, Box, TextField, IconButton } from "@mui/material";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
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

  const result = empolyeeSearch.filter((user) => user.username.startsWith(searchField))
  return (
    
      <div  style={{position:"relative",bottom:"140px"}}>
        <h1>Employee Search</h1>
        <TextField label="search" onChange={handleChange} value={searchField} autoFocus={true} />
        <IconButton
          style={{ position: "relative", right: "40px", top: "10px" }}
          onClick={() => setSearchField("")}
        >
          <HighlightOffIcon color="error" />

        </IconButton>

        <Box
          style={{
            position: "relative",
            top: "140px",
            backgroundColor: "#f2f2f2"
          }}
        >
          {result.map((re) => {
            return (<>
              {searchField === "" ? "" : <>
                < p style={{ display: "block" }}>Employee ID:{re.id}</p>
                <p style={{ display: "block" }}>Name: {re.username}</p>
                <p style={{ display: "block" }}>Blood Group:{re.blood_group}</p>
                <p style={{ display: "block" }}> Reporting Manager:{re.reports_to} </p>
                <p style={{ display: "block" }}>Location:{"India"}</p>
                <p style={{ display: "block" }}>Employee Email:{re.email}</p>
                <p style={{ display: "block" }}>Contact No  </p>  </>}
            </>)
          })}
        </Box>
      </div>
   );
}
export default EmpolyeeSearch;
