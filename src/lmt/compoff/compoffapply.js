import React from 'react'
import PropTypes from 'prop-types';
import SwipeableViews from 'react-swipeable-views';
import { useTheme } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import { useState } from 'react';
import { Select, TextareaAutosize, TextField } from "@mui/material";
import Button from "@mui/material/Button";
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import Compoffavailability from './compoffavailability'
import Appliedcompoffhistory from './appliedcompoffhistory'

function TabPanel(props) {
    const { children, value, index, ...other } = props;
  
    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`full-width-tabpanel-${index}`}
        aria-labelledby={`full-width-tab-${index}`}
        {...other}
      >
        {value === index && (
          <Box sx={{ p: 3 }}>
            <Typography>{children}</Typography>
          </Box>
        )}
      </div>
    );
  }
  
  TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
  };
  
  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      'aria-controls': `full-width-tabpanel-${index}`,
    };
  }
  
  export default function Compoffapply() {
    const theme = useTheme();
    const [value, setValue] = React.useState(0);
    const [Fromdate,setFromdate]= useState(null);
    const [Todate, setTodate]= useState(null);
  
    const handleChange = (event, newValue) => {
      setValue(newValue);
    };
  
    const handleChangeIndex = (index) => {
      setValue(index);
    };

    const handleChange1 = (newValue) => {
        setFromdate(newValue);
      };
    
      const handleChange2 = (newValue) => {
        setTodate(newValue);
      };
    
  
    return (
      <Box sx={{ bgcolor: 'background.paper', }}>
        <AppBar  sx={{width:"50%", marginLeft:"20%"}}  position="static">
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="secondary"
            textColor="inherit"
            variant="fullWidth"
            aria-label="full width tabs example"
          >
            <Tab label="Apply compoff" {...a11yProps(0)} />
            <Tab label="Compoff Availability" {...a11yProps(1)} />
            <Tab label="Applied compoff History" {...a11yProps(2)} />
          </Tabs>
        </AppBar>
        <SwipeableViews
          axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
          index={value}
          onChangeIndex={handleChangeIndex}
        >
          <TabPanel value={value} index={0} dir={theme.direction}>
            <Card
            style={{ maxWidth: 500, padding: "10px 5px",
             border:"1px solid black" , alignItems: 'center', alignContent: 'center', marginLeft:"35%" }}
          >
            <Box
              component="form"
              sx={{
                "& > :not(style)": {
                  m: 0,
                  width: "96%",
                  marginLeft: "1ch",
                  marginTop: "1ch",
                },
              }}
            >
              <Typography style={{ padding: 5,backgroundColor:"#1976d2",textAlign:"center",color:"white" }} gutterBottom variant="h5">
                Apply Compoff
              </Typography>

              <Typography>From Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="From Date"
                value={Fromdate}
                onChange={(e) => setFromdate(e.target.value)}
                onChange={handleChange1}
                renderInput={(params) => <TextField {...params} />}
                required
              />
              </LocalizationProvider>
              <Typography>To Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="To Date"
                value={Todate}
                onChange={(e) => setTodate(e.target.value)}
                onChange={handleChange2}
                renderInput={(params) => <TextField {...params} />}
                required
              />
              </LocalizationProvider>
              <Typography>Comment</Typography>
              <TextareaAutosize
                label="Hardware Requirement"
                aria-label="minimum height"
                minRows={3}
                //   placeholder="Hardware Requirement"
                style={{ width: "96%" }}
                variant="outlined"
                // value={comment}
                // onChange={(e) => setcomment(e.target.value)}
              />
               
            </Box>
            <Button variant='contained' sx={{marginLeft:"40%"}}>Submit</Button>
          </Card>
          
          </TabPanel>
          <TabPanel value={value} index={1} dir={theme.direction}>
            <Compoffavailability/>
          </TabPanel>
          <TabPanel value={value} index={2} dir={theme.direction}>
           <Appliedcompoffhistory/>
          </TabPanel>
        </SwipeableViews>
      </Box>
    );
  }
