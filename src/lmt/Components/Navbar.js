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
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';


  
export default function Navbar() {
  const [enable,setEnable]=useState(true )
  const [leaves,setLeaves]=useState(true)
  const [fullday,setFullday]=useState(true)
  const [leaveapplication,setLeaveapplication]=useState(true)
  const [compoff,setCompoff]=useState(true)
  const [forgot,setForgot]=useState(true)
  const [manager,setManager]=useState(true)
  const [eleaves,seteleaves]=useState(true)
   
  
  return (
      <div  style={{backgroundColor:"",height:"936px"}} >
         <ButtonAppBar/> 
    <Card  sx={{width:"270px",height:"100%",border:"2px solid #f3e5f5",boxShadow:"5px 10px 15px #888888"}}> 
      
   <Typography sx={{fontSize:"20px",marginLeft:"40px",fontWeight:"bold"}}>LMT</Typography>
        
    <Button variant="Outlined" onClick={()=>setEnable(!enable )} sx={{fontWeight:"600"}} className='side'>
      {enable== true?< ArrowDropDownIcon/>:<ArrowRightIcon/>} Employee</Button> 
    {enable== true?
    (
      <div>
     <Button variant="Outlined"  className='side' onClick={()=>setLeaves(!leaves )}
    style={{width:"140px"}}>{leaves== true?< ArrowDropDownIcon/>:<ArrowRightIcon/>} Leaves</Button> 
     {leaves== true? (
       <div>
       <div className="row" style={{width:"220px",marginLeft:"40px"}}>

     <Button variant="Outlined" onClick={()=>setLeaveapplication(!leaveapplication )} className='side'>
       {leaveapplication== true?< ArrowDropDownIcon/>:<ArrowRightIcon/>}  Leaves Application</Button> 
     
     
     {leaveapplication== true? (
   <div>

     <Button variant="Outlined" className='cs'>
       <Link href="fullday" style={{color:"black",marginLeft:"30px",textDecoration:"none"}} > Full Day</Link></Button>
     <Button variant="Outlined"  className='side'><Link href="halfday" style={{color:"black",marginLeft:"30px",textDecoration: 'none'}}> Half day</Link></Button> 
    
     </div>):''}
  </div>
  <Button variant="Outlined"><Link href="leaveavavailability" style={{color:"black",marginLeft:"63px",textDecoration: 'none'}}> Leave Availability</Link></Button>
     </div>):''}
 
 <div className="column">
   <div className="row" style={{width:"180px"}}>
     
   <Button variant="Outlined"  onClick={()=>setCompoff(!compoff)} className='side'>
   {compoff== true?< ArrowDropDownIcon/>:<ArrowRightIcon/>}Compoff</Button>
   {compoff== true?
   ( <div>
     <Button variant="Outlined"><Link href="compoffapply" style={{color:"black",marginLeft:"40px",width:"180px",textDecoration: 'none'}}>Apply compoff</Link></Button>
     <Button variant="Outlined"><Link href="availcompoff" style={{color:"black",marginLeft:"40px",width:"180px",textDecoration: 'none'}}>Avail compoff</Link></Button>
     <Button variant="Outlined"><Link href="compoffavailability" style={{color:"black",marginLeft:"30px",width:"180px",textDecoration: 'none'}}>Compoff Availability</Link></Button>

   </div>):''}


     <Button variant="Outlined"  onClick={()=>setForgot(!forgot)} style={{marginLeft:"20px"}} className='side'>
   {forgot== true?< ArrowDropDownIcon/>:<ArrowRightIcon/>}Forgot Swipe</Button>
   {forgot== true?(
     <div>
     <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"40px",width:"120px",textDecoration: 'none'}}>In time</Link></Button>
     <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"45px",width:"120px",textDecoration: 'none'}}>Out time</Link></Button>
     <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"52px",width:"120px",textDecoration: 'none'}}>In out time</Link></Button>
     <Button variant="Outlined"><Link href="" style={{color:"black",marginLeft:"25px",width:"120px",textDecoration: 'none'}}>ODD</Link></Button>  
   </div>):''}
     
     <Button variant="Outlined" style={{marginLeft:"20px"}}>Timesheet</Button>  
     <Button variant="Outlined" style={{marginLeft:"15px"}}>Holidays</Button> 
     </div> 
     </div>
     </div> 
 
    ):''}

        
<Button variant="Outlined" onClick={()=>setManager(!manager)} sx={{fontWeight:"600"}}>
      {manager== true?< ArrowDropDownIcon/>:<ArrowRightIcon/>} Manager</Button>
      {manager== true?(
        <div>
      <Button variant="Outlined" onClick={()=>setLeaves(!leaves )}
    style={{width:"200px"}}>{leaves== true?< ArrowDropUpIcon/>:< ArrowDropDownIcon/>}Employee leaves</Button>
        </div>
      ):''
      }

    

    
    </Card>
       </div>
  );
}

      
    
 