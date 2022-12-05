import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import ConvetEmployeeLocation from './ConvetEmpLocation';
import ConvertEmpindia from './ConvertEmpindia';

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

export default function ConvertEmployee() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Convert Employee to Other Location" {...a11yProps(0)} sx={{ marginRight: "10px", borderRadius: "15px" }} />
          <Tab label="Convert Employee to India" {...a11yProps(1)} sx={{ marginRight: "10px", borderRadius: "15px" }}/>
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
      <ConvetEmployeeLocation/>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <ConvertEmpindia/>
      </TabPanel>
    </Box>
  );
}