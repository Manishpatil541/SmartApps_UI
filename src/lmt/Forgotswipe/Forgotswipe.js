import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
 
 
import Intime from './In-time';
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
    <Box sx={{ width: '100%' }}>
       
      <TabPanel value={value} index={0}>
        <div className="row" 
        style={{maxWidth:"50%",position:"relative",left:"400px",top:"40px"}}
        >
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
        <div style={{marginTop:20}}>
      {/* <LeaveHistory/> */}
      </div>

      </TabPanel>
  
      {/* <TabPanel value={value} index={1}>
        <LeaveAvailability/>
      </TabPanel> */}
      {/* <LeaveHistory/> */}
      <TableContainer component={Paper}>
        <Typography
          style={{ padding: 5,width:"10%",
          textAlign:"center",
          marginLeft:"40%",fontWeight: "600",
          color:"black"}}
          gutterBottom
          variant="h5"
        >
        </Typography>
        <Table sx={{ minWidth: 300}} aria-label="simple table">
          <TableHead>
            <TableRow sx={{backgroundColor:"#f57f17"}}>
              {/* <TableCell>Employee Name</TableCell> */}
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>S.No</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black"}}>Swipe Type</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>In-Date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>In-Time</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Out-Date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Out-Time</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>User Comment</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Status</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Manager Comment</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Action</TableCell>
            </TableRow>
          </TableHead>

           
        </Table>
      </TableContainer> 
    </Box>
    
  );
}
