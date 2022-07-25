import React, { useState } from 'react'
 
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import RemoveIcon from '@mui/icons-material/Remove';
import ButtonAppBar from './Appbar'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';


  
export default function Navbar() {
  const [enable,setEnable]=useState(true )
  const [leaves,setLeaves]=useState(true)
  const [leaveapplication,setLeaveapplication]=useState(true)
  const [compoff,setCompoff]=useState(true)
  const [forgot,setForgot]=useState(true)
   
  
  return (
      <div  >
         <ButtonAppBar/> 
    <Card  style={{width:"240px",height:"auto",backgroundColor:"#e5e5ea"}}> 
      
   <Typography sx={{fontSize:"20px",marginLeft:"40px",fontWeight:"bold"}}>LMT</Typography>
        
    <Button variant="Outlined" onClick={()=>setEnable(!enable )}>
      {enable== true?<KeyboardArrowUpIcon/>:<KeyboardArrowDownIcon/>} Employee</Button> 
    {enable== true?
    (
      <div>
     <Button variant="Outlined" onClick={()=>setLeaves(!leaves )}
    style={{width:"170px"}}>{leaves== true?<KeyboardArrowUpIcon/>:<KeyboardArrowDownIcon/>} Leaves</Button> 
     {leaves== true? (
       <div>
       <div className="row" style={{width:"220px",marginLeft:"40px"}}>

     <Button variant="Outlined" onClick={()=>setLeaveapplication(!leaveapplication )}>
       {leaveapplication== true?<KeyboardArrowUpIcon/>:<KeyboardArrowDownIcon/>}  Leaves Application</Button> 
     
     
     {leaveapplication== true? (
   <div>

     <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"30px"}}> Full Day</Link></Button>
     <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"0px"}}> Half day</Link></Button> 
    
     </div>):''}
  </div>
  <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"63px"}}> Leave Availability</Link></Button>
     </div>):''}
 
 <div className="column">
   <div className="row" style={{width:"180px"}}>
     
   <Button variant="Outlined"  onClick={()=>setCompoff(!compoff)}>
   {compoff== true?<KeyboardArrowDownIcon/>:<KeyboardArrowDownIcon/>}Compoff</Button>
   {compoff== true?
   ( <div>
     <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"40px",width:"180px"}}>Apply compoff</Link></Button>
     <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"40px",width:"180px"}}>Avail compoff</Link></Button>
     <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"40px",width:"180px"}}>Compoff Availability</Link></Button>

   </div>):''}


     <Button variant="Outlined"  onClick={()=>setForgot(!forgot)}>
   {forgot== true?<KeyboardArrowDownIcon/>:<KeyboardArrowDownIcon/>}ForgotSwipe</Button>
   {forgot== true?(
     <div>
     <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"40px",width:"120px"}}>In time</Link></Button>
     <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"40px",width:"120px"}}>Out time</Link></Button>
     <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"40px",width:"120px"}}>In out time</Link></Button>
     <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"40px",width:"120px"}}>ODD</Link></Button>  
   </div>):''}
     
     <Button variant="Outlined">Timesheet</Button>  
     <Button variant="Outlined">Holidays</Button> 
     </div> 
     </div>
     </div> 
 
     
    ):''}
    

     
    
    </Card>
    
       </div>
  );
}

      
    
 