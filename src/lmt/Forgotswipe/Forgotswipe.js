import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Intime from './intime';
import Outtime from './Outtime';
import InOuttime from './Inout';
import ODD from './Odd'
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Card } from '@mui/material';

 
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

export default function Swipe() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div>
       
        <TabPanel value={value} index={0}>
        <div className="row" 
        style={{maxWidth:" %",position:"relative",left:" ",top:" "}}
        >
          <div className=" row" style={{margin:"20px"}}>
             
          
          <div className="col"
           >
          <Intime/>
          </div>
          <div className="col">
          { <Outtime/> }
          
          </div>
            <div className="col">
          { <InOuttime/> }
          
          </div>
           <div className="col">
          { <ODD/> }
          
          </div>
          </div> 
        
        {/* <div style={{marginTop:20}}>
     <LeaveHistory/>
      { </div> */}
  </div>
      </TabPanel> 
   
    </div>
     
 
 
  );
}
 
 
 

 