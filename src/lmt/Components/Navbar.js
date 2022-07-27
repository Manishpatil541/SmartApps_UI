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
export default function Navbar() {
  const [enable,setEnable]=useState(true )
  const [leaves,setLeaves]=useState(true)
  const [fullday,setFullday]=useState(true)
  const [leaveapplication,setLeaveapplication]=useState(true)
  const [compoff,setCompoff]=useState(true)
  const [forgot,setForgot]=useState(true)
  const [manager,setManager]=useState(true)
  const [m_leaves,setM_leaves]=useState(true)
  const [m_compoff,setM_Compoff]=useState(true)
  const [m_forgotswipe,setM_forgotswipe]=useState(true)
  console.log(forgot)
  
  return ( 
      <div style={{height:"936px"}}>
         <ButtonAppBar/> 
    <Card  style={{width:"320px",height:"100vh",backgroundColor:"#FFFFFF",boxShadow:"5px 10px 18px #888888"}}> 
      
   <Typography sx={{fontSize:"20px",marginLeft:"40px",fontWeight:"bold"}}>LMT</Typography>
        
        <div className="c1">

    <Button variant="Outlined" style={{position:"relative",left:"20px",fontWeight:"bold"}}>Employee</Button>  
      <PlayArrowIcon onClick={()=>setEnable(!enable )} style={{position:"relative",right:"100px",fontSize:"18px"}}>/> </PlayArrowIcon>
    {enable== true?
    (
      <div>  
     <Button variant="Outlined" style={{position:"relative",left:"40px",fontWeight:"bold"}}>Leaves</Button> 
     <PlayArrowIcon onClick={()=>setLeaves(!leaves )} style={{position:"relative",right:"60px",fontSize:"18px"}}>/> </PlayArrowIcon>
     {leaves== true? (
       <div>
 
     <Button variant="Outlined"  style={{position:"relative",left:"60px",fontWeight:"bold"}}>Leaves Application</Button>  
      
     <PlayArrowIcon onClick={()=>setLeaveapplication(!leaveapplication )} style={{position:"relative",right:"135px",fontSize:"18px"}}>/> </PlayArrowIcon>
   
     
     {leaveapplication== true? (
   

   <Stack > 
     <Button variant="Outlined"><Link href="fullday" style={{color:"black" ,marginRight:"100px",textDecoration:"none"}} > Full Day</Link></Button>
     <Button variant="Outlined"><Link href="halfday" style={{color:"black" ,marginRight:"100px",textDecoration:"none"}}> Half day</Link></Button> 
     
     </Stack>  ):''}
   
  <Button variant="Outlined"><Link href="leaveavailability" style={{color:"black",marginLeft:"18px",textDecoration:"none",fontWeight:"bold"}}> Leave Availability</Link></Button>
     </div>):''}
 
   
  <div>
     <Button variant="Outlined" style={{position:"relative",left:"40px",fontWeight:"bold"}}>Compoff</Button>  
      <PlayArrowIcon onClick={()=>setCompoff(!compoff )} style={{position:"relative",right:"76px",fontSize:"18px"}}>/> </PlayArrowIcon>
  
   {compoff== true?
   ( <Stack  >
     <Button variant="Outlined"><Link href="compoffapply" style={{color:"black",marginRight:"100px",textDecoration:"none"}}>Apply compoff</Link></Button>
     <Button variant="Outlined"><Link href="availcompoff" style={{color:"black",marginRight:"100px",textDecoration:"none"}}>Avail compoff</Link></Button>
     <Button variant="Outlined"><Link href="compoffavailability" style={{color:"black",marginRight:"50px",textDecoration:"none"}}>Compoff Availability</Link></Button>

   </Stack>):''}
</div>

     <Button variant="Outlined" style={{position:"relative",left:"40px",fontWeight:"bold"}} >ForgotSwipe</Button> 
     <PlayArrowIcon onClick={()=>setForgot(!forgot)} style={{position:"relative",right:"110px",fontSize:"18px"}}>/> </PlayArrowIcon>
   
   {forgot== true?(
     
     <Stack style={{marginRight:"100px"}}>
     <Button variant="Outlined"><Link href="inTime" style={{color:"black",marginRight:"60px",textDecoration:"none"}}>In time</Link></Button>
     <Button variant="Outlined"><Link href="outtime" style={{color:"black",marginRight:"60px",textDecoration:"none" }}>Out time</Link></Button>
     <Button variant="Outlined"><Link href="inout" style={{color:"black",marginRight:"40px",textDecoration:"none" }}>In out time</Link></Button>
     <Button variant="Outlined"><Link href="odd" style={{color:"black" ,position:"relative",right:"42px",textDecoration:"none"}}>ODD</Link></Button>  
   </Stack>):''}
     
     <Stack> 
     <Button variant="Outlined" style={{position:"relative",right:"66px ",fontWeight:"bold"}}>Timesheet</Button> 
        <Button variant="Outlined"style={{position:"relative",right:"66px ",fontWeight:"bold"}}> Holidays</Button>   
        </Stack>
       </div> 
 
    ):''}
    </div>
      <div> 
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
  <Button variant="Outlined"><Link href="mcompoffapproval " style={{color:"black"  ,marginRight:"20px",textDecoration:"none"}}>Employee Compoff Approval</Link></Button>
  <Button variant="Outlined"><Link href="Mcompoffleaveapprovals " style={{color:"black" ,marginLeft:" 18px",textDecoration:"none" }}>Employee compoff  leave Approval</Link></Button>
  <Button variant="Outlined"><Link href="Mcompoffleavereport " style={{color:"black" ,marginLeft:" 18px",textDecoration:"none" }}>Employee compoff  leave Reports</Link></Button>
 
</Stack>):''}
     <Button variant="Outlined"><Link href="mforgotSwipe" style={{color:"black",position:"relative",left:"20px",textDecoration:"none" ,fontWeight:"bold"}}>Employee_ForgotSwipe</Link></Button>
  
     <Button variant="Outlined"><Link href=" " style={{color:"black",position:"relative",left:"20px" ,textDecoration:"none",fontWeight:"bold"}}>Employee_Timesheet</Link></Button>  
   

     </div> ):''}
      </div>
   
    </Card>
       </div>
  );
}



