import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import ProjectTable from './approvedProject';
import ProjectApproval from './projectApproval';
import RejectedProjects from './rejectedProjects';
// import PendingProjects from './closedProjects';
import ClosedProjects from './closedProjects';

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

export default function ProjectCreate() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%',padding:"10px", position: "relative", top: "100px"  }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider'}}>
        <Tabs  TabIndicatorProps={{ sx: { display: 'none' } }}
         sx={{
          '& .MuiTabs-flexContainer': {
            flexWrap: 'wrap',
          },
        }}
         value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab style={{marginRight :15}} label="Project Table" {...a11yProps(0)} />
          <Tab style={{marginRight :15}} label="Project Approval" {...a11yProps(1)} />
          <Tab  style={{marginRight :15}}label="Rejected Projects" {...a11yProps(2)} />
          <Tab label="Closed Projects" {...a11yProps(3)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <ProjectTable/>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <ProjectApproval/>
      </TabPanel>
      <TabPanel value={value} index={2}>
        <RejectedProjects/>
      </TabPanel>
      <TabPanel value={value} index={3}>
        <ClosedProjects/>
      </TabPanel>
    </Box>
  );
}
