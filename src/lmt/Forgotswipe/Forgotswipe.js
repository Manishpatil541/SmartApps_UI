import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Intime from './intime';
import Outtime from './Outtime';
import InOuttime from './Inout';
import ODD from './Odd'
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Card } from '@mui/material';
import Grid from '@mui/material/Grid';
import LeaveService from "../lmtservices";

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
const leaveService = new LeaveService();
export default function Swipe() {
  const [value, setValue] = React.useState(0);
  const [forgotswipe, setForgotswipe] = React.useState([]);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  React.useEffect(() => {
    leaveService
      .getfotgotswipe("api/forget_swipe/Forget_swipe/")
      .then((res) => setForgotswipe(res))
      .catch((err) => console.error(err));
  }, []);


  return (
    <div>



      <Grid container spacing={1} sx={{ position: "relative", top: "60px" }}>
        <Grid className="forgotswipe" item xs={12} sm={12} md={1} lg={2} xl={0}     >
          <Intime />
        </Grid>
        <Grid className="forgotswipe" item xs={12} sm={12} md={1} lg={2} xl={0} >
          <Outtime />
        </Grid>
        <Grid className="forgotswipe" item xs={12} sm={12} md={1} lg={2} xl={0} >
          <InOuttime />
        </Grid>
        <Grid className="forgotswipe" item xs={12} sm={12} md={1} lg={2} xl={0} >
          <ODD />
        </Grid>
      </Grid>
      <TableContainer component={Paper} sx={{ position: "relative", top: "160px" }} >


        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow style={{ backgroundColor: "#eceff1" }}>
              {/* <TableCell>Employee Name</TableCell> */}
              {/* <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                S.No
             </TableCell> */}
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Swipe Type
             </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                In Date
             </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                In Time
             </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Out Date
             </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Out Time
             </TableCell>
              {/* <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                User Comment
             </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Status
             </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Manager Comment
             </TableCell>*/}
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Manager Comment
             </TableCell>

            </TableRow>
          </TableHead>

          <TableBody>
            {forgotswipe.map((forgotswipe) => {
              var outime, outdate, intime, indate;

              if (forgotswipe.intime === null) {
                intime = forgotswipe.intime;
              }

              else {
                intime = forgotswipe.intime.substr(0, 10);
                indate = forgotswipe.intime.substr(11, 19).split('+05:30');

              }
              if (forgotswipe.outtime === null) {
                outime = forgotswipe.outtime;
              }
              else {
                outime = forgotswipe.outtime.substr(0, 10);
                outdate = forgotswipe.outtime.substr(11, 14).split('+05:30');
              }

              return (
                <TableRow className="a">

                  <TableCell align="left">{forgotswipe.swipe_type}</TableCell>
                  <TableCell align="left">{intime}</TableCell>
                  <TableCell align="left">{indate}</TableCell>
                  <TableCell align="left">{outime}</TableCell>
                  <TableCell align="left">{outdate}</TableCell>
                  <TableCell align="left">{forgotswipe.user_comment}</TableCell>

                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}