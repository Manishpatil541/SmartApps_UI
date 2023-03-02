import React ,{useEffect, useState}from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import India from './holidayindia';
import Europe from './holidayeurope';
import UK from './holidayuk';
import US from './holidayus';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';


export default function Holiday({refresh}) {
  const [value, setValue] = React.useState('1');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  useEffect(()=>{

  },[refresh])

  return (
    <Box sx={{ width: '100%', typography: 'body1' ,position:"relative",top:"120px"}}>
      <TabContext value={value}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <TabList onChange={handleChange} aria-label="lab API tabs example" centered>
            <Tab label="India" value="1" />
            <Tab label="Europe" value="2" />
            <Tab label="US" value="3" />
            <Tab label="UK" value="4" />
          </TabList>
        </Box>
        <TabPanel value="1"><India/></TabPanel>
        <TabPanel value="2"><Europe/></TabPanel>
        <TabPanel value="3"><US/></TabPanel>
        <TabPanel value="4"><UK/></TabPanel>
      </TabContext>
    </Box>
  );
}
