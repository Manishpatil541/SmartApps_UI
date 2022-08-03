import * as React from 'react';
 
import Grid from '@mui/material/Grid'
export default function SimpleMediaQuery()
 {
 
  return(
    <div>
      <h1>sdds</h1>
      <Grid lg={12} container spacing={2}>
        <Grid item lg={3} sm={6} xs={12}><h1 style={{backgroundColor:"blue"}}>1</h1></Grid>
        <Grid  item lg={3} sm={6} xs={12}><h1 style={{backgroundColor:"blue"}}>1</h1></Grid>
        <Grid  item lg={3} sm={6} xs={12}><h1 style={{backgroundColor:"blue"}} >  1</h1></Grid>
        <Grid  item lg={3} sm={6} xs={12}><h1 style={{backgroundColor:"blue"}}>1</h1></Grid>
      </Grid>
      </div>
  )
 }
