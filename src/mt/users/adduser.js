import React, { useState, useEffect } from "react";
import Grid from '@mui/material/Grid';
import Chip from "@mui/material/Chip";
import Box from '@mui/material/Box';
import {
    Select,
    TextField,
} from "@mui/material";
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from "@mui/material/MenuItem";
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Button from "@mui/material/Button";
import IconButton from '@mui/material/IconButton';
import UploadFileIcon from '@mui/icons-material/UploadFile';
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
        groups: { choices: [] },
    })
    const [avatar, setAvatar] = useState({})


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

    const handleChange = e => {
        setAvatar(e.target.files[0]);
    }
    console.log(avatar)

    const handleOnSubmit = (e) => {
        e.preventDefault();
        let formData = new FormData()

        console.log(userDetails)

        Object.entries(userDetails).forEach(([k, v]) => {
            // iterate through edited details to add in form data
            formData.append(k, v);
        });
        formData.append("avatar", avatar)
        console.log(formData);

        userservice
            .addUser(formData)
            .then((_) => {
                setUserdetails({})
                // return navigate(`/profile/${profile.id}`);
            })
            .catch((err) => console.error(err));
    }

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
                <Grid columns={16}>
                    <Grid item xs={16}>
                        <TextField
                            style={{

                                marginLeft: 100,
                                marginTop: 30,
                                paddingRight: 200
                            }}
                            label="User Name" name="username"
                            value={userDetails.username}
                            onChange={handleOnChange}
                            required
                            fullWidth
                        />
                        <TextField
                            style={{

                                marginLeft: 100,
                                marginTop: 10,
                                paddingRight: 200
                            }}
                            label="Email" name="email"
                            value={userDetails.email}
                            onChange={handleOnChange}
                            required
                            fullWidth
                        />
                        <TextField
                            style={{

                                marginLeft: 100,
                                marginTop: 10,
                                paddingRight: 200
                            }}
                            label="First Name" name="first_name"
                            value={userDetails.first_name}
                            onChange={handleOnChange}
                            required
                            fullWidth
                        />
                        <TextField
                            style={{

                                marginLeft: 100,
                                marginTop: 10,
                                paddingRight: 200
                            }}
                            label="Last Name" name="last_name"
                            value={userDetails.last_name}
                            onChange={handleOnChange}
                            required
                            fullWidth
                        />
                        <FormControl fullWidth
                            style={{

                                marginLeft: 100,
                                marginTop: 10,
                                paddingRight: 200,
                            }}>
                            <InputLabel>Role</InputLabel>
                            <Select
                                name="role"
                                value={userDetails.role}
                                onChange={handleOnChange}
                                required
                            >
                                {options.role.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <FormControl fullWidth
                            style={{

                                marginLeft: 100,
                                marginTop: 10,
                                paddingRight: 200,
                            }}>

                            <InputLabel>Employee Type</InputLabel>
                            <Select
                                name="employee_type"
                                value={userDetails.employee_type}
                                onChange={handleOnChange}
                                required
                            >
                                {options.employee_type.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <FormControl fullWidth
                            style={{

                                marginLeft: 100,
                                marginTop: 10,
                                paddingRight: 200,
                            }}>

                            <InputLabel id="demo-simple-select-helper-label" >Work Zone</InputLabel>
                            <Select
                                labelId="demo-simple-select-helper-label"
                                id="demo-simple-select-helper"
                                name="work_zone"
                                value={userDetails.work_zone}
                                onChange={handleOnChange}
                                required
                            >
                                {options.work_zone.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <FormControl fullWidth
                            style={{

                                marginLeft: 100,
                                marginTop: 10,
                                paddingRight: 200,
                            }}>

                            <InputLabel>Group</InputLabel>
                            <Select
                                name="groups"
                                value={userDetails.groups}
                                onChange={handleOnChange}
                                required
                            >
                                {options.groups.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <FormControl fullWidth
                            style={{
                                marginLeft: 100,
                                marginTop: 10,
                                paddingRight: 200,
                            }}>

                            <InputLabel> Primary Group</InputLabel>
                            <Select
                                name="primarygroup"
                                value={userDetails.primarygroup}
                                onChange={handleOnChange}
                                required
                            >
                                {options.primarygroup.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={4}>
                        <FormControlLabel
                            style={{

                                marginLeft: 100,
                                marginTop: 10,
                                paddingRight: 200,
                            }}
                            control={<Checkbox
                                defaultUnChecked
                                value={userDetails.is_admin}
                                onChange={handleOnChange} />} label="Is Admin" />
                        <FormControlLabel
                            style={{

                                marginLeft: 100,
                                marginTop: 10,
                                paddingRight: 200,
                            }}
                            control={<Checkbox
                                defaultChecked
                                value={userDetails.is_active}
                                onChange={handleOnChange} />} label="Is Active" />
                        <FormControlLabel
                            style={{

                                marginLeft: 100,
                                marginTop: 10,
                                paddingRight: 200,
                            }}
                            control={<Checkbox
                                defaultUnChecked
                                value={userDetails.is_staff}
                                onChange={handleOnChange} />} label="Is Staff" />
                        <input
                            type="file"
                            name="avatar"
                            id="icon-button-photo"
                            accept="image/png, image/jpeg"
                            onChange={handleChange}
                            required
                        />
                        <FormControl >
                            <label
                                htmlFor="icon-button-photo"
                                style={{ margin: "10px", padding: "5px" }}>
                                Upload image
                                <IconButton
                                    color="primary"
                                    component="span">
                                    <UploadFileIcon />
                                </IconButton>
                            </label>
                        </FormControl>
                    </Grid>
                    <Grid item xs={16}>
                        <TextField
                            style={{
                                marginLeft: 100,
                                marginTop: 5,
                                paddingRight: 200
                            }}
                            label="Password"
                            name="password"
                            value={userDetails.password}
                            onChange={handleOnChange}
                            required
                            fullWidth
                        />
                    </Grid>
                </Grid>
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
                        size="large"
                        onClick={handleOnSubmit}
                        style={{
                            backgroundColor: "blue",
                            color: "white",
                            width: "320px",
                            fontSize: "20px",
                            fontWeight: "550",
                            justifyContent: "center",
                            margin: "auto"
                        }}
                    >
                        Submit
                    </Button>
                </Grid>
            </Box>
        </>)
};

export default AddUser;