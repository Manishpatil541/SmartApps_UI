import React from 'react'
import { Select,  Typography } from "@mui/material";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";
import Card from "@mui/material/Card";
import FormControl from "@mui/material/FormControl"
 
import axios from "../../axiosInstance";
import LeaveService from "../lmtservices";
import Fuse from "fuse.js";
import   { useState } from 'react';
import { func } from 'prop-types';
const leaveService = new LeaveService();
function EmpolyeeSearch(details)
{
  const [searchField, setSearchField] = useState("");
  const [query, setQuery] = React.useState("");
  const [EmpolyeeSearch, setEmpolyeeSearch] = React.useState([]);
  const [filteredData, setfilteredData] = React.useState([]);
  React.useEffect(() => {
    getList();
  }, []);
  function getList() {
      leaveService
    .getEmplyeesearch("api/employee_search/")
    .then((res) => setEmpolyeeSearch(res))
    .catch((err) => console.error(err));
  } 

  console.log("searchField",searchField);
  const handleChange = e => {
    setSearchField(e.target.value);
  };
 
   
 
   
    return(
    <div style={{marginTop:"100px"}}> 

 
   
 <TextField
 label="search employee"
     onChange = {handleChange}
 />
  
 
{EmpolyeeSearch.map((forgotswipe)=>{
  if(searchField===forgotswipe.username)
     {
       return(
 
       <>
      
      <p style={{display:"block"}}>ID:{forgotswipe.id}</p>
      <p style={{display:"block"}}>NAME:{forgotswipe.username}</p>
      <p style={{display:"block"}}>BLOOD_GROUP:{forgotswipe.blood_group}</p>
      <p style={{display:"block"}}>REPORT_TO:{forgotswipe.reports_to}</p>
      <p style={{display:"block"}}>EMAIL:{forgotswipe.email}</p> </>);
     }
  
       
      
     
 
})}
{EmpolyeeSearch.map((forgotswipe1)=>{
  if(searchField===forgotswipe1.username)
  {
    return(

    <>
   
   <select>
  <option>{forgotswipe1.username} </option>
</select>
<Button style={{position:"fixed"}}>search</Button> </>);
  }
  
})}``

</div>
 
        
    )
}
export default EmpolyeeSearch