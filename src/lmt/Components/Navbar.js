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
const bull = (
    <Box
      component="span"
      sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
    >
      •
    </Box>
  );
  
export default function Navbar() {
  const [enable,setEnable]=useState(true )
  const [leaves,setLeaves]=useState(true)
  const [leaveapplication,setLeaveapplication]=useState(true)
   
  
  return (
      <div  >
         <ButtonAppBar/> 
    <Card  style={{width:"240px",height:"auto",backgroundColor:"#FFFFFF"}}> 
      
   <Typography sx={{fontSize:"20px",marginLeft:"40px",fontWeight:"bold"}}>LMT</Typography>
        
    <Button           variant="Outlined" onClick={()=>setEnable(!enable )}>{enable== true?<KeyboardArrowUpIcon/>:<KeyboardArrowDownIcon/>} Employee</Button> 
    {enable== true?
    (
      <div>

     
     <Button variant="Outlined" onClick={()=>setLeaves(!leaves )}  style={{width:"170px"}}>{leaves== true?<KeyboardArrowUpIcon/>:<KeyboardArrowDownIcon/>} Leaves</Button> 
     {leaves== true? (
       <div>

<Button variant="contained" onClick={()=>setLeaveapplication(!leaveapplication )}  style={{width:"170px"}}><KeyboardArrowDownIcon/>
Leave application</Button> 
</div>):''}
{leaveapplication== true? (
       
     <div>
       <div className="row" style={{width:"180px",marginLeft:"40px"}}>

     <Button variant="Outlined" onClick={()=>setLeaveapplication(!leaveapplication )} >{leaveapplication== true?<KeyboardArrowUpIcon/>:<KeyboardArrowDownIcon/>}  Leaves Application</Button> 
     <Button variant="Outlined"><Link href="/lmt/createLeaves" style={{color:"black"}}> Leave Availability</Link></Button>
     
     {leaveapplication== true? (
   <div>

     <Button variant="Outlined"><Link href="/lmt/createLeaves" style={{color:"black"}}> Full Day</Link></Button>
     <Button variant="Outlined"><Link href="/lmt/createLeaves" style={{color:"black"}}> Half day</Link></Button> 
    
     </div>):''}
  </div>
     </div>):''}
 
 <div className="column">
   <div className="row" style={{width:"180px"}}>
     
      
     <Button variant="Outlined"  ><KeyboardArrowDownIcon/>ForgotSwipe</Button>
     <Button variant="Outlined" ><KeyboardArrowDownIcon/>Compoff</Button>

      
     <Button variant="Outlined">Timesheet</Button>  
     <Button variant="Outlined">Holidays</Button> 
     </div> 
     </div>
     </div> 
 
     
    ):console.log("b")
    }

     
    
    </Card>
    
       </div>
  );
}

      
    
 