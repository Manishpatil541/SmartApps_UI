import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import PayslipGenerate from './Payslip_Generation';
import PayslipLastyear from './Payslip_Lastyear'
import PayslipSecondlastyear from './Payslip_SecondLast'
import MyDocument from '../payslip_generate/utils/pdfHeader';
import moment from 'moment';
import { PDFViewer, PDFDownloadLink, Page, Document, StyleSheet, View, Text } from '@react-pdf/renderer';

export default function PaySlip({ data }) {
  const [value, setValue] = React.useState('1');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };


  return (
    <Box sx={{ width: '100%', typography: 'body1' }}>
      <TabContext value={value} >
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <TabList onChange={handleChange} aria-label="Pay slip" centered>
            <Tab label={new Date().getFullYear()} value="1" />
            <Tab label={new Date().getFullYear() - 1} value="2" />
            <Tab label={new Date().getFullYear() - 2} value="3" />
          </TabList>
        </Box>
        <TabPanel value="1">
          <PayslipGenerate />
        </TabPanel>
        <TabPanel value="2">
          <PayslipLastyear />
        </TabPanel>
        <TabPanel value="3">
          <PayslipSecondlastyear />
        </TabPanel>
      </TabContext>
    </Box>
  );
}