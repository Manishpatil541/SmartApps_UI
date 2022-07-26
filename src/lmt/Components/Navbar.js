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
  const [leaveapplication,setLeaveapplication]=useState(true)
  const [compoff,setCompoff]=useState(true)
  const [forgot,setForgot]=useState(true)
  const [manager,setManager]=useState(true)
  const [m_leaves,setM_leaves]=useState(true)
  const [m_compoff,setM_Compoff]=useState(true)
  const [m_forgotswipe,setM_forgotswipe]=useState(true)
  console.log(forgot)
  
  return ( 
      <div >
         <ButtonAppBar/> 
    <Card  style={{width:"320px",height:"100vh",backgroundColor:"#FFFFFF"}}> 
      
   <Typography sx={{fontSize:"20px",marginLeft:"40px",fontWeight:"bold"}}>LMT</Typography>
        
    <Button variant="Outlined" style={{position:"relative",left:"20px"}}>Employee</Button>  
      <PlayArrowIcon onClick={()=>setEnable(!enable )} style={{position:"relative",right:"100px",fontSize:"18px"}}>/> </PlayArrowIcon>
    {enable== true?
    (
      <div>  
     <Button variant="Outlined" style={{position:"relative",left:"20px"}}>Leaves</Button> 
     <PlayArrowIcon onClick={()=>setLeaves(!leaves )} style={{position:"relative",right:"80px",fontSize:"18px"}}>/> </PlayArrowIcon>
     {leaves== true? (
       <div>
 
     <Button variant="Outlined"  style={{position:"relative",left:"20px"}}>Leaves Application</Button>  
      
     <PlayArrowIcon onClick={()=>setLeaveapplication(!leaveapplication )} style={{position:"relative",right:"178px",fontSize:"18px"}}>/> </PlayArrowIcon>
   
     
     {leaveapplication== true? (
   

   <Stack style={{ }}> 
     <Button variant="Outlined"><Link href="fullday" style={{color:"black" ,marginRight:"140px"}}> Full Day</Link></Button>
     <Button variant="Outlined"><Link href="" style={{color:"black" ,marginRight:"140px"}}> Half day</Link></Button> 
     
     </Stack>  ):''}
   
  <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"38px"}}> Leave Availability</Link></Button>
     </div>):''}
 
   
  <div>
     <Button variant="Outlined" style={{position:"relative",left:"20px"}}>Compoff</Button>  
      <PlayArrowIcon onClick={()=>setCompoff(!compoff )} style={{position:"relative",right:"100px",fontSize:"18px"}}>/> </PlayArrowIcon>
  
   {compoff== true?
   ( <Stack  >
     <Button variant="Outlined"><Link href="applycompoff" style={{color:"black",marginRight:"100px"}}>Apply compoff</Link></Button>
     <Button variant="Outlined"><Link href="" style={{color:"black",marginRight:"100px"}}>Avail compoff</Link></Button>
     <Button variant="Outlined"><Link href="" style={{color:"black",marginRight:"50px"}}>Compoff Availability</Link></Button>

   </Stack>):''}
</div>

     <Button variant="Outlined" style={{position:"relative",left:"20px"}} >ForgotSwipe</Button> 
     <PlayArrowIcon onClick={()=>setForgot(!forgot)} style={{position:"relative",right:"130px",fontSize:"18px"}}>/> </PlayArrowIcon>
   
   {forgot== true?(
     
     <Stack style={{marginRight:"100px"}}>
     <Button variant="Outlined"><Link href="inTime" style={{color:"black",marginRight:"60px"}}>In time</Link></Button>
     <Button variant="Outlined"><Link href="outtime" style={{color:"black",marginRight:"60px" }}>Out time</Link></Button>
     <Button variant="Outlined"><Link href="inout" style={{color:"black",marginRight:"40px" }}>In out time</Link></Button>
     <Button variant="Outlined"><Link href="odd" style={{color:"black" ,position:"relative",right:"42px"}}>ODD</Link></Button>  
   </Stack>):''}
     
     <Stack> 
     <Button variant="Outlined" style={{position:"relative",right:"82px "}}>Timesheet</Button> 
        <Button variant="Outlined"style={{position:"relative",right:"82px "}}> Holidays</Button>   
        </Stack>
       </div> 
 
    ):''}
    
      <div> 
    <Button variant="Outlined" style={{position:"relative",left:"20px" }}>Manager</Button>  
      <PlayArrowIcon onClick={()=>setManager(!manager )} style={{position:"relative",right:"100px ",fontSize:"18px"}}>/> </PlayArrowIcon>
  
 {manager===true?
  (
    <div> 
<Button variant="Outlined" style={{color:"black",position:"relative",left:"20px"}}>Employee_Leaves</Button>
<PlayArrowIcon onClick={()=>setM_leaves(!m_leaves )} style={{position:"relative",right:"160px  ",fontSize:"18px"}}>/> </PlayArrowIcon>
{m_leaves===true?(
  <Stack>
  <Button variant="Outlined"><Link href="outtime" style={{color:"black" ,marginRight:"20px"}}>Employee Leave Approval</Link></Button>
  <Button variant="Outlined"><Link href="inout" style={{color:"black" ,marginRight:"40px"}}>Employee Leave Report</Link></Button>
  <Button variant="Outlined"><Link href="odd" style={{color:"black",marginRight:"30px" }}>Employee Leave balanace</Link></Button>
</Stack>):''}
    
     <Button variant="Outlined" style={{color:"black",position:"relative",left:"20px"}}>Employee_Compoff </Button>
     <PlayArrowIcon onClick={()=>setM_Compoff(!m_compoff )} style={{position:"relative",right:"180px  ",fontSize:"18px"}}>/> </PlayArrowIcon>
{m_compoff===true?(
  <Stack>
  <Button variant="Outlined"><Link href="mcompoffapproval " style={{color:"black"  ,marginRight:"20px"}}>Employee Compoff Approval</Link></Button>
  <Button variant="Outlined"><Link href=" " style={{color:"black" ,marginLeft:" 18px" }}>Employee compoff  leave Approval</Link></Button>
 
</Stack>):''}
     <Button variant="Outlined"><Link href="mforgotSwipe" style={{color:"black",position:"relative",left:"20px" }}>Employee_ForgotSwipe</Link></Button>
  
     <Button variant="Outlined"><Link href=" " style={{color:"black",position:"relative",left:"20px" }}>Employee_Timesheet</Link></Button>  
   

     </div> ):''}
      </div>
   
    </Card>
    
       </div>
  );
}



