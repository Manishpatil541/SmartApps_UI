import React, { useState, useEffect } from "react";
import Grid from '@mui/material/Grid';
import Chip from "@mui/material/Chip";

import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import {
    Card,
    Select,
    TextField,
    Typography,
} from "@mui/material";
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from "@mui/material/MenuItem";


import { useFormData } from '../../common/field';
import UserService from "./userservice";


const userservice = new UserService();



function AddUser() {

    const [userDetails, setUserdetails, handleOnChange] = useFormData({});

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

    const [submitted, setSubmitted] = useState(false);


    const getOptions = () => {
        userservice
            .getUserOptions()
            .then((data) => {
                setOptions(data.options);
            })
            .catch((err) => console.error(err));
    };

    useEffect(() => {
        getOptions();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    console.log(options)

    const addEvent = (e) => {
        userservice
            .addUser(userDetails)
            .then((_) => {
                setUserdetails({})
                // return navigate(`/profile/${profile.id}`);
            })
            .catch((err) => console.error(err));

        e.preventDefault();
    };

    const Item = styled(Paper)(({ theme }) => ({
        backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
        ...theme.typography.body2,
        padding: theme.spacing(1),
        textAlign: 'center',
        color: theme.palette.text.secondary,
    }));

    return (
        <>
            <Grid
                container
                direction="row"
                justifyContent="center"
                alignItems="center"
            >
                <Chip
                    label="Add New User"
                    variant="outlined"
                    style={{
                        backgroundColor: "#20ad96",
                        color: "white",
                        width: "340px",
                        fontSize: "20px",
                        fontWeight: "600",
                    }}
                /></Grid>
            <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={2}>
                    <Grid
                        container
                        direction="row"
                        marginLeft={5}
                        marginTop={5}
                        marginBottom={5}
                    // width="auto"
                    >
                        <TextField style={{ paddingRight: "15px", width: "100%" }}
                            label="User Name"
                            value={userDetails.username}
                            onChange={handleOnChange}
                            required
                        />
                        <TextField style={{ paddingRight: "15px", width: "100%" }}
                            label="Email"
                            value={userDetails.email}
                            onChange={handleOnChange}
                            required
                        />
                        <TextField style={{ paddingRight: "15px", width: "100%" }}
                            label="First Name"
                            value={userDetails.first_name}
                            onChange={handleOnChange}
                            required
                        />
                        <TextField style={{ paddingRight: "15px", width: "100%" }}
                            label="Last Name"
                            value={userDetails.last_name}
                            onChange={handleOnChange}
                            required
                        />
                        <TextField style={{ paddingRight: "15px", width: "100%" }}
                            label="Role"
                            value={userDetails.role}
                            onChange={handleOnChange}
                            required
                        />
                        <TextField style={{ paddingRight: "15px", width: "100%" }}
                            label="Employee ID"
                            value={userDetails.employee_id}
                            onChange={handleOnChange}
                            required
                        />
                        <TextField style={{ paddingRight: "15px", width: "100%" }}
                            label="Employee Type"
                            value={userDetails.employee_type}
                            onChange={handleOnChange}
                            required
                        />
                        <TextField style={{ paddingRight: "15px", width: "100%" }}
                            label="Language"
                            value={userDetails.language}
                            onChange={handleOnChange}
                            required
                        />
                        <TextField style={{ paddingRight: "15px", width: "100%" }}
                            label="Access Key"
                            value={userDetails.access_key}
                            onChange={handleOnChange}
                            required
                        />
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label">Reports To</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                label="User Type"
                                value={userDetails.reports_to}
                                onChange={handleOnChange}
                            >
                                {options.reports_to.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                    </Grid>
                </Grid>
            </Box>
        </>
    )

};

export default AddUser;