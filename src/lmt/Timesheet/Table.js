import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Field from "./ColorBox";
import { DataGrid } from "@mui/x-data-grid";
import TimeSheetTable from './TimeSheetTable'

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

var curr = new Date; // get current date

var first = curr.getDate() - curr.getDay(); // First day is the day of the month - the day of the week

var last = first + 7; // last day is the first day + 6

var firstday = new Date(curr.setDate(first+1)).toUTCString();
var seventh = new Date(curr.setDate(first+7)).toUTCString();

var sundays = seventh.substr(5,12);
var mondays = firstday.substr(5,12);



export default function Table() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label={mondays+"-"+"to"+"-"+ sundays} {...a11yProps(0)} />
          {/* <Tab label="Item Two" {...a11yProps(1)} /> */}
          {/* <Tab label="Item Three" {...a11yProps(2)} /> */}
        </Tabs>
      </Box>

      <TabPanel value={value} index={0}>
        <Field />
        <TimeSheetTable/>
      </TabPanel>
    </Box>
  );
}


