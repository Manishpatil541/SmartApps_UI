import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Field from "./field";
import { DataGrid } from "@mui/x-data-grid";
import Item from './item'
import Item2 from './item2'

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
    "aria-controls": `simple-tabpanel-${index}`,
  };
}



export default function Timesheetdates() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  }


  var curr = new Date; // get current date
  var first = curr.getDate() - curr.getDay(); // First day is the day of the month - the day of the week
  var last = first + 7; // last day is the first day + 6
  var firstday = new Date(curr.setDate(first + 1)).toUTCString();
  var seventh = new Date(curr.setDate(first + 7)).toUTCString();
  var mondays = firstday.substr(5, 12);
  var sundays = seventh.substr(5, 12);

 
  var first1 = curr.getDate() - curr.getDay();  
  var last1 = first1 + 7;  
  var firstday1 = new Date(curr.setDate(first1 + 1)).toUTCString();
  var seventh1 = new Date(curr.setDate(first1 + 7)).toUTCString();
  var mondays1 = firstday1.substr(5, 12);
  var sundays1 = seventh1.substr(5, 12);

  var first2 = curr.getDate() - curr.getDay();  
  var last2 = first2 + 7;  
  var firstday2 = new Date(curr.setDate(first2 + 1)).toUTCString();
  var seventh2 = new Date(curr.setDate(first2 + 7)).toUTCString();
  var mondays2 = firstday2.substr(5, 12);
  var sundays2 = seventh2.substr(5, 12);

  var first3 = curr.getDate() - curr.getDay();  
  var last3= first3 + 7;  
  var firstday3 = new Date(curr.setDate(first3 + 1)).toUTCString();
  var seventh3 = new Date(curr.setDate(first3 + 7)).toUTCString();
  var mondays3 = firstday3.substr(5, 12);
  var sundays3 = seventh3.substr(5, 12);

  const today = new Date();
  console.log(today );
  return (

    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label={mondays + " " + "to" + " " + sundays}   {...a11yProps(0)} />
          {/* {sundays1>today?  */}
          <Tab label={mondays1 + " " + "to" + " " + sundays1}  {...a11yProps(1)} /> {/* :''} */}
          <Tab label={mondays2 + " " + "to" + " " + sundays2}  {...a11yProps(2)} />
          <Tab label={mondays3 + " " + "to" + " " + sundays3}  {...a11yProps(3)} />
          {/* <Tab label="Item Three" {...a11yProps(2)} /> */}
        </Tabs>
      </Box>

      <TabPanel value={value} index={0}>
        <Field />
        <Item />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Field />
        <Item />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <Field />
        <Item />
      </TabPanel>
      <TabPanel value={value} index={3}>
        <Field />
        <Item />
      </TabPanel>
    </Box>
  );
}


