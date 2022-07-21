import React from 'react'
 
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
const bull = (
    <Box
      component="span"
      sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
    >
      •
    </Box>
  );
  
export default function Navbar() {
  return (
      <div>
    <Card  style={{width:"300px"}}>
      
   <h1> LMT</h1>
        
   <AddIcon/><Button variant="outlined">   >Employee</Button>
    </Card>
       </div>
  );
}

      
    
 