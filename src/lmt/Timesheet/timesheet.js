import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Date from "./date"
import Field from './field'
import Item from './item'
import Item2 from './item2'
import ColorTabs from './item3'
 
function TabPanel(props) {
  const { children, value, index, ...other } = props;
 
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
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
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

  function Timesheet() {
  const [value, setValue] = React.useState(0);

   
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  var name = window.name.split("@gmail.com");
  console.log(name);
  
  return (
    <>
    
    <Box sx={{ width: '100%',position:"relative",top:"40px" }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
        
          <Tab label={name} {...a11yProps(0)} />
          <Tab label="Item Two" {...a11yProps(1)} />
          {/* <Tab label="Item Three" {...a11yProps(2)} /> */}
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        {/* <Field/> */}
        <Date/>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Item2/>
      </TabPanel>
      <TabPanel value={value} index={2}> 
        <ColorTabs/>
       </TabPanel>
    </Box>
    </>
  );
  
}
export default  Timesheet