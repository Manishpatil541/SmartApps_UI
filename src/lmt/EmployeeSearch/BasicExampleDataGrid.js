import * as React from 'react';
import Box from '@mui/material/Box';
import { DataGrid, GridToolbar, GridToolbarContainer } from '@mui/x-data-grid';
import LeaveService from "../lmtservices";
import { Icon } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import axios from "../../axiosInstance";
import Checkbox from "@material-ui/core/Checkbox";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Button from "@mui/material/Button";
import ClearIcon from '@mui/icons-material/Clear';
 
const compoffservice = new LeaveService();
let id, status;

let cancel = "Cancelled";
export default function BasicExampleDataGrid() {
    const [compOffDetails, setCompoffDetails] = React.useState([]);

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

        id = compOffDetail.id;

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
                    pageSize={5}
                    rowsPerPageOptions={[5]}
                />
            </Box>
        </>);
 
 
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
        headerName: 'id',
        width: 100,

    },
    {
        field: 'from_date',
        headerName: 'from_date',
        width: 140,

    },
    {
        field: 'to_date',
        headerName: 'to_date',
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
        headerName: 'compoff status',
        width: 160,

    },
    {
        field: 'date_of_expiry',
        headerName: 'date_of_expiry',
        width: 160,

    },
    {
        field: 'leave_collapsed',
        headerName: 'leave_collapsed',
        width: 160,

    },

    {
        field: 'comment',
        headerName: 'comment',
        width: 160,
  

    },

    {
        
        field: 'Action',
        headerName: 'Action',
        value:id,
        renderCell: (params: GridRenderCellParams< >) => (
            <strong>
                
            {window.status==="Cancelled"?"Cancelled":
                <Button
                    variant="contained"
                    size="small"
                     
                    //tabIndex={params.hasFocus ? 0 : -1}
                    onClick={()=>postManagercomment(id)}
                >
                    Cancel
        </Button>}
            </strong>
        ),
    },

];
