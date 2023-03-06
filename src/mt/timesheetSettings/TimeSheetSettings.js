import React, { useState } from "react";
import PropTypes from "prop-types";
import { Box, Tabs, Tab, Typography } from "@mui/material";
import EnableTimeSheet from "./EnableTimesheet";
import SelectApp from "./OpenTimesheet";
import BlockApp from "./BlockTimeSheet";
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import Grid from "@mui/material/Grid";


export default function TimeSheetSettings() {
  const [value, setValue] = React.useState('1');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Grid
        container
        direction="column"
        justifyContent="center"
        alignItems="center"
      >
        <Box sx={{ width: '100%', typography: 'body1',mt:12 }}>
          <TabContext value={value}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <TabList onChange={handleChange} aria-label="lab API tabs example" centered>
                <Tab label="Open Timesheet" value="1" wrapped />
                <Tab label="Block TimeSheet" value="2" wrapped />
                <Tab label="Enable/Disable Timesheet" value="3" wrapped />
              </TabList>
            </Box>
            <TabPanel value="1"> <SelectApp /></TabPanel>
            <TabPanel value="2"> <BlockApp /></TabPanel>
            <TabPanel value="3"><EnableTimeSheet /></TabPanel>
          </TabContext>
        </Box>
      </Grid>
    </>
  );
}
