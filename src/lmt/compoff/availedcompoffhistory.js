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
export default function Availedcompoffhistory() {
  const [compOffDetails, setCompoffDetails] = React.useState([]);

  React.useEffect(() => {
    compoffservice
      .getCompoffavaliedlDetails( )
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }, []);
 
 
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
            total_leaves: total_leaves,


    }
})
  return (
    <div style={{position:"relative", top:"80px"}}>
       <>
          <Box sx={{ height: 400, width: '100%', position: "relative", top: "78px" }}>
            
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
      field: 'from_date',
      headerName: 'From_date',
      width: 180,

  },
  {
      field: 'to_date',
      headerName: 'To_date',
      width: 180,

  },
  {
      field: 'leave_type',
      headerName: 'Leavetype',
      width: 180,

  },
  {
      field: 'total_leaves',
      headerName: 'Total Levaes',
      width: 180,


  },
  {
      field: 'level1_approve_or_reject_by',
      headerName: 'Approve/Rejected By',
      width: 180,

  },
  {
      field: 'level1_compoffc_status',
      headerName: 'Compoff Status',
      width: 160,

  },
   
   

  {
      field: 'comment',
      headerName: 'Comment',
      width: 160,


  },

  
         
   

];
