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
import Modal from '@mui/material/Modal';
import {
    Card,
    Select,
    TextField,
    Typography,
} from "@mui/material";


import UserService from "./userservice";
import { width } from "@mui/system";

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

    const [selectedUser, setSelectedUser] = useState("")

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
        navigate(`/mt/edit-user/` + id)
    }

    console.log(selectedUser)

    // const userId = [
    //     { id: selectedUser },
    // ];


    const style = {
        position: 'relative',
        left: '1%',
        width: 200,
        bgcolor: '#20ad96',
        color: 'white',
        border: '2px solid #000',
        boxShadow: 24,
    }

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
            <Box
                style={{
                    marginLeft: "15%",
                    marginRight: "15%",
                    boxShadow: "5px 10px 18px #888888",
                }}
            >
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 550, justifyContent: "center", margin: "auto" }} aria-label="simple table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#eceff1" }}>
                                <TableCell
                                    align="center"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                                >
                                    Employee Id
                                </TableCell>
                                <TableCell
                                    align="center"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                                >
                                    User Name
                                </TableCell>
                                <TableCell
                                    align="center"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                                >
                                    First Name
                                </TableCell>
                                <TableCell
                                    align="center"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                                >
                                    Last Name
                                </TableCell>
                                <TableCell
                                    align="center"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                                >
                                    Email
                                </TableCell>
                                <TableCell
                                    align="center"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                                >
                                    Department
                                </TableCell>
                                <TableCell
                                    align="center"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                                >
                                    Reports To
                                </TableCell>
                                <TableCell
                                    align="center"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                                >
                                    View
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {userDetails.map((users) => {
                                return (
                                    <TableRow>
                                        <TableCell align="center">{users.employee_id}</TableCell>
                                        <TableCell align="center">{users.username}</TableCell>
                                        <TableCell align="center">{users.first_name}</TableCell>
                                        <TableCell align="center">{users.last_name}</TableCell>
                                        <TableCell align="center">{users.email}</TableCell>
                                        <TableCell align="center">{users.department}</TableCell>
                                        <TableCell align="center">{users.reports_to_name}</TableCell>
                                        <TableCell align="center">
                                            <Button
                                                // onClick={() => handleViewDoc(users.id)}
                                                onClick={() => handleEditUser(users.id)}
                                                sx={style}
                                                variant="contained"
                                                color="success"
                                            >
                                                View</Button>
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>
        </>

    )


};

export default User;