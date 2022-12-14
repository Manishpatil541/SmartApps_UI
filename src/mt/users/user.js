import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Grid from '@mui/material/Grid';
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import classes from "../../lmt/home/Home.module.css"


import UserService from "./userservice";


const userservice = new UserService();


function User() {
    const [userDetails, setUserdetails] = useState([]);
    const [options, setOptions] = useState({
        work_zone: { choices: [] },
        employee_type: { choices: [] },
        role: { choices: [] },
        primarygroup: { choices: [] },
        reports_to: { choices: [] },
        designation: { choices: [] },
        sex: { choices: [] },
        material_status: { choices: [] },

    })

    const navigate = useNavigate();


    const getUserList = () => {
        userservice
            .getUserDetails()
            .then((res) => setUserdetails(res))
            .catch((err) => console.error(err));
    }

    console.log(userDetails);

    const getOptions = () => {
        userservice
            .getUserOptions()
            .then((data) => {
                setOptions(data.options);
            })
            .catch((error) => {
                console.log(error);
            });
    }

    useEffect(() => {
        getUserList();
        getOptions();
    }, []) //eslint-disable-line react-hooks/exhaustive-deps


    const handleEditUser = (id) => {
        // setSelectedUser(id);
        navigate(`/mt/edit/` + id)
    }


    const style = {
        position: 'relative',
        left: '1%',
        width: 200,
        bgcolor: '#20ad96',
        color: 'white',
        border: '2px solid #000',
        boxShadow: 24,
    }

    const data = userDetails.map((values, index) => {

        return {
            ...values,
            SL_NO: index + 1,
        }
    })

    const columns = [
        {
            field: "SL_NO",
            width: 170,
            headerAlign: "center",
            align: "center",
            headerClassName: "super-app-theme--header",
            renderHeader: (params) => (
                <strong className={classes.tablehead}>{"Serial No"}</strong>
            ),
        },
        {
            field: "employee_id",
            width: 210,
            headerAlign: "center",
            align: "center",
            headerClassName: "super-app-theme--header",
            renderHeader: (params) => (
                <strong className={classes.tablehead}>{"Employee ID"}</strong>
            ),
        },
        {
            field: "first_name",
            width: 200,
            headerAlign: "center",
            align: "center",
            headerClassName: "super-app-theme--header",
            renderHeader: (params) => (
                <strong className={classes.tablehead}>{"First Name"}</strong>
            ),
        },
        {
            field: "last_name",
            width: 200,
            headerAlign: "center",
            align: "center",
            headerClassName: "super-app-theme--header",
            renderHeader: (params) => (
                <strong className={classes.tablehead}>{"Last Name"}</strong>
            ),
        },
        {
            field: "email",
            width: 200,
            headerAlign: "center",
            align: "center",
            headerClassName: "super-app-theme--header",
            renderHeader: (params) => (
                <strong className={classes.tablehead}>{"Email ID"}</strong>
            ),
        },

        {
            field: "department",
            width: 210,
            headerAlign: "center",
            align: "center",
            headerClassName: "super-app-theme--header",
            renderHeader: (params) => (
                <strong className={classes.tablehead}>{"Department"}</strong>
            ),
        },

        {
            field: "id",
            width: 170,
            headerAlign: "center",
            align: "center",
            headerClassName: "super-app-theme--header",
            renderHeader: (params) => (
                <strong className={classes.tablehead}>{"View"}</strong>
            ),
            renderCell: (cellvalues) => {
                const id = cellvalues.row.id;
                return (
                    <Button
                        // onClick={() => handleViewDoc(users.id)}
                        onClick={() => handleEditUser(id)}
                        sx={style}
                        variant="contained"
                        color="success"
                    >
                        View</Button>
                );
            }
        },
    ];

    return (
        <>
            <Grid
                container
                direction="row"
                justifyContent="center"
                alignItems="center"
                paddingTop={5}
                paddingBottom={5}
            >
                <Button
                    variant="contained"
                    onClick={(_) => {
                        navigate(`/mt/adduser`);
                    }}
                >
                    Add User</Button>
            </Grid>
            <Grid
                container
                direction="row"
                justifyContent="center"
                alignItems="center">
                <Box
                    sx={{
                        height: 667,
                        width: "71%",

                        top: "60px",
                        "& .super-app-theme--header": {
                            backgroundColor: "#20ad96",
                        },
                    }}
                >
                    <DataGrid
                        rows={data}
                        columns={columns}
                        pageSize={10}
                        rowsPerPageOptions={[10]}
                        components={{ Toolbar: GridToolbar }}
                        disableColumnSelector
                        disableDensitySelector
                    />
                </Box>
            </Grid>
        </>
    );
}


export default User;