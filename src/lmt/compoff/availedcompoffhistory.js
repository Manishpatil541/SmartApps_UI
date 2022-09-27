import React, { useState, useEffect } from "react";
import LeaveService from '../lmtservices'
import Box from '@mui/material/Box';
import { DataGrid, GridToolbar, } from '@mui/x-data-grid';

const compoffservice = new LeaveService();
export default function Availedcompoffhistory() {
    const [compOffDetails, setCompoffDetails] = useState([]);

    useEffect(() => {
        compoffservice
            .getCompoffavaliedlDetails()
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
        window.fromdateavail = compOffDetail.from_date;
        window.todateavail = compOffDetail.to_date;
        return {
            ...compOffDetail,
            total_leaves: total_leaves,
        }
    })
    return (
        <div style={{ position: "relative", top: "80px" }}>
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
        headerName: 'ID',
        width: 100,
        headerAlign: 'center',
        align: 'center'

    },
    {
        field: 'from_date',
        headerName: 'FromDate',
        width: 140,
        headerAlign: 'center',
        align: 'center'

    },
    {
        field: 'to_date',
        headerName: 'ToDate',
        width: 140,
        headerAlign: 'center',
        align: 'center'

    },
    {
        field: 'leave_type',
        headerName: 'LeaveType',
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
        headerName: 'Comment',
        width: 140,
        headerAlign: 'center',
        align: 'center'

    },




];
