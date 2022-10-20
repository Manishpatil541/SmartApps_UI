import React, { useState, useEffect } from "react";
import EmployeeSearchService from "./EmployeeSearchService";
import { Select, Typography, Box, TextField } from "@mui/material";
 
const EmployeeSearchservice = new EmployeeSearchService();
function EmpolyeeSearch() {
  const [searchField, setSearchField] = useState("");
  const [query, setQuery] = useState("");
  const [EmpolyeeSearch, setEmpolyeeSearch] = useState([]);
  const [filteredData, setfilteredData] = useState([]);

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

  return (
    <div style={{ marginTop: "100px" }}>
      <h1>Employee Search</h1>

      
      <TextField label="search employee" onChange={handleChange} />

      {EmpolyeeSearch.map(forgotswipe => {
        if (searchField === forgotswipe.username) {
          return (
            <>
              <Box
                style={{
                  position: "relative",
                  top: "140px",
                  backgroundColor: "#f2f2f2"
                }}
              >
                <p style={{ display: "block" }}>Employee ID:{forgotswipe.id}</p>
                <p style={{ display: "block" }}>Name:{forgotswipe.username}</p>
                <p style={{ display: "block" }}>
                  Blood Group:{forgotswipe.blood_group}
                </p>
                <p style={{ display: "block" }}>
                  Reporting Manager:{forgotswipe.reports_to}
                </p>
                <p style={{ display: "block" }}>Location:{"India"}</p>
                <p style={{ display: "block" }}>
                  Employee Email:{forgotswipe.email}
                </p>
                <p style={{ display: "block" }}>
                  Contact No:{forgotswipe.email}
                </p>
              </Box>
            </>
          );
        }
      })}
       <button >
        <span  >Submit</span>
        <i class="ri-check-line icon"></i>
      </button>

    </div>
  );
}
export default EmpolyeeSearch;
