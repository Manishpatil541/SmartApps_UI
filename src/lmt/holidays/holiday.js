import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Card from "@mui/material/Card";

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
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

function createData(s_no,holiday, date, month, day ) {
    return { s_no, holiday, date, month, day };
  }
  
  const rows = [
    createData(1, "Sankranti/pongal", 14, "January", "Friday"),
    // createData(2, "MakarSankranti", 14, "January", "Thursday"),
    createData(2, "RepublicDay", 26, "January", "Tuesday"),
    createData(3, "GoodFriday", 2, "April", "Friday"),
    createData(4, "Ramadan", 3, "may", "Tuesday"),
    createData(5, "Independence Day", 15, "August", "Monday"),
    createData(6, "Ganesh chaturthi", 31, "August", "Wednesday"),
    createData(7, "Dasara", 5, "October", "Wednesday"),
    createData(8, "Deepavali", 24, "October", "Monday"),
    createData(9, "Kannada Rajyotsava", 1, "November", "Tuesday"),
  ];
  
export default function Holiday() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '90%', maxWidth: 600, position:"relative",left:"390px",
     boxShadow:"5px 10px 18px #888888" }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example" 
        sx={{position:"relative",left:"235px"}}>
          <Tab label="2022" {...a11yProps(0)} />
          <Tab label="2021" {...a11yProps(1)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
      {/* <Card
            style={{ maxWidth: 600, padding: "20px 5px", margin: "0 auto", boxShadow:"5px 10px 18px #888888"}}
          > */}
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 550 }} aria-label="simple table">
        <TableHead>
          <TableRow sx={{backgroundColor:"#eceff1"}}>
            <TableCell  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}>S.NO</TableCell>
            <TableCell align="right"  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}>Holiday</TableCell>
            <TableCell align="right"  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}>Date</TableCell>
            <TableCell align="right"  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}>Month</TableCell>
            <TableCell align="right"  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}>Day</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            > 
              <TableCell component="th" scope="row">
                {row.s_no}
              </TableCell>
              <TableCell align="right">{row.holiday}</TableCell>
              <TableCell align="right">{row.date}</TableCell>
              <TableCell align="right">{row.month}</TableCell>
              <TableCell align="right">{row.day}</TableCell>
            </TableRow>
          ))}
        </TableBody> 
      </Table>
    </TableContainer>
    {/* </Card> */}
      </TabPanel>
      <TabPanel value={value} index={1}>
      {/* <Card
            style={{ maxWidth: 700, padding: "20px 5px", margin: "0 auto", }}
          > */}
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 550 }} aria-label="simple table">
        <TableHead>
          <TableRow sx={{backgroundColor:"#eceff1"}}>
            <TableCell sx={{fontWeight: "600"}}>S.NO</TableCell>
            <TableCell align="right" sx={{fontWeight: "600",fontSize: "15px"}}>Holiday</TableCell>
            <TableCell align="right" sx={{fontWeight: "600",fontSize: "15px"}}>Date</TableCell>
            <TableCell align="right" sx={{fontWeight: "600",fontSize: "15px"}}>Month</TableCell>
            <TableCell align="right" sx={{fontWeight: "600",fontSize: "15px"}}>Day</TableCell>
          </TableRow>
        </TableHead>
        {/* <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell align="right">{row.calories}</TableCell>
              <TableCell align="right">{row.fat}</TableCell>
              <TableCell align="right">{row.carbs}</TableCell>
              <TableCell align="right">{row.protein}</TableCell>
            </TableRow>
          ))}
        </TableBody> */}
      </Table>
    </TableContainer>
    {/* </Card> */}
      </TabPanel>
    </Box>
  );
}
