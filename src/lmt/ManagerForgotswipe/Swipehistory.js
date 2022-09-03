import React from 'react'
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Chip from '@mui/material/Chip';
import Typography from "@mui/material/Typography"
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import useMediaQuery from '@mui/material/useMediaQuery';
import LeaveService from "../lmtservices";
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import axios from "../../axiosInstance";
import Tooltip from '@mui/material/Tooltip';

const leaveService = new LeaveService();
export default function MforgotSwipehistory()
{
  const [mforgotswipe, setMforgotswipe] = React.useState([]);
 
  React.useEffect(() => {
    getList();
  }, []);
  function getList() {
    leaveService
    .getfotgotswipe("api/forget_swipe/Forget_swipe/")
    .then((res) => setMforgotswipe(res))
    .catch((err) => console.error(err));
  }
   function deleteuser  (id)  {
   
      return axios.delete(`api/forget_swipe/Forget_swipe/${id}`)
        .then((res) => {
          getList();
          return res.data;
         
        });
    };
    return(
      
       <div  >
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

      <TableCell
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
     </TableCell>
      <TableCell
        align="left"
        sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
      >
        Action

     </TableCell>
    </TableRow>
  </TableHead>

  <TableBody>
    {mforgotswipe.map((forgotswipe,i) => {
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
        <TableRow className="a" key={i}>

          <TableCell align="left">{forgotswipe.swipe_type}</TableCell>
          <TableCell align="left">{intime}</TableCell>
          <TableCell align="left">{indate}</TableCell>
          <TableCell align="left">{outime}</TableCell>
          <TableCell align="left">{outdate}</TableCell>
          <TableCell align="left">{forgotswipe.user_comment}</TableCell>
          <TableCell align="left">{forgotswipe.status}</TableCell>
          <TableCell align="left">{forgotswipe.manager_comment}</TableCell>
          <TableCell>
          <Tooltip title="Delete">
            <IconButton aria-label="delete" onClick={()=>deleteuser(forgotswipe.id)}>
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
      {/* <Box sx={{ width: '100%',position:"relative",top:"100px" }}>
 
     <TableContainer component={Paper} style={{position:"relative",right:"10px"}}   >
        
        <Table>
          <TableHead>
            <TableRow style={{ backgroundColor: "#eceff1" }}>
                <TableCell 
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
                align="left"
            
              >
             Select
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                S.No
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
                 >
                Employee name
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
               Swipe Type
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
               In Date
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
                In  Time
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
               Out Date
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
               User Comment
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
                Status
              </TableCell>
              <TableCell
                align="left"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
                Manager Comment
              </TableCell>
              <TableCell
                align="center"
                sx={{ 
                  whiteSpace: "nowrap",
                  width: "auto",
                  fontSize: "16px",
                  fontWeight:"600"
                   }}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
           <TableBody>
                        
                       
                        <TableRow  className="a"   align="center"  sx={{ whiteSpace: "nowrap"}}>
                   
                            <TableCell sx={{ fontSize: "16px"  }}>-</TableCell>
                            <TableCell sx={{ fontSize: "16px" }} >1</TableCell>
                            <TableCell sx={{ fontSize: "16px" }} >RAJU</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}  >In & Out</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>2022-08-02</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>09:06:00 AM</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>2022-08-02</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>09:06:00 AM</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>Forgot Swiping</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>Approved</TableCell>
                             <TableCell sx={{ fontSize: "16px" }}>Select </TableCell>
                            </TableRow >
                             
                     </TableBody> 
          </Table>
          </TableContainer>
   */}
          {/* <Button  variant="outlined"  style={{borderColor:"green",position:"relative",left:"320px",top:"60px"}}>Approve Selected</Button>
    <Button  variant="outlined" style={{borderColor:"blue",position:"relative",left:"360px",top:"60px"}}   >Reject Selected</Button>
    <Button  variant="outlined" style={{borderColor:"red",position:"relative",left:"400px",top:"60px"}}   >Select All</Button>
 
   </Box> */}
   </div>
    )
}