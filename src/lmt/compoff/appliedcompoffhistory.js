import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Card, Typography } from "@mui/material";
import LeaveService from "../lmtservices";
import Chip from "@mui/material/Chip";
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import axios from "../../axiosInstance";
import Tooltip from '@mui/material/Tooltip';
const compoffservice = new LeaveService();
export default function Appliedcompoffhistory() {
  const [Compoffdetails, setCompoffDetails] = React.useState([]);

  React.useEffect(() => {
    getList() ;
  }, [ ]);

  function getList() {
    compoffservice
      .getCompoffDetails("api/comp_off/apply_compoff/")
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }
  function deleteuser  (id)  {
   
    return axios.delete(`api/comp_off/apply_compoff/${id}`)
      .then((res) => {
        getList();
        return res.data;
       
      });
  };
  return (
    <div style={{position:"relative", top:"80px"}}>
      <Card  className="mcompofftab" >
      <Chip
        label=" Applied Compoff History"
        variant="outlined"
        style={{
          // marginLeft: "40%",
          width: "270px",
          marginBottom: "10px",
          fontSize: "20px",
          fontWeight: "600",
        }}
      />
      <TableContainer component={Paper}   >
        {/* <Typography
          style={{
           textalign:"center",fontWeight: "600",
          color:"black"}}
          gutterbottom
          variant="h5"
        >
          Applied Compoff History
        </Typography> */}
        <Table sx={{ minWidth: 800 }} aria-label="simple table">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#eceff1" }}>
               <TableCell>S.No</TableCell> 
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              >
                 Date
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Leave Type
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
            Total Levaes
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Approve/Rejected By 
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
               compoff status
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                  date_of_expiry
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
               leave_collapsed
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                 comment
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {Compoffdetails.map((Compoffdetail) => {
              console.log("Compoffdetails",Compoffdetails);
              var d = new Date(Compoffdetail.from_date);
              d.setMonth(d.getMonth() + 3);
               
              var cc = JSON.stringify(d);
     
              var result =cc.substr(1,10);
              const  date  =  new Date(Compoffdetail.from_date);
              const  date1  =  new Date(Compoffdetail.to_date);
              var totalseconds =  Math.abs(date1-date)/1000;
              var days = Math.floor(totalseconds/(60*60*24));
              
              if(Compoffdetail.level1_compoffc_status==='Approved')
              {
                Compoffdetail.level1_compoffc_status="Pending"
              }
              if(Compoffdetail.level2_compoffc_status==='Approved')
              {
                Compoffdetail.level1_compoffc_status="Approved"
              }
              return (
                <TableRow
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }} >
                 
                 <TableCell align="center">{Compoffdetail.id}</TableCell>
                 
                  <TableCell align="center">{Compoffdetail.from_date  + "      "+ "to"+ "      "+ Compoffdetail.to_date}</TableCell>
                   
               
                  <TableCell align="center">{Compoffdetail.leave_type}</TableCell>
                   
                  <TableCell align="center">{days+1}</TableCell>
                  <TableCell align="center">{ }</TableCell>
                  <TableCell align="center">{Compoffdetail.level1_compoffc_status}</TableCell>
                  
                  <TableCell align="center">{ result}</TableCell>
                  <TableCell align="center">{Compoffdetail.leave_collapsed}</TableCell>
                
                  <TableCell align="center">
                  
                  {Compoffdetail.comment}
                  
                  <Tooltip title="Delete">
                    <IconButton aria-label="delete" onClick={()=>deleteuser(Compoffdetail.id)}>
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
      </Card>
    </div>
  );
}
