import React from 'react'
import { Select, Typography } from "@mui/material";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";
import Card from "@mui/material/Card";
import FormControl from "@mui/material/FormControl"
import axios from "../../axiosInstance";
import LeaveService from "../lmtservices";
import { useState } from 'react';


const leaveService = new LeaveService();
function EmpolyeeSearch() {
  const [searchField, setSearchField] = useState("");
  const [query, setQuery] = React.useState("");
  const [EmpolyeeSearch, setEmpolyeeSearch] = React.useState([]);
  const [filteredData, setfilteredData] = React.useState([]);

  const [car, setCar] = useState({
    brand: "Ford",
    model: "Mustang",
    year: "1964",
    color: "red"
  });
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
   setTodos((p)=>[...p,"fdfd"]);
  }
  console.log(car)
  React.useEffect(() => {
    getList();
  }, []);
  function getList() {
    leaveService
      .getEmplyeesearch("api/employee_search/")
      .then((res) => setEmpolyeeSearch(res))
      .catch((err) => console.error(err));
  }


  const handleChange = e => {
    setSearchField(e.target.value);
  };

  const call = () => {

    setCar(p => {
      return { ...p, color: "green" }
    })
  }


  return (

    <div style={{ marginTop: "100px" }}>
      <button onClick={call}>ok</button>
      <button onClick={addTodo}>Add Todo</button>
      <h1>{todos}</h1>
      <h1>Employee Search</h1>

      <TextField
        label="search employee"
        onChange={handleChange}
      />

      {EmpolyeeSearch.map((forgotswipe) => {
        if (searchField === forgotswipe.username) {
          return (
            <>
              <Box style={{ position: "relative", top: "140px", backgroundColor: "#f2f2f2" }}>
                <p style={{ display: "block" }}>Employee ID:{forgotswipe.id}</p>
                <p style={{ display: "block" }}>Name:{forgotswipe.username}</p>
                <p style={{ display: "block" }}>Blood Group:{forgotswipe.blood_group}</p>
                <p style={{ display: "block" }}>Reporting Manager:{forgotswipe.reports_to}</p>
                <p style={{ display: "block" }}>Location:{"India"}</p>
                <p style={{ display: "block" }}>Employee Email:{forgotswipe.email}</p>
                <p style={{ display: "block" }}>Contact  No:{forgotswipe.email}</p>
              </Box> 
              </>);
        }


      })}


    </div>
  );


}
export default EmpolyeeSearch
 