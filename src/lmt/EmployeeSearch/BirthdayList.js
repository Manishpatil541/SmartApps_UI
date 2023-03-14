import React, { useEffect, useState } from 'react';
import EmployeeSearchService from './EmployeeSearchService';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Box, Chip, Grid, TextField } from '@mui/material';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';

const EmployeeSearchServices = new EmployeeSearchService()
function BirthdayList(props) {
    const [date, setDate] = useState([])

    useEffect(() => {
        EmployeeSearchServices.getBirthdayDates()
            .then((res) => setDate(res))
            .catch((err) => console.log(err))
    }, [])
    const rows = date.map((data, index) => {
        return {
            ...data,
            index: index + 1,
            name: data.username,
            month: data.date_of_birth,
        };
    })

    const columns = [
        {
            field: "index",
            width: 250,
            headerAlign: "center",
            align: "center",
            headerClassName: "super-app-theme--header",
            renderHeader: (params) => (
                <strong>
                    {'Sl.No '}
                </strong>
            ),
        },
        {
            field: "name",
            width: 300,
            headerAlign: "center",
            align: "center",
            headerClassName: "super-app-theme--header",
            renderHeader: (params) => (
                <strong>
                    {"Name"}
                </strong>
            ),
        },
        {
            field: "month",
            width: 300,
            headerAlign: "center",
            align: "center",
            headerClassName: "super-app-theme--header",
            renderHeader: (params) => (
                <strong>
                    {"Date"}
                </strong>
            ),
        },
    ]


    return (
        <div>
            <Grid
                container
                direction="row"
                justifyContent="center"
                alignItems="center"
            >
                <Box
                    sx={{
                        height: 500,
                        width: "50%",
                        position: "relative",
                        top: "60px",
                        "& .super-app-theme--header": {
                            backgroundColor: "#20ad96",
                        },
                    }}
                >
                    <Grid
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center"
                    >
                        <Chip sx={{ width: '300px', fontSize: '24px', mb: 4, backgroundColor: "#20ad96", color: 'white' }} label="Birthday List"></Chip>
                    </Grid>
                    <DataGrid
                        rows={rows}
                        columns={columns}
                        pageSize={10}
                        rowsPerPageOptions={[10]}
                        components={{ Toolbar: GridToolbar }}
                        disableDensitySelector
                    />
                </Box>
            </Grid>
        </div>
    );
}

export default BirthdayList;
 