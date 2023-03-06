import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Grid from '@mui/material/Grid';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import ConvetEmployeeLocation from './ConvetEmpLocation';
import ConvertEmpindia from './ConvertEmpindia';

export default function ConvertEmployee() {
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
        <Box sx={{ width: '100%',mt:12 }}>
          <TabContext value={value}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <TabList onChange={handleChange} aria-label="lab API tabs example" centered >
                <Tab label="Convert Employee to Other Location" value="1" wrapped />
                <Tab label="Convert Employee to India" value="2" wrapped />
              </TabList>
            </Box>
            <TabPanel value="1" centered><ConvetEmployeeLocation /></TabPanel>
            <TabPanel value="2" centered><ConvertEmpindia /></TabPanel>
          </TabContext>
        </Box>
      </Grid>
    </>
  );
}