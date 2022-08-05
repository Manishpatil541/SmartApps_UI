import React, { useState } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import RemoveIcon from "@mui/icons-material/Remove";
import ButtonAppBar from "../Components/Appbar";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import { useNavigate } from "react-router-dom";
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import Container from '@mui/material/Container';


export default function VerticalTabs() {

const navigate = useNavigate();


  const [enable, setEnable] = useState(true);
  const [leaves, setLeaves] = useState(true);
  const [fullday, setFullday] = useState(true);
  const [leaveapplication, setLeaveapplication] = useState(true);
  const [compoff, setCompoff] = useState(true);
  const [forgot, setForgot] = useState(true);
  const [manager, setManager] = useState(true);
  const [eleaves, seteleaves] = useState(true);
  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
  }));
  return (
     
       <Grid container >
       <Grid item xs={12 } >
        <ButtonAppBar   /> 
        </Grid>
        <Grid item xs={4}>
        <Card
        sx={{
          width: "270px",
          height: "auto",
          border: "2px solid #f3e5f5",
        
      
        }}
      >
        <Typography
          sx={{ fontSize: "20px", marginLeft: "40px", fontWeight: "bold" }}
        >
          LMT
        </Typography>

        <Button
          variant="Outlined"
          onClick={() => setEnable(!enable)}
          sx={{ fontWeight: "600" }}
          className="side"
        >
          {enable == true ? <ArrowDropDownIcon /> : <ArrowRightIcon />} Employee
        </Button>
        {enable == true ? (
          <div>
            <Button     onClick={() => navigate("/lmt/createleaves" )}         variant="Outlined"   style={{position:"relative",width:"180px",right:"10px"}}>leaves </Button>

            <Button variant="Outlined"   onClick={() => navigate("/lmt/applycompoff" )}  style={{position:"relative",width:"180px",right:"5px"}} > Compoff </Button>

            <Button variant="Outlined" onClick={() => navigate("/lmt/Swipe" )}  style={{position:"relative",width:"180px",left:"15px"}}> Forgot swipe </Button>

            <Button variant="Outlined" onClick={()=> navigate("/lmt/timesheet ")} style={{position:"relative",width:"180px"}}>Timesheet</Button>

            <Button variant="Outlined" onClick={()=> navigate("/lmt/SimpleMediaQuery")} style={{position:"relative",width:"180px",right:"10px"}}> Holiday</Button>
          </div>
        ) : (
          ""
        )}

        <Button
          variant="Outlined"
          onClick={() => setManager(!manager)}
          sx={{ fontWeight: "600" }}
        >
          {manager == true ? <ArrowDropDownIcon /> : <ArrowRightIcon />} Manager
        </Button>
        {manager == true ? (
          <div>
              <Button variant="Outlined" onClick={()=> navigate("/lmt/leaveapproval  ")}  style={{position:"relative",width:"180px",left:"20px"}}>Employee Leaves</Button>

            <Button variant="Outlined"    onClick={() => navigate("/lmt/ManagerCompoff" )}   style={{position:"relative",left:"23px"}}>Employee compoff</Button>

            <Button variant="Outlined" onClick={()=> navigate("/lmt/Employeetimesheet  ")}  style={{position:"relative",left:"23px"}}>Employee Timesheet</Button>

            <Button variant="Outlined"  onClick={() => navigate("/lmt/ManagerForgotSwipe" )} style={{position:"relative",left:"20px"}}>Employee swipe data</Button>
          </div>
        ) :''}
      </Card>
        </Grid>
      
      

 
       
       
    </Grid>
    
  );      
}
