import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import ButtonAppBar from './Appbar'
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import Stack from '@mui/material/Stack'
import Paper from "@mui/material/Paper";
import ExpandCircleDownIcon from '@mui/icons-material/ExpandCircleDown';
import { useNavigate } from "react-router-dom";
export default function Navbar() {
  const navigate = useNavigate();
  const [enable, setEnable] = useState(true)
  const [leaves, setLeaves] = useState(true)
  const [leaveapplication, setLeaveapplication] = useState(true)
  const [compoff, setCompoff] = useState(true)
  const [forgot, setForgot] = useState(true)
  const [manager, setManager] = useState(true)
  const [m_leaves, setM_leaves] = useState(true)
  const [m_compoff, setM_Compoff] = useState(true)
  const [m_forgotswipe, setM_forgotswipe] = useState(true)

 
  return (
    <div>
      <ButtonAppBar />

      <Card style={{ width: "320px", height: "100vh", backgroundColor: "#FFFFFF", overflowY: "scroll", boxShadow: "5px 10px 18px #888888" }} >

        <Typography sx={{ fontSize: "20px", marginLeft: "40px", fontWeight: "bold" }}>LMT</Typography>


        <Button variant="Outlined" style={{ position: "relative", left: "20px", fontWeight: "bold" }}>Employee</Button>
        {enable === false ? <PlayArrowIcon onClick={() => setEnable(!enable)} style={{ position: "relative", right: "100px", fontSize: "18px" }}> </PlayArrowIcon> : <ExpandCircleDownIcon style={{ position: "relative", right: "100px", fontSize: "18px" }} onClick={() => setEnable(!enable)} ></ExpandCircleDownIcon>}
        {enable == true ?
          (

            <Stack style={{ position: "relative", right: "40px " }}>
              <Button variant="Outlined" onClick= {()=>navigate("/lmt/CreateLeaves")}>  Leaves</Button>
              <Button variant="Outlined" ><Link>Compoff</Link></Button>
              <Button variant="Outlined" onClick= {()=>navigate("/lmt/Swipe")}> ForgotSwipe</Button>
              <Button variant="Outlined"  > Timesheet</Button>
              <Button variant="Outlined" ><Link> Holidays</Link></Button>
            </Stack>

            //  <Button variant="Outlined" style={{position:"relative",left:"40px",fontWeight:"bold"}}>Compoff</Button>  
            //  <Button variant="Outlined" style={{position:"relative",left:"40px",fontWeight:"bold"}} >ForgotSwipe</Button> 
            //  <Button variant="Outlined" style={{position:"relative",right:"66px ",fontWeight:"bold"}}>Timesheet</Button> 
            // <Button variant="Outlined"style={{position:"relative",right:"66px ",fontWeight:"bold"}}> Holidays</Button>   



          ) : ''}

        {/* <div> 
    <Button variant="Outlined" style={{position:"relative",left:"20px" ,fontWeight:"bold"}}>Manager</Button>  
      <PlayArrowIcon onClick={()=>setManager(!manager )} style={{position:"relative",right:"100px ",fontSize:"18px"}}>/> </PlayArrowIcon>
  
 {manager===true?
  (
    <div> 
<Button variant="Outlined" style={{color:"black",position:"relative",left:"40px",fontWeight:"bold"}}>Employee_Leaves</Button>
<PlayArrowIcon onClick={()=>setM_leaves(!m_leaves )} style={{position:"relative",right:"140px  ",fontSize:"18px"}}>/> </PlayArrowIcon>
{m_leaves===true?(
  <Stack>
  <Button variant="Outlined"><Link href="outtime" style={{color:"black" ,marginRight:"20px",textDecoration:"none"}}>Employee Leave Approval</Link></Button>
  <Button variant="Outlined"><Link href="inout" style={{color:"black" ,marginRight:"40px",textDecoration:"none"}}>Employee Leave Report</Link></Button>
  <Button variant="Outlined"><Link href="odd" style={{color:"black",marginRight:"30px" ,textDecoration:"none"}}>Employee Leave balanace</Link></Button>
</Stack>):''}
    
     <Button variant="Outlined" style={{color:"black",position:"relative",left:"40px",fontWeight:"bold"}}>Employee_Compoff </Button>
     <PlayArrowIcon onClick={()=>setM_Compoff(!m_compoff )} style={{position:"relative",right:"156px  ",fontSize:"18px"}}>/> </PlayArrowIcon>
{m_compoff===true?(
  <Stack>
  <Button variant="Outlined"><Link href="/lmt/mcompoffapproval " style={{color:"black"  , textDecoration:"none"}}>Employee Compoff Approval</Link></Button>
  <Button variant="Outlined"><Link href="/lmt/Mcompoffleaveapprovals " style={{color:"black" , textDecoration:"none" }}>Employee compoff  leave Approval</Link></Button>
  <Button variant="Outlined"><Link href="/lmt/Mcompoffleavereport " style={{color:"black" , textDecoration:"none" }}>Employee compoff  leave Reports</Link></Button>
 
</Stack>):''}
     <Button variant="Outlined"><Link href="/lmt/mforgotSwipe" style={{color:"black",position:"relative",left:"20px",textDecoration:"none" ,fontWeight:"bold"}}>Employee_ForgotSwipe</Link></Button>
  
     <Button variant="Outlined"><Link href=" " style={{color:"black",position:"relative",left:"20px" ,textDecoration:"none",fontWeight:"bold"}}>Employee_Timesheet</Link></Button>  
   

     </div> ):''}
      </div> */}

      </Card>

    </div>
  );
}



