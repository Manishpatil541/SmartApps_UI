import React, { useState, useEffect } from "react";
import LeaveService from '../lmtservices'
import Box from '@mui/material/Box';
import { DataGrid, GridToolbar, } from '@mui/x-data-grid';
import CompoffService from "./compoffservice";
import Availcompoff from "./availcompoff";
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import ClearIcon from '@mui/icons-material/Clear';

const compoffservice = new CompoffService();
export default function Availedcompoffhistory({ refreshTableData }) {
    const [compOffDetails, setCompoffDetails] = useState([]);


    function getList() {
        compoffservice
            .getCompoffavaliedlDetails()
            .then((res) => setCompoffDetails(res))
            .catch((err) => console.error(err));
    }
    useEffect(() => {
        getList()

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
        window.fromdateavail = compOffDetail.from_date;
        window.todateavail = compOffDetail.to_date;
        return {
            ...compOffDetail,
            total_leaves: total_leaves,
        }
    })
    return (
        <>
            <Availcompoff refreshTableData={getList} />
            <div style={{ position: "relative", top: "80px" }}>
                <>
                    <Box sx={{ height: 400, width: '100%' }}>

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
        </>);
}
const postManagercomment = (id) => {
    const data = {
        level1_compoffc_status: "Canceled",
    };

    console.log(data)
    compoffservice.patchCancelcompoffAvail(id, data)
        .then((_) => {
            return alert("Cancelled")
        })

};

const columns = [
    {
        field: 'id',
        headerName: 'ID',
        width: 100,
        headerAlign: 'center',
        align: 'center'

    },
    {
        field: 'from_date',
        headerName: 'From Date',
        width: 140,
        headerAlign: 'center',
        align: 'center'

    },
    {
        field: 'to_date',
        headerName: 'To Date',
        width: 140,
        headerAlign: 'center',
        align: 'center'

    },
    {
        field: 'leave_type',
        headerName: 'Leave Type',
        width: 140,
        headerAlign: 'center',
        align: 'center'

    },
    {
        field: 'total_leaves',
        headerName: 'Total Levaes',
        width: 180,
        headerAlign: 'center',
        align: 'center'


    },
    {
        field: 'level1_approve_or_reject_by',
        headerName: 'Approve/Rejected By',
        width: 210,
        headerAlign: 'center',
        align: 'center'

    },
    {
        field: 'level1_compoffc_status',
        headerName: 'Compoff Status',
        width: 200,
        headerAlign: 'center',
        align: 'center'

    },

    {
        field: 'comment',
        headerName: 'Comments',
        width: 140,
        headerAlign: 'center',
        align: 'center'

    },
    {
        field: 'Action',
        headerName: 'Action',
        width: 120,
        headerAlign: 'center',
        align: 'center',
        renderCell: (cellvalues) => {

            const compoffc_status = cellvalues.row.level1_compoffc_status;
            const id = cellvalues.row.id;

            if (compoffc_status === "Requested") {

                return <Tooltip title="Cancel">
                    <IconButton aria-label="Cancel" onClick={() => postManagercomment(id)} >
                        <ClearIcon />
                    </IconButton>
                </Tooltip>;
            }
            if (compoffc_status === "Approved") {
                return <p>Approved</p>
            }
            if (compoffc_status === "Rejected") {
                return <p>Rejected</p>
            }
            else {
                return <p>Cancelled</p>
            }

        },
    }
];
