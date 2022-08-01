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
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
 
import Paper from "@mui/material/Paper";
export default function Navbar() {
  const [enable,setEnable]=useState(true )
  const [leaves,setLeaves]=useState(true)
  const [leaveapplication,setLeaveapplication]=useState(true)
  const [compoff,setCompoff]=useState(true)
  const [forgot,setForgot]=useState(true)
  const [manager,setManager]=useState(true)
  const [m_leaves,setM_leaves]=useState(true)
  const [m_compoff,setM_Compoff]=useState(true)
  const [m_forgotswipe,setM_forgotswipe]=useState(true)
  console.log(forgot)
  
  return ( 
      <div>
          
         <ButtonAppBar/> 
    <Card  style={{width:"320px",height:"100vh",backgroundColor:"#FFFFFF",overflowY:"scroll", boxShadow: "5px 10px 18px #888888"}} > 
      
   <Typography sx={{fontSize:"20px",marginLeft:"40px",fontWeight:"bold"}}>LMT</Typography>
        
        <div>
          
        </div>
    <Button variant="Outlined" onClick={()=>setEnable(!enable )} style={{position:"relative",left:"20px",fontWeight:"bold"}}>Employee</Button>  
      <PlayArrowIcon  style={{position:"relative",right:"100px",fontSize:"18px"}}>
      </PlayArrowIcon>
    {enable== true?
    (
      <div>  
     <Button variant="Outlined" style={{position:"relative",left:"40px",fontWeight:"bold"}}>Leaves</Button> 
     <PlayArrowIcon onClick={()=>setLeaves(!leaves )} style={{position:"relative",right:"60px",fontSize:"18px"}}> </PlayArrowIcon>
     {leaves== true? (
       <div>
 
     <Button variant="Outlined"  style={{position:"relative",left:"60px",fontWeight:"bold"}}>Leaves Application</Button>  
      
     <PlayArrowIcon onClick={()=>setLeaveapplication(!leaveapplication )} style={{position:"relative",right:"135px",fontSize:"18px"}}> </PlayArrowIcon>
   
     
     {leaveapplication== true? (
   

   <Stack > 
     <Button variant="Outlined"><Link href="/lmt/fullday" style={{color:"black" , marginRight:"25px", textDecoration:"none"}} > Full Day</Link></Button>
     <Button variant="Outlined"><Link href="/lmt/halfday" style={{color:"black" , marginRight:"25px",textDecoration:"none"}}> Half day</Link></Button> 
     
     </Stack>  ):''}
   
  <Button variant="Outlined"><Link href="/lmt/leaveavailability" style={{color:"black",marginLeft:"60px",textDecoration:"none",fontWeight:"bold"}}> Leave Availability</Link></Button>
     </div>):''}
 
   
  <div>
     <Button variant="Outlined" style={{position:"relative",left:"40px",fontWeight:"bold"}}>Compoff</Button>  
      <PlayArrowIcon onClick={()=>setCompoff(!compoff )} style={{position:"relative",right:"76px",fontSize:"18px"}}> </PlayArrowIcon>
  
   {compoff== true?
   ( <Stack  >
     <Button variant="Outlined"><Link href="/lmt/compoffapply" style={{color:"black",textDecoration:"none"}}>Apply compoff</Link></Button>
     <Button variant="Outlined"><Link href="/lmt/availcompoff" style={{color:"black",textDecoration:"none"}}>Avail compoff</Link></Button>
     <Button variant="Outlined"><Link href="/lmt/compoffavailability" style={{color:"black",marginLeft:"40px", textDecoration:"none"}}>Compoff Availability</Link></Button>

   </Stack>):''}
</div>

     <Button variant="Outlined" style={{position:"relative",left:"40px",fontWeight:"bold"}} >ForgotSwipe</Button> 
     <PlayArrowIcon onClick={()=>setForgot(!forgot)} style={{position:"relative",right:"110px",fontSize:"18px"}}></PlayArrowIcon>
   
   {forgot== true?(
     
     <Stack style={{marginRight:"100px"}}>
     <Button variant="Outlined"><Link href="/lmt/inTime" style={{color:"black" ,marginLeft:"20px",textDecoration:"none"}}>In time</Link></Button>
     <Button variant="Outlined"><Link href="/lmt/outtime" style={{color:"black",marginLeft:"30px", textDecoration:"none" }}>Out time</Link></Button>
     <Button variant="Outlined"><Link href="/lmt/inout" style={{color:"black" ,marginLeft:"50px",textDecoration:"none" }}>In out time</Link></Button>
     <Button variant="Outlined"><Link href="/lmt/odd" style={{color:"black" ,marginLeft:"80px" ,position:"relative",right:"42px",textDecoration:"none"}}>ODD</Link></Button>  
   </Stack>):''}
     
     <Stack> 
     <Button variant="Outlined" style={{position:"relative",right:"66px ",fontWeight:"bold"}}>
       <Link href="/lmt/timesheet" style={{textDecoration:"none",color:"black"}}>Timesheet</Link></Button> 
        <Button variant="Outlined"style={{position:"relative",right:"66px ",fontWeight:"bold"}}>
        <Link href="/lmt/india" style={{textDecoration:"none",color:"black"}}> Holidays</Link></Button>   
        </Stack>
       </div> 
 
    ):''}
    
      <div> 
    <Button variant="Outlined" style={{left:"20px" ,fontWeight:"bold"}}>Manager</Button>  
      <PlayArrowIcon onClick={()=>setManager(!manager )} style={{position:"relative",right:"95px ",fontSize:"18px"}}></PlayArrowIcon>
  
 {manager===true?
  (
    <div> 
<Button variant="Outlined" style={{color:"black",left:"30px",fontWeight:"bold"}}>Employee_Leaves</Button>
<PlayArrowIcon onClick={()=>setM_leaves(!m_leaves )} style={{position:"relative",right:"160px  ",fontSize:"18px"}}></PlayArrowIcon>
{m_leaves===true?(
  <Stack>
  <Button variant="Outlined"><Link href="outtime" style={{color:"black" ,marginLeft:"20px",textDecoration:"none"}}>Employee Leave Approval</Link></Button>
  <Button variant="Outlined"><Link href="inout" style={{color:"black" ,marginLeft:"8px",textDecoration:"none"}}>Employee Leave Report</Link></Button>
  <Button variant="Outlined"><Link href="odd" style={{color:"black",marginLeft:"20px",textDecoration:"none"}}>Employee Leave balanace</Link></Button>
</Stack>):''}
    
     <Button variant="Outlined" style={{color:"black",left:"25px",fontWeight:"bold"}}>Employee_Compoff </Button>
     <PlayArrowIcon onClick={()=>setM_Compoff(!m_compoff )} style={{position:"relative",right:"175px",fontSize:"18px"}}> </PlayArrowIcon>
{m_compoff===true?(
  <Stack>
  <Button variant="Outlined"><Link href="/lmt/mcompoffapproval " style={{color:"black",marginLeft:"25px", textDecoration:"none"}}>Employee Compoff Approval</Link></Button>
  <Button variant="Outlined"><Link href="/lmt/Mcompoffleaveapprovals " style={{color:"black" , textDecoration:"none" }}>Employee compoff  leave Approval</Link></Button>
  <Button variant="Outlined"><Link href="/lmt/Mcompoffleavereport " style={{color:"black" , textDecoration:"none" }}>Employee compoff  leave Reports</Link></Button>
 
</Stack>):''}
     <Button variant="Outlined"><Link href="/lmt/mforgotSwipe" style={{color:"black",position:"relative",left:"20px",textDecoration:"none" ,fontWeight:"bold"}}>Employee_ForgotSwipe</Link></Button>
  
     <Button variant="Outlined"><Link href=" " style={{color:"black",position:"relative",left:"20px" ,textDecoration:"none",fontWeight:"bold"}}>Employee_Timesheet</Link></Button>  
   

     </div> ):''}
      </div>
   
    </Card>
    
       </div>
  );
}



