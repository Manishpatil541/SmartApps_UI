import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Card, Typography } from "@mui/material";
import  LeaveService from '../lmtservices'
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import Button from "@mui/material/Button";
import { DataGrid, GridToolbar, GridToolbarContainer } from '@mui/x-data-grid';
const compoffservice = new LeaveService();
export default function Compoffavailability() {
  const [compOffDetails, setCompoffDetails] = React.useState([]);
  const leavetype="Compoff";

  React.useEffect(() => {
    compoffservice
      .getCompoffavailabelDetails("api/comp_off/compoff_availability/")
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }, []);
  console.log(compOffDetails)

  const data = compOffDetails.map((compOffDetail) => {
    let d = new Date(compOffDetail.from_date);
    d.setMonth(d.getMonth() + 3);
    let cc = JSON.stringify(d);
    const date_of_expiry = cc.substr(1, 10);
    const date = new Date(compOffDetail.from_date);
    const date1 = new Date(compOffDetail.to_date);
    const totalseconds = Math.abs(date1 - date) / 1000;
    const total_leaves = Math.floor(totalseconds / (60 * 60 * 24)) + 1;
        
    return {
      
        ...compOffDetail,
        leavetype:leavetype,


    }
})
  return (
    <div  >
 
       <Chip label=" Compoff Availability" variant="outlined"  style={{marginLeft:"40%",width:"270px",
      marginBottom:"10px",fontSize:"20px",fontWeight:"600"}}/>
    <>
   < Box sx={{ height: 400, width: '100%', position: "relative", top: "78px" }}>
            
            <DataGrid
                rows={data}
                columns={columns}
                pageSize={10}
                rowsPerPageOptions={[5]}
                components={{ Toolbar: GridToolbar }}
                 
                />
              
        </Box>
        </> 
      
    </div>
  );
}
const columns = [
  {
      field: 'id',
      headerName: 'Id',
      width: 100,

  },

  {
    field: 'leavetype',
    headerName: 'Leavetype',
    width: 220,

},
  {
      field: 'availed_compoff',
      headerName: 'Availed Compoffs',
      width: 220,

  },
  {
      field: 'available_compoff',
      headerName: 'available Compoffs',
      width: 220,

  },
  {
      field: 'requested_compoff',
      headerName: 'Requested Compoffs',
      width: 220,

  },
  {
      field: 'collapsed_compoff',
      headerName: 'Collapsed Compoffs',
      width: 220,


  },
   
   
   
   
 

  
         
   

];
