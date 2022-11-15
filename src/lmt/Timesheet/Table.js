import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Field from "./ColorBox";
import { DataGrid } from "@mui/x-data-grid";
import TimeSheetTable from "./TimeSheetTable";
import ColorBox from "./ColorBox";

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

var curr = new Date();

var first = curr.getDate() - curr.getDay();


var firstday = new Date(curr.setDate(first + 1)).toUTCString();
var seventh = new Date(curr.setDate(first + 7)).toUTCString();

var sundays = seventh.substr(5, 12);
var mondays = firstday.substr(5, 12);

export default function Table() {
  const [value, setValue] = React.useState(0);

  var curr = new Date();
  
  var first = curr.getDate() - curr.getDay();
  var firstday = new Date(curr.setDate(first + 1)).toUTCString();

  var seventh = new Date(curr.setDate(first + 7)).toUTCString();
  var mondays = firstday.substr(5, 12);
  var sundays = seventh.substr(5, 12);


  const today = new Date();
  return (
    <Box sx={{ width: "100%" }}>
      {/* <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
        >
          <Tab label={mondays + "-" + "to" + "-" + sundays} {...a11yProps(0)} />
         
        </Tabs>
      </Box> */}
      <Box>
        <ColorBox/>
      </Box>

      <TabPanel value={value} index={0}>
        <Field />
        <TimeSheetTable />
      </TabPanel>
    </Box>
  );
}
