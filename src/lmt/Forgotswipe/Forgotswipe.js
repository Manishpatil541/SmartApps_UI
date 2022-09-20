import * as React from 'react';
import PropTypes, { func } from 'prop-types';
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
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import axios from "../../axiosInstance";
import Tooltip from '@mui/material/Tooltip';
import MForgotSwipe from '../ManagerForgotswipe/M-forgotswipe';
import globeVar from "../EmployeeSearch/EmployeeSearch"
import { UserContext } from '../EmployeeSearch/EmployeeSearch';
const leaveService = new LeaveService();
export default function Swipe() {
   
  const [value, setValue] = React.useState(0);
  const [forgotswipe, setForgotswipe] = React.useState([]);
  const [post, setdeleteRow] = React.useState([]);
  const [name, setName] = React.useState(" ");
  const [count, setCount] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
 
 
 
  React.useEffect(() => {
    getList();
  }, [  ]);
  function getList() {
     
    leaveService
      .getfotgotswipe("api/forget_swipe/Forget_swipe/")
      .then((res) => setForgotswipe(res))
      .catch((err) => console.error(err));
  }


  function deleteuser(id) {

    return axios.delete(`api/forget_swipe/Forget_swipe/${id}`)
      .then((res) => {
        getList();
         
        return res.data;
      
      });
  };
 
 
  return (

    <div>
  
   
      <Grid container spacing={1} sx={{ position: "relative", top: "60px", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <Grid className="forgotswipe" item xs={12} sm={12} md={1} lg={2} xl={0}      >
          <Intime />
        </Grid>
        <Grid className="forgotswipe" item xs={12} sm={12} md={1} lg={2} xl={0}  >
          <Outtime />
        </Grid>
        <Grid className="forgotswipe" item xs={12} sm={12} md={1} lg={2} xl={0}   >
          <InOuttime />
        </Grid>
        <Grid className="forgotswipe" item xs={12} sm={12} md={1} lg={2} xl={0}   >
          <ODD />
        </Grid>
      </Grid>
      <TableContainer component={Paper} sx={{ position: "relative", top: "160px" }} >

 
        <Table sx={{ minWidth: 650 }} aria-label="simple table"  >
          <TableHead>
            <TableRow style={{ backgroundColor: "#eceff1" }}>

              <TableCell align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}> S.No</TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Swipe Type
             </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                In Date
             </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                In Time
             </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Out Date
             </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Out Time
             </TableCell>

              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                User Comment
             </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Status
             </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Manager Comment
             </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Action

             </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {forgotswipe.map((forgotswipe, i) => {
              var outime, outdate, intime, indate;

              if (forgotswipe.intime === null) {
                intime = forgotswipe.intime;
              }

              else {
                intime = forgotswipe.intime.substr(0, 10);
                indate = forgotswipe.intime.substr(11, 8).split('+05:30');


              }
              if (forgotswipe.outtime === null) {
                outime = forgotswipe.outtime;
              }
              else {
                outime = forgotswipe.outtime.substr(0, 10);
                outdate = forgotswipe.outtime.substr(11, 8).split('+05:30');

              }
              // console.log("forgotswipe.manager_comment",forgotswipe.manager_comment);
              return (
                <TableRow className="a" key={i}>

                  <TableCell align="center">{forgotswipe.id}</TableCell>
                  <TableCell align="center">{forgotswipe.swipe_type}</TableCell>
                  <TableCell align="center">{intime}</TableCell>
                  <TableCell align="center">{indate}</TableCell>
                  <TableCell align="center">{outime}</TableCell>
                  <TableCell align="center">{outdate}</TableCell>
                  <TableCell align="center">{forgotswipe.user_comment}</TableCell>
                  <TableCell align="center">{forgotswipe.status}</TableCell>
                  <TableCell align="center">{forgotswipe.manager_comment}</TableCell>
                  <TableCell>
                    <Tooltip title="Delete">
                      <IconButton aria-label="delete" onClick={() => deleteuser(forgotswipe.id)}>
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}