import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import VerticalTabs from './vertical'
import { useState } from "react";

export default function ButtonAppBar() {
  // const [enable,setEnable]= useState(true);
  return (
    <Box sx={{ flexGrow: 1 ,width:"100%" }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            
            sx={{ display: { xs: 'block', sm: 'block',lg:'none' ,xl:'none'}}}
            // onClick={()=> navigate("/lmt/india ")}
          >
             {/* {enable == true ? <VerticalTabs /> : ''} */}
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, }}>
            Smart enovations
          </Typography>
          {/* <Button color="inherit">Login</Button> */}
        </Toolbar>
      </AppBar>
    </Box>
  );
}
