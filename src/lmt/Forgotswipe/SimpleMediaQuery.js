import * as React from 'react';
 
import Grid from '@mui/material/Grid'
import { Button,TextField, Typography } from '@mui/material';
export default function SimpleMediaQuery()
 {
 
  return(
    <Grid container  direction="column"  alignItems="center" justify="center"  spacing={5} style={{minHeight:"100vh"}}> 
    
    <Grid item style={{border:"1px  solid gray",width:"200px",height:"200px"}}   className="SimpleMediaQuery">
    <Login />
    </Grid>
 
 </Grid>
  );
 }
    const Login = ()=>
    {
      return(
<Grid container  direction="column"  alignItems="center" justify="center" className="SimpleMediaQuery">
        <TextField variant="outlined" label="Email" fullwidth style={{marginBottom:"10px"}}/>
        <TextField variant="outlined" label="password" fullwidth style={{marginBottom:"10px"}}/>
        <Button size="large" variant="contained" color="primary">ok</Button>
      </Grid>
      )
    }
     
       
      
   