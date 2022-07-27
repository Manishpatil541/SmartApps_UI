import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
// import Typography from '@mui/material/Typography';
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import Availcompoff from "./availcompoff";
import Compoffavailability from "./compoffavailability";
import Appliedcompoffhistory from "./appliedcompoffhistory";
import Availedcompoffhistory from "./availedcompoffhistory";
import { useState } from "react";
import Button from "@mui/material/Button";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import Compoffapply from "./compoffapply";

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

export default function Applycompoff() {
  const [value, setValue] = React.useState(0);
  const [Fromdate, setFromdate] = useState(null);
  const [Todate, setTodate] = useState(null);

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
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          sx={{ marginLeft: "35%" }}
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab
            sx={{
              backgroundColor: "#e8eaf6",
              marginRight: "10px",
              borderRadius: "15px",
            }}
            label="Apply Compoff"
            {...a11yProps(0)}
          />
          <Tab
            sx={{
              backgroundColor: "#e8eaf6",
              marginRight: "10px",
              borderRadius: "15px",
            }}
            label="Avail Compoff"
            {...a11yProps(1)}
          />
          <Tab
            sx={{ backgroundColor: "#e8eaf6", borderRadius: "15px" }}
            label="Compoff availability"
            {...a11yProps(2)}
          />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        {/* <Compoffapply /> */}
        {/* <Appliedcompoffhistory /> */}
      </TabPanel>
      <TabPanel value={value} index={1}>
        {/* <Availcompoff /> */}
        {/* <Availedcompoffhistory /> */}
      </TabPanel>
      <TabPanel value={value} index={2}>
        <Compoffavailability />
      </TabPanel>
    </Box>
  );
}
