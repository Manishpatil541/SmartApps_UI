import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Timesheetemployee from "./timesheetemployee";
import Requestedtimesheet from "./requestedtimesheet";
import Wisetimesheet from "./wisetimesheet";
// import Timesheetreports from "../timesheetreports";
import Timesheetreports from "./timesheetreports"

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
  value: PropTypes.number.isRequired
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`
  };
}

export default function Employeetimesheet() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%",position:"relative",top:"120px" }}>
      <Box
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
        className="tab1"
      >
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Employee Timesheet" {...a11yProps(0)} className="jv1" />
          <Tab label="Requested Timesheets" {...a11yProps(1)} className="jv1" />
          <Tab label="Employee wise sheet" {...a11yProps(2)} className="jv1" />
          <Tab label="Timesheet reports" {...a11yProps(3)} className="jv1" />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <Timesheetemployee />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Requestedtimesheet />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <Wisetimesheet />
      </TabPanel>
      <TabPanel value={value} index={3}>
        <Timesheetreports />
      </TabPanel>
    </Box>
  );
}
