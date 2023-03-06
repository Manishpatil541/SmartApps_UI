import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import LeaveBalanceEL from './leavebalanceEL';
import LeavebalanceCL from './leavebalanceCL';
import LeavebalanceLOP from './leavebalanceLop';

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

export default function LeaveBalanceReport() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%',position:'relative',top:'90px'}}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Earned Leave" {...a11yProps(0)} sx={{ marginRight: "10px", borderRadius: "15px" }} />
          <Tab label="Casual Leave" {...a11yProps(1)} sx={{ marginRight: "10px", borderRadius: "15px" }}/>
          <Tab label="LOP" {...a11yProps(2)} sx={{ marginRight: "10px", borderRadius: "15px" }}/>
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <LeaveBalanceEL/>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <LeavebalanceCL/>
      </TabPanel>
      <TabPanel value={value} index={2}>
        <LeavebalanceLOP/>
      </TabPanel>
    </Box>
  );
}