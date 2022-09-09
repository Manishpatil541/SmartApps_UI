import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Table from "./Table"
import LeaveService from '../lmtservices';


const leaveService = new LeaveService();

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

  function Timesheet({user}) {

  const [value, setValue] = React.useState(0);
  const [profileDetail, setProfileDetail] = React.useState({});
  
//  console.log(profileDetail)

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // const getProfile = React.useCallback(() => {
  //     leaveService
  //       .getProfileDetails( )
  //       .then((response) => setProfileDetail(response))
  //       .catch((err) => console.error(err));
  // }, [ ]);
  

  // React.useEffect(() => {
  //   getProfile();
  // }, [getProfile]);
  


  var name = window.name.split("@smartenovations.com");
console.log(name)

  return (
    <Box sx={{ width: '100%',position:"relative",top:"40px" }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label={name} {...a11yProps(0)} />
         
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <Table/>
      </TabPanel>
      
     
    </Box>
  );
}
export default  Timesheet