import React, { useState, useEffect } from "react";
import Grid from '@mui/material/Grid';
import Chip from "@mui/material/Chip";
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import {
    Select,
    TextField,
} from "@mui/material";
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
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
    console.log(userDetails.date_of_joining)
    console.log(userDetails.date_of_birth)

    // const moment = require('moment');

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
            <Box sx={{ width: '100%' }}>
                <Grid container columns={{ xs: 4, sm: 8, md: 12 }}>
                    <Grid item xs={4} >
                        <TextField
                            style={{ margin: "10px", padding: "5px", }}
                            label="User Name"
                            name="username"
                            value={userDetails.username}
                            onChange={handleOnChange}
                            required
                            fullWidth
                        />
                    </Grid>
                    <Grid item xs={4}>
                        <TextField
                            style={{ margin: "10px", padding: "5px" }}
                            label="Email"
                            name="email"
                            value={userDetails.email}
                            onChange={handleOnChange}
                            required
                            fullWidth
                        />
                    </Grid>
                    <Grid item xs={4}>
                        <TextField
                            style={{ margin: "10px", padding: "5px", width: "98%" }}
                            label="First Name"
                            name="first_name"
                            value={userDetails.first_name}
                            onChange={handleOnChange}
                            required
                        />
                    </Grid>
                </Grid>
                <Grid container columns={{ xs: 4, sm: 8, md: 12 }}>
                    <Grid item xs={4}>
                        <TextField
                            style={{ margin: "10px", padding: "5px" }}
                            label="Last Name"
                            name="last_name"
                            value={userDetails.last_name}
                            onChange={handleOnChange}
                            required
                            fullWidth
                        />
                    </Grid>
                    <Grid item xs={4}>
                        <FormControl fullWidth>
                            <InputLabel>Role</InputLabel>
                            <Select
                                style={{ margin: "15px", width: "98%" }}
                                name="role"
                                value={userDetails.role}
                                onChange={handleOnChange}

                            >
                                {options.role.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={4}>
                        <TextField
                            style={{ margin: "10px", padding: "5px", width: "98%" }}
                            label="Employee ID"
                            name="employee_id"
                            value={userDetails.employee_id}
                            onChange={handleOnChange}
                            required
                        />
                    </Grid>
                </Grid>
                <Grid container columns={{ xs: 4, sm: 8, md: 12 }}>
                    <Grid item xs={4}>
                        <FormControl fullWidth>
                            <InputLabel>Employee Type</InputLabel>
                            <Select
                                style={{ margin: "15px", width: "97.5%" }}
                                name="employee_type"
                                value={userDetails.employee_type}
                                onChange={handleOnChange}
                            >
                                {options.employee_type.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={4}>
                        <FormControl fullWidth>
                            <InputLabel>Work Zone</InputLabel>
                            <Select
                                style={{ margin: "15px", width: "98%" }}
                                name="work_zone"
                                value={userDetails.work_zone}
                                onChange={handleOnChange}
                            >
                                {options.work_zone.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={4}>
                        <FormControl fullWidth>
                            <InputLabel>Primary Group</InputLabel>
                            <Select
                                style={{ margin: "15px", width: "95%" }}
                                name="primarygroup"
                                value={userDetails.primarygroup}
                                onChange={handleOnChange}
                            >
                                {options.primarygroup.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
                <Grid container columns={{ xs: 4, sm: 8, md: 12 }}>
                    <Grid item xs={4}>
                        <TextField
                            style={{ margin: "10px", padding: "5px" }}
                            label="Language"
                            name="language"
                            value={userDetails.language}
                            onChange={handleOnChange}
                            required
                            fullWidth
                        />
                    </Grid>
                    <Grid item xs={4}>
                        <TextField
                            style={{ margin: "10px", padding: "5px", width: "100%" }}
                            label="Access Key"
                            name="access_key"
                            value={userDetails.access_key}
                            onChange={handleOnChange}
                            required
                            fullwidth
                        />
                    </Grid>
                    <Grid item xs={4}>
                        <TextField
                            style={{ margin: "12px", width: "96%", paddingTop: "3px" }}
                            label="Department"
                            name="department"
                            value={userDetails.department}
                            onChange={handleOnChange}
                            required
                            fullWidth
                        />
                    </Grid>
                </Grid>
                <Grid container columns={{ xs: 4, sm: 8, md: 12 }}>
                    <Grid item xs={4}>
                        {/* <FormControl fullWidth>
                            <InputLabel>Reports To</InputLabel>
                            <Select
                                style={{ margin: "15px", width: "97.5%" }}
                                name="reports_to"
                                value={userDetails.reports_to}
                                onChange={handleOnChange}
                            >
                                {options.reports_to.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl> */}
                    </Grid>
                    <Grid item xs={4}>
                        <FormControl fullWidth>
                            <InputLabel>Groups</InputLabel>
                            <Select
                                style={{ margin: "15px", width: "98%" }}
                                name="groups"
                                value={userDetails.groups}
                                onChange={handleOnChange}
                            >
                                {options.groups.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={4}>
                        <FormControl fullWidth>
                            <InputLabel>Sex</InputLabel>
                            <Select
                                style={{ margin: "15px", width: "95%" }}
                                name="sex"
                                value={userDetails.sex}
                                onChange={handleOnChange}
                            >
                                {options.sex.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
                <Grid container columns={{ xs: 4, sm: 8, md: 12 }}>
                    <Grid item xs={4} >
                        <TextField
                            style={{ margin: "10px", padding: "5px", }}
                            label="Employee Grade"
                            name="employee_grade"
                            value={userDetails.employee_grade}
                            onChange={handleOnChange}
                            required
                            fullWidth
                        />
                    </Grid>
                    <Grid item xs={4}>
                        <TextField
                            style={{ margin: "10px", padding: "5px" }}
                            label="Password"
                            name="password"
                            value={userDetails.password}
                            onChange={handleOnChange}
                            required
                            fullWidth
                        />
                    </Grid>
                    <Grid item xs={4}>
                        <input
                            type="file"
                            name="avatar"
                            id="icon-button-photo"
                            accept="image/png, image/jpeg"
                            onChange={handleChange}
                        />
                        <FormControl >
                            <label htmlFor="icon-button-photo" style={{ margin: "10px", padding: "5px" }}>
                                Upload image
                                <IconButton color="primary" component="span">
                                    <UploadFileIcon />
                                </IconButton>
                            </label>
                        </FormControl>
                    </Grid>
                </Grid>
                <Grid container columns={{ xs: 4, sm: 8, md: 12 }}>

                    {/* <Grid item xs={4} >
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DesktopDatePicker
                                // style={{ margin: "10px", padding: "5px" }}
                                sx={{ fullWidth: true }}
                                variant="outlined"
                                size="small"
                                label="Date of Joining"
                                name="date_of_joining"
                                value={userDetails.date_of_joining}
                                onChange={(value) => handleOnChange({ target: { name: "date_of_joining", value: moment(value).format('YYYY-MM-DD') } })}
                                renderInput={(params) => <TextField size="small" {...params} />}
                                required
                                fullWidth
                            />
                        </LocalizationProvider>
                    </Grid>
                    <Grid item xs={4}>
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DesktopDatePicker
                                // sx={{ fullWidth: true }}
                                variant="outlined"
                                size="small"
                                label="Date of Birth"
                                name="date_of_birth"
                                value={userDetails.date_of_birth}
                                onChange={(value) => handleOnChange({ target: { name: "date_of_birth", value: moment(value).format('YYYY-MM-DD') } })}
                                renderInput={(params) => <TextField size="small" {...params} />}
                                required
                            />
                        </LocalizationProvider>
                    </Grid> */}
                    <Grid item xs={4}>
                        <FormControlLabel
                            control={<Checkbox
                                style={{ marginLeft: "25px", padding: "5px" }}
                                defaultChecked
                                value={userDetails.is_admin}
                                onChange={handleOnChange} />} label="Is Admin" />
                    </Grid>
                </Grid>

                {/* 
        

                
  
                    
                   
                   
    
    
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Title"
                        name="title"
                        value={userDetails.title}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Secondary Email ID "
                        name="secondary_email_id"
                        value={userDetails.secondary_email_id}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Other Email ID "
                        name="other_email_id"
                        value={userDetails.other_email_id}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Home Phone"
                        name="home_phone"
                        value={userDetails.home_phone}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Office Phone"
                        name="office_phone"
                        value={userDetails.office_phone}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Mobile Phone"
                        name="mobile_phone"
                        value={userDetails.mobile_phone}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Secondary Phone"
                        name="secondary_phone"
                        value={userDetails.secondary_phone}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Country"
                        name="country"
                        value={userDetails.country}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="State"
                        name="state"
                        value={userDetails.state}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Region"
                        name="region"
                        value={userDetails.region}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Street"
                        name="street"
                        value={userDetails.street}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Postal Code"
                        name="postal_code"
                        value={userDetails.postal_code}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Employee Grade"
                        name="employee_grade"
                        value={userDetails.employee_grade}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Employee Email"
                        name="employee_email"
                        value={userDetails.employee_email}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Employee Personal Email"
                        name="employee_personal_email"
                        value={userDetails.employee_personal_email}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Employee Linkdin ID"
                        name="employee_linkdin_id"
                        value={userDetails.employee_linkedin_id}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Permanent Address"
                        name="permanent_address"
                        value={userDetails.permanent_address}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Blood Group"
                        name="blood_group"
                        value={userDetails.blood_group}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Present Address"
                        name="present_address"
                        value={userDetails.present_address}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Contact Number"
                        name="contact_number"
                        value={userDetails.contact_number}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Emergency Contact Number 01"
                        name="emergrncy_contact_number_01"
                        value={userDetails.emmergency_contact_number_01}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Emergency Contact Number 01 Name"
                        value={userDetails.emmergency_contact_number_01_name}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Emergency Contact Number 01 Relation"
                        value={userDetails.emmergency_contact_number_01_relation}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Emergency Contact Number 02"
                        value={userDetails.emmergency_contact_number_02}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Emergency Contact Number 02 name"
                        value={userDetails.emmergency_contact_number_02_name}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Emergency Contact Number 02 Relation"
                        value={userDetails.emmergency_contact_number_02_relation}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Fax"
                        value={userDetails.fax}
                        onChange={handleOnChange}
                        required
                    />

                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Passport Number"
                        value={userDetails.passport_number}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Passport Validity"
                        value={userDetails.passport_validity}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Valid Visa"
                        value={userDetails.valid_VISA}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Pan Number"
                        value={userDetails.pan_number}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="UAN Number"
                        value={userDetails.uan_number}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Adhar Number"
                        value={userDetails.adhar_number}
                        onChange={handleOnChange}
                        required
                    />
                    <FormControl fullWidth>
                        <InputLabel id="demo-simple-select-label">Marital Status</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            label="User Type"
                            value={userDetails.material_status}
                            onChange={handleOnChange}
                        >
                            {options.material_status.choices.map((name) => (
                                <MenuItem key={name.value} value={name.value}>
                                    {name.display_name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Bank Account Number"
                        value={userDetails.bank_account_number}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Bank Branch and Address"
                        value={userDetails.bank_branch_and_address}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Bank Branch and Address"
                        value={userDetails.bank_branch_and_address}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Employee PF"
                        value={userDetails.employee_pf}
                        onChange={handleOnChange}
                        required
                    />
                    <TextField style={{ paddingRight: "15px", width: "100%" }}
                        label="Employee ESI"
                        value={userDetails.employee_esi}
                        onChange={handleOnChange}
                        required
                    />
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DesktopDatePicker
                            sx={{ fullWidth: true }}
                            variant="outlined"
                            size="small"
                            label="Date of Joining"
                            value={userDetails.date_of_joining}
                            onChange={(value) => handleOnChange({ target: { name: "date_of_joining", value: value } })}
                            renderInput={(params) => <TextField size="small" {...params} />}
                            required
                        />
                    </LocalizationProvider>
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DesktopDatePicker
                            sx={{ fullWidth: true }}
                            variant="outlined"
                            size="small"
                            label="Date of Confirmation"
                            value={userDetails.date_of_confirmation}
                            onChange={(value) => handleOnChange({ target: { name: "date_of_confirmation", value: value } })}
                            renderInput={(params) => <TextField size="small" {...params} />}
                            required
                        />
                    </LocalizationProvider>
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DesktopDatePicker
                            sx={{ fullWidth: true }}
                            variant="outlined"
                            size="small"
                            label="Date of Birth"
                            value={userDetails.date_of_birth}
                            onChange={(value) => handleOnChange({ target: { name: "date_of_birth", value: value } })}
                            renderInput={(params) => <TextField size="small" {...params} />}
                            required
                        />
                    </LocalizationProvider>
                    <FormControlLabel
                        control={<Checkbox
                            defaultChecked
                            value={userDetails.is_admin}
                            onChange={handleOnChange} />} label="Is Admin" />

                </Grid>
                 */}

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
        </>
    )

};

export default AddUser;