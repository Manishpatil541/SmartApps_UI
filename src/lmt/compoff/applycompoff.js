import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
// import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import Availcompoff from './availcompoff'
import Compoffavailability from './compoffavailability'
import Appliedcompoffhistory from './appliedcompoffhistory'
import Availedcompoffhistory from './availedcompoffhistory'
import { useState } from 'react';
import Button from "@mui/material/Button";
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';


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

export default function Applycompoff() {
  const [value, setValue] = React.useState(0);
  const [Fromdate,setFromdate]= useState(null);
  const [Todate, setTodate]= useState(null);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const handleChange1 = (newValue) => {
    setFromdate(newValue);
  };

  const handleChange2 = (newValue) => {
    setTodate(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Apply Compoff" {...a11yProps(0)} />
          <Tab label="Avail Compoff" {...a11yProps(1)} />
          <Tab label="Compoff Availability" {...a11yProps(2)} />
          <Tab label="Availed Compoff History" {...a11yProps(3)} />
          <Tab label="Applied Compoff History" {...a11yProps(4)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
      <Card
            style={{ maxWidth: 700, padding: "10px 5px", margin: "0 auto",border:"1px solid black" }}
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
              <Typography style={{ padding: 5,backgroundColor:"darkblue",textAlign:"center",color:"white" }} gutterBottom variant="h5">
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
               <Button variant='contained'>Send for Approval</Button>
            </Box>
          </Card>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Availcompoff/>
      </TabPanel>
      <TabPanel value={value} index={2}>
        <Compoffavailability/>
      </TabPanel>
      <TabPanel value={value} index={3}>
        <Availedcompoffhistory/>
      </TabPanel>
      <TabPanel value={value} index={4}>
        <Appliedcompoffhistory/>
      </TabPanel>
    </Box>
  );
}

