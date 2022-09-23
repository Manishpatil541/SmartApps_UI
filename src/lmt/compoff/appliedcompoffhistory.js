// import * as React from "react";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";
// import Paper from "@mui/material/Paper";
// import { Card, Typography } from "@mui/material";
// import LeaveService from "../lmtservices";
// import Chip from "@mui/material/Chip";
// import DeleteIcon from '@mui/icons-material/Delete';
// import IconButton from '@mui/material/IconButton';
// import axios from "../../axiosInstance";
// import Tooltip from '@mui/material/Tooltip';
// import { DataGrid } from '@mui/x-data-grid';
// import { TableSortLabel } from '@mui/material'
// import Box from '@mui/material/Box';


// const columns = [
//   {
//     field: 'id',
//     headerName: 'id',
//     width: 100,

//   },
//   {
//     field: 'from_date',
//     headerName: 'from_date',
//     width: 100,

//   },
//   {
//     field: 'to_date',
//     headerName: 'to_date',
//     width: 100,

//   },
//   {
//     field: 'leave_type',
//     headerName: 'Leavetype',
//     width: 100,

//   },
//   {
//     field: 'total_leaves',
//     headerName: 'Total Levaes',
//     width: 120,


//   },
//   {
//     field: 'level1_approve_or_reject_by',
//     headerName: 'Approve/Rejected By',
//     width: 180,

//   },
//   {
//     field: 'level1_compoffc_status',
//     headerName: 'compoff status',
//     width: 160,

//   },
//   {
//     field: 'date_of_expiry',
//     headerName: 'date_of_expiry',
//     width: 160,

//   },
//   {
//     field: 'leave_collapsed',
//     headerName: 'leave_collapsed',
//     width: 160,

//   },
//   {
//     field: 'comment',
//     headerName: 'comment',
//     width: 160,

     
//   },
// ];
// const compoffservice = new LeaveService();
// export default function Appliedcompoffhistory() {
//   const [compOffDetails, setCompoffDetails] = React.useState([]);
//   var date = [];
//   var leavetype = [];
//   React.useEffect(() => {
//     getList();
//   }, []);

//   function getList() {
//     compoffservice
//       .getCompoffDetails()
//       .then((res) => setCompoffDetails(res))
//       .catch((err) => console.error(err));
//   }
//   function deleteuser(id) {

//     return axios.delete(`api/comp_off/apply_compoff/${id}`)
//       .then((res) => {
//         getList();
//         return res.data;

//       });
//   };

//   const data = compOffDetails.map((compOffDetail) => {

     
//     let d = new Date(compOffDetail.from_date);
//     d.setMonth(d.getMonth() + 3);
//     let cc = JSON.stringify(d);
//     const date_of_expiry = cc.substr(1, 10);

//     const date = new Date(compOffDetail.from_date);
//     const date1 = new Date(compOffDetail.to_date);
//     const totalseconds = Math.abs(date1 - date) / 1000;
//     const total_leaves = Math.floor(totalseconds / (60 * 60 * 24)) + 1;

//     return {
//       ...compOffDetail,
//       date_of_expiry: date_of_expiry,
//       total_leaves: total_leaves

      
//     }
    
//   })  
   
// return (
//   <div style={{ position: "relative", top: "80px" }}>


//     <Chip
//       label=" Applied Compoff History"
//       variant="outlined"
//       style={{

//         width: "270px",
//         marginBottom: "10px",
//         fontSize: "20px",
//         fontWeight: "600",
//       }}
//     />
//     <Box sx={{ height: 400, width: '100%' }}>

//       <DataGrid
//         rows={data}
//         columns={columns}
//         pageSize={5}
//         rowsPerPageOptions={[5]}
//         // checkboxSelection
//         disableSelectionOnClick
//         experimentalFeatures={{ newEditingApi: true }}
//       />

//     </Box>
     

//   </div>
// );
// }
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
import ClearIcon from '@mui/icons-material/Clear';
import Box from '@mui/material/Box';
import Button from "@mui/material/Button";
import { DataGrid, GridToolbar, GridToolbarContainer } from '@mui/x-data-grid';
let id, status="Cancelled";

let cancel = "Cancelled";
const compoffservice = new LeaveService();
export default function Appliedcompoffhistory() {
  const [compOffDetails, setCompoffDetails] = React.useState([]);
  const [cancel, setCancel] = React.useState("Cancelled");
  

  React.useEffect(() => {
      getList();
  }, []);

  function getList() {
      compoffservice
          .getCompoffDetails()
          .then((data) => setCompoffDetails(data))
          .catch((err) => console.error(err));
  }


  
  const data = compOffDetails.map((compOffDetail) => {
      let d = new Date(compOffDetail.from_date);
      d.setMonth(d.getMonth() + 3);
      let cc = JSON.stringify(d);
      const date_of_expiry = cc.substr(1, 10);
      const date = new Date(compOffDetail.from_date);
      const date1 = new Date(compOffDetail.to_date);
      const totalseconds = Math.abs(date1 - date) / 1000;
      const total_leaves = Math.floor(totalseconds / (60 * 60 * 24)) + 1;

      window.id = compOffDetail.id;

       window.status=compOffDetail.level1_compoffc_status;
       
      
      return {
        
          ...compOffDetail,
          date_of_expiry: date_of_expiry,
          total_leaves: total_leaves,


      }
  })
   
  return (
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
      </>);
  React.useEffect(() => {
    getList() ;
  }, [ ]);

  function getList() {
    compoffservice
      .getCompoffDetails()
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }
   
   
   
  return (
    <div style={{position:"relative", top:"80px"}}>
      <Card  className="mcompofftab" >
      <Chip
        label=" Applied Compoff History"
        variant="outlined"
        style={{
          // marginLeft: "40%",
          width: "270px",
          marginBottom: "110px",
          fontSize: "20px",
          fontWeight: "600",
        }}
      />
  
      </Card>
    </div>
  );
}
const postManagercomment = (id) => {
  const data = {
level1_compoffc_status: cancel,
  };

  console.log(data)
  compoffservice
      .patchCancelcompoff(id, data)
      .then((_) => {

      })
    
};

 
const columns = [
  {
      field: 'id',
      headerName: 'Id',
      width: 100,

  },
  {
      field: 'from_date',
      headerName: 'From_date',
      width: 140,

  },
  {
      field: 'to_date',
      headerName: 'To_date',
      width: 100,

  },
  {
      field: 'leave_type',
      headerName: 'Leavetype',
      width: 100,

  },
  {
      field: 'total_leaves',
      headerName: 'Total Levaes',
      width: 120,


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
      field: 'date_of_expiry',
      headerName: 'Date_of_expiry',
      width: 160,

  },
  {
      field: 'leave_collapsed',
      headerName: 'Leave_Collapsed',
      width: 160,

  },

  {
      field: 'comment',
      headerName: 'Comment',
      width: 160,


  },

  {
      
      field: 'Action',
      headerName: 'Action',
      renderCell: (cellvalues)=>   {
         
        const a =cellvalues.row.level1_compoffc_status;
      
        if(a==="Requested" )
        {

          return  <Tooltip title="Cancel">
          <IconButton aria-label="Cancel" onClick={()=>postManagercomment(window.id)} >
          <ClearIcon />
        </IconButton>
        </Tooltip>;
        }
        if(a==="Approved" )
        {
          return  <p>Approved</p>
        }
        if(a==="Rejected" )
        {
          return  <p>Rejected</p>
        }
        else
        {
          return  <p>Cancelled</p>
        }
         
       
           
        
      }
         
  },

];
