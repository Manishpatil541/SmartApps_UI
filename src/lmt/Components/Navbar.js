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
const bull = (
    <Box
      component="span"
      sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
    >
      •
    </Box>
  );
  
export default function Navbar() {
  const [enable,setEnable]=useState(true)
  const [leaves,setLeaves]=useState(true)
  const [leaveapplication,setLeaveapplication]=useState(true)
  console.log("before"+leaves)
  console.log("after"+leaves)
  
  return (
      <div>
         <ButtonAppBar/>
    <Card  style={{width:"240px",height:"900px",backgroundColor:"#FFFFFF",}}>
      
   <Typography sx={{fontSize:"20px",marginLeft:"40px",fontWeight:"bold"}}>LMT</Typography>
        
    <Button variant="contained" onClick={()=>setEnable(!enable )}><KeyboardArrowDownIcon/>Employee</Button> 
    {enable== true?
    (
      <div>

     
     <Button variant="contained" onClick={()=>setLeaves(!leaves )}  style={{width:"170px"}}><KeyboardArrowDownIcon/>
       Leaves</Button> 
     {leaves== true? (
       <div>

<Button variant="contained" onClick={()=>setLeaveapplication(!leaveapplication )}  style={{width:"170px"}}><KeyboardArrowDownIcon/>
Leave application</Button> 
</div>):''}
{leaveapplication== true? (
       
     <div>
       <div className="row" style={{width:"180px",marginLeft:"40px"}}>
     <Button variant="contained"  ><RemoveIcon/><Link href="/lmt/Fullday"  style={{color:"white"}}> Full day</Link></Button> 
     
   
     <Button variant="contained"><RemoveIcon/><Link href="/lmt/createLeaves" style={{color:"white"}}> Half Day</Link></Button>
     <Button variant="contained"><RemoveIcon/><Link href="/lmt/createLeaves" style={{color:"white"}}> Leave History</Link></Button> 
  </div>
     </div>):''}
 
 <div className="column">
   <div className="row" style={{width:"180px"}}>
     
      
     <Button variant="contained"  ><KeyboardArrowDownIcon/>ForgotSwipe</Button>
     <Button variant="contained" ><KeyboardArrowDownIcon/>Compoff</Button>

      
     <Button variant="contained">Timesheet</Button>  
     <Button variant="contained"   >Holidays</Button> 
     </div> 
     </div>
     </div> 
 
     
    ):console.log("b")
    }

     
    
    </Card>
    
       </div>
  );
}

      
    
 