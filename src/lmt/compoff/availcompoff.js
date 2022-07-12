import * as React from 'react';
import PropTypes from 'prop-types';
import SwipeableViews from 'react-swipeable-views';
import { useTheme } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from "@mui/material/Button";
import { useState } from 'react';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { Select, TextareaAutosize, TextField} from "@mui/material";
import Card from "@mui/material/Card";
import Availedcompoffhistory from './availedcompoffhistory'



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

export default function Availcompoff() {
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
    <Box sx={{ bgcolor: 'background.paper' }}>
      <AppBar  sx={{width:"50%", marginLeft:"20%"}} position="static">
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="secondary"
          textColor="inherit"
          variant="fullWidth"
          aria-label="full width tabs example"
        >
          <Tab label="Avail Compoff" {...a11yProps(0)} />
          <Tab label="Availed compoff history" {...a11yProps(1)} />
          {/* <Tab label="Item Three" {...a11yProps(2)} /> */}
        </Tabs>
      </AppBar>
      <SwipeableViews
        axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
        index={value}
        onChangeIndex={handleChangeIndex}
      >
        <TabPanel value={value} index={0} dir={theme.direction}>
        <div>
            <Card
            style={{ maxWidth: 500, padding: "20px 5px", margin: "0 auto",border:"1px solid black" }}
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
                Avail Compoff
              </Typography>

              <Typography>Select Type</Typography>
              <Select
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="Select Type"
                label="Select Type"
                // value={SelectType}
                // onChange={(e) => setSelectType(e.target.value)}
                required
              >
                
             </Select>

              <Typography>From Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="Form Date"
                value={Fromdate}
                onChange={(e) => setFromdate(e.target.value)}
                // onChange={handleChange1}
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
                // onChange={handleChange2}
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
            <Button variant='contained' sx={{marginLeft:"40%"}}>Apply</Button>
          </Card>
        </div>
        </TabPanel>
        <TabPanel value={value} index={1} dir={theme.direction}>
          <Availedcompoffhistory/>
        </TabPanel>
        {/* <TabPanel value={value} index={2} dir={theme.direction}>
          Item Three
        </TabPanel> */}
      </SwipeableViews>
    </Box>
  );
}


