import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import LeaveAvailability from "./leaveavailability";
// import FullDay from '../fullday'
import HalfDay from "./halfday";
import Fullday from "./fullday";
import LeaveHistory from "./leavehistory";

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

export default function CreateLeaves() {
  
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs sx={{ marginLeft: "35%" }}
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab sx={{ backgroundColor:"#e8eaf6" }} label="Leave Application" {...a11yProps(0)} />
          <Tab sx={{ backgroundColor:"#e8eaf6" }} label="Leave Availability" {...a11yProps(1)} />
          {/* <Tab label="Item Three" {...a11yProps(2)} /> */}
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <div className="row" style={{ maxWidth: "15%" }}>
          <div className="col">
            <Fullday   />
          </div>
          <div className="col">
            <HalfDay />
          </div>
        </div>
        <div style={{ marginTop: 20 }}>
          <LeaveHistory />
        </div>
      </TabPanel>

      <TabPanel value={value} index={1}>
        <LeaveAvailability />
      </TabPanel>
      {/* <LeaveHistory/> */}
    </Box>
  );
}
