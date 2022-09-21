import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';
import { useNavigate } from "react-router-dom";
import Link from "@mui/material/Link"
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem"
import { Select, makeStyles } from "@mui/material";
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { TextField } from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Box from '@mui/material/Box';
import Chip from "@mui/material/Chip";
import { display, Stack } from '@mui/system';
import * as React from 'react';
import MforgotSwipehistory from "./Swipehistory";
import LeaveService from "../lmtservices";
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import axios from "../../axiosInstance";
import Tooltip from '@mui/material/Tooltip';
import { Typography } from "@mui/material";
import Paper from "@mui/material/Paper";
import moment from "moment";
import dayjs from 'dayjs' 
import Fuse from "fuse.js";
import { ToastContext } from "../../providers/ToastProvider";
import {  useContext   } from "react";
const leaveService = new LeaveService();
function MForgotSwipe() {
 
  const [filteredData, setfilteredData] = React.useState([]);
  const [Fromdate, setFromdate] = React.useState(null)
  const [Todate, setTodate] = React.useState(null)
  const [enable, setEnable] = React.useState(false);
  const [mforgotswipe, setMforgotswipe] = React.useState([]);
  const [SelectType, setSelectType] = React.useState("");
  const [SelectEmp, setSelectEmp] = React.useState("");
  const [Selectstatus, setStatus] = React.useState("");
  const [manager_comment, setcomment] = React.useState("");
  const [name, setName] = React.useState(null);
  const [Approved, setApproved] = React.useState("Approved");
  const [Rejeted, setRejected] = React.useState("Rejected");
  const toast = useContext(ToastContext);
  const [options, setOptions] = React.useState({
    swipe_type: { choices: [] },
    status: { choices: [] },
    employee_name: { choices: [] },

  });
 
  let newDate = moment(Fromdate).format("YYYY-MM-DD");
  let newDate1 = moment(Todate).format("YYYY-MM-DD");
console.log("")
  const handleChange1 = (newValue) => {
    setFromdate(newValue);
  };
  const handleChange2 = (newValue) => {
    setTodate(newValue);
  };

  const getOptions = () => {
    leaveService
      .getMforgotswipe()
      .then((data) => {
        setOptions(data.options);
     
      })
      .catch((_) => "There was an error fetching data");
  };



  React.useEffect(() => {
    getOptions();

  }, []);


  function getList() {
    leaveService
      .getfotgotswipe("api/forget_swipe/Forget_swipe/")
      .then((res) => setMforgotswipe(res))
      .catch((err) => console.error(err));

  }


  React.useEffect(() => {
    getList();

  }, [ ]);
 
  const postManagercomment = (id) => {
        const data = {
      manager_comment: manager_comment,
      status: Approved ,
    };

    console.log(data)
    leaveService
      .patchManagercomment(id, data)
      .then((_) => {
        setcomment("");
      })
      toast.showSuccess("Approved Succssfull");
  };
  const postManagercomment1 = (id) => {
    const data = {
  manager_comment: manager_comment,
  status: Rejeted ,
};

console.log(data)
leaveService
  .patchManagercomment(id, data)
  .then((_) => {
    setcomment("");
  })
  toast.showError("Rejected Succssfull");
};

  const execlReport = ()=>{
    console.log(mforgotswipe)
  }
 

 
  return (

    <div>

      <Chip
        className="reschip"
        label=" FORGOT SWIPE"
        variant="outlined"
        style={{
          position: "relative",
          width: "240px",
          top: "56px",
          fontSize: "20px",
          fontWeight: "600",
          fontFamily: "sans-serif",
        }}
      />

      <Box className="mforgot" style={{ width: "100%", position: "relative", top: "60px" }}
        component="form"
        sx={{
          '& > :not(style)': { m: 1, width: '25ch' },
        }}
        noValidate
        autoComplete="off"
      >

        <FormControl sx={{ m: 1, minWidth: 180 }}>
          <InputLabel
            size="small"
          >
            Select Type
                </InputLabel>
          <Select
            sx={{ fullWidth: true }}
            variant="outlined"
            size="small"
            name="Select Type"
            label="Select Type"
            value={SelectType}
            onChange={(e) => setSelectType(e.target.value)}
            required
          >
            {options.swipe_type.choices.map((name) => (
              <MenuItem key={name.value} value={name.value}>
                {name.display_name}
              </MenuItem>
            ))}
          </Select>

        </FormControl>


        <FormControl sx={{ m: 1, minWidth: 180 }}>
          <InputLabel
            size="small"
          >
            Select Employee
                </InputLabel>

          <Select
            labelId="demo-simple-select-helper-label"
            id="demo-simple-select-helper"
            value={SelectEmp}

            label="Project Name"
            size="small"
            onChange={e => setSelectEmp(e.target.value)}

          >
          {/* {options.employee_name.choices.map((name) => (
            <MenuItem key={name.value} value={name.value}>
              {name.display_name}
            </MenuItem>
          ))} */}
          </Select>
        </FormControl>

  
        <LocalizationProvider dateAdapter={AdapterDateFns} >
          < DesktopDatePicker

            variant="outlined"
            size="small"
            label="From Date"
            value={Fromdate}

            // onChange={(e) => setTodate(e.target.value)}
            onChange={handleChange1}
            renderInput={
              (params) => < TextField size="small"   {...params} />}
            required />

        </LocalizationProvider>


        <LocalizationProvider dateAdapter={AdapterDateFns} >

          < DesktopDatePicker

            variant="outlined"
            size="small"
            label="To Date"
            value={Todate}

            // onChange={(e) => setTodate(e.target.value)}
            onChange={handleChange2}
            renderInput={
              (params) => < TextField size="small"   {...params} />}
            required />

        </LocalizationProvider>

        <FormControl sx={
          { minWidth: 180 }
        } >

          <InputLabel
            size="small" >
            Swipe Status
                       </InputLabel>


          <Select
            labelId="demo-simple-select-helper-label"
            id="demo-simple-select-helper"
            value={Selectstatus}

            label="Project Name"
            size="small"
            onChange={e => setStatus(e.target.value)}

          >
            {options.status.choices.map((name) => (
              <MenuItem key={name.value} value={name.value}>
                {name.display_name}
              </MenuItem>
            ))}

          </Select>
        </FormControl>

        <Button
          onClick={() => setEnable(!enable)}
          style={{ color: "white", backgroundColor: "#20ad96" }} > Submit </Button>


        <Button onClick={execlReport}
          style={{ color: "white", backgroundColor: "#20ad96", whiteSpace: "nowrap" }}
        > Genrate Execl Report </Button>


      </Box>
      {enable === true ?
        <div>


          <TableContainer component={Paper} sx={{ position: "relative", top: "160px" }} >


            <Table sx={{ minWidth: 0 }} aria-label="simple table">
              <TableHead>
                <TableRow style={{ backgroundColor: "#eceff1" }}>
                  <TableCell align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}>S.No</TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px",whiteSpace:"nowrap" }}
                  >
                    Employee Name
     </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px",whiteSpace:"nowrap"  }}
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
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" ,whiteSpace:"nowrap" }}
                  >
                    In Time
     </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" ,whiteSpace:"nowrap" }}
                  >
                    Out Date
     </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" ,whiteSpace:"nowrap" }}
                  >
                    Out Time
     </TableCell>

                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" ,whiteSpace:"nowrap" }}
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

                {mforgotswipe.map((forgotswipe) => {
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


             var name = forgotswipe.employee_name_user.split('@gmail.com');

               
                  return (
                    <TableRow className="a">
                      
                       {SelectType===forgotswipe.swipe_type &&  Selectstatus===forgotswipe.status ?<> 
                          <TableCell align="center">{forgotswipe.id}</TableCell>
                          <TableCell align="center">{name}</TableCell>
                          <TableCell align="center">{forgotswipe.swipe_type}</TableCell>
                          <TableCell align="center" style={{ whiteSpace: "nowrap" }}>{intime}</TableCell>
                          <TableCell align="center">{indate}</TableCell>
                          <TableCell align="center">{outime}</TableCell>
                          <TableCell align="center">{outdate}</TableCell>
                          <TableCell align="center">{forgotswipe.user_comment}</TableCell>
                          <TableCell align="center">{forgotswipe.status}</TableCell>
                          <TableCell align="center"><TextField label=" " onChange={(e) => setcomment(e.target.value)} /></TableCell>
                          <TableCell align="center">
                           
                            <div>
                              <button onClick={() => postManagercomment(forgotswipe.id)}   style={{ width: "80px" }} value={Approved}  >Approve</button>
                              <button onClick={() => postManagercomment1(forgotswipe.id)} style={{ position: "relative", top: 10, width: "80px" }}value={Rejeted}  >Reject</button>
                            </div>
                          </TableCell>
                        </>  :''}
                    </TableRow>
                  );
                })}

              </TableBody>

            </Table>
          </TableContainer>

        </div> : ''}
    </div>


  );
}

export default MForgotSwipe;


