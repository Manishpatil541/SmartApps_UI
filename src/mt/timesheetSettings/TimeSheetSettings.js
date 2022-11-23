import React, { useState } from "react";
import PropTypes from "prop-types";
import { Box, Tabs, Tab, Typography } from "@mui/material";
import EnableTimeSheet from "./EnableTimesheet";
import SelectApp from "./OpenTimesheet";
import BlockApp from "./BlockTimeSheet";

export default function TimeSheetSettings() {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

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
  
  return (
    <Box sx={{width:"100%"}}>
      <Box
        sx={{ borderBottom: 1, borderColor: "divider" }}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Tabs
          className="applycompoff"
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab
            sx={{ marginRight: "10px", borderRadius: "15px" }}
            label="Open Timesheet"
            {...a11yProps(0)}
          />
          <Tab
            sx={{ marginRight: "10px", borderRadius: "15px" }}
            label="Block TimeSheet"
            {...a11yProps(1)}
          />
          <Tab
            sx={{ borderRadius: "15px" }}
            label="Enable/Disable Timesheet"
            {...a11yProps(2)}
          />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <SelectApp />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <BlockApp />
      </TabPanel>
      <TabPanel value={value} index={2}>
      <EnableTimeSheet/>
      </TabPanel>
    </Box>
  );
}
