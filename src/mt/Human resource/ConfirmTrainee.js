import React, { useState, useEffect } from 'react';
import { Card } from '@mui/material';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import HRService from "./hrservice";
import Button from "@mui/material/Button"
const hrservice = new HRService();
const initialValues =
{
    location: '',
    employeeName: '',
    designation: '',
    date: null
};
function ConfirmTrainee() {

    const [formValues, setFormValues] = useState(initialValues);
    const [options, setOptions] = useState({
        work_zone: { choices: [] },
        designation: { choices: [] },
        username: { choices: [] },
    });


    const getOptions = () => {
        hrservice
            .getLeaveOptions()
            .then((data) => {
                setOptions(data.options);
            })
            .catch((_) => "There was an error fetching data");
    };

    useEffect(() => {
        getOptions();
    }, []);

    const handleFormValues = (e) => {
        setFormValues({
            ...formValues,
            [e.target.name]: e.target.value
        })
    }

    return (
        <div className="top_menu" >
            <label style={{ top: '15px', position: 'relative', left: '10px' }}><b>Select Location:</b></label>
            <FormControl sx={{ m: 1, minWidth: 170, position: 'relative', left: '7px' }} size="small">

                <Select name="location" value={formValues.location} onChange={handleFormValues}>

                    {options.work_zone.choices.map((name) => (
                        <MenuItem key={name.value} value={name.value}>
                            {name.display_name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl><br />

            <label style={{ top: '10px', position: 'relative', right: '5px' }}><b>New Employee Id:</b></label>
            <TextField size='small' sx={{ width: "170px", left: '2px' }} /><br />

            <label style={{ top: '15px', position: 'relative' }}><b>Employee Name:</b></label>
            <FormControl sx={{ m: 1, minWidth: 170, }} size="small">

                <Select name="employeeName" value={formValues.name} onChange={handleFormValues}>

                {options.username.choices.map((name) => (
                        <MenuItem key={name.value} value={name.value}>
                            {name.display_name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl><br />
            <label style={{ top: '15px', position: 'relative', left: '30px' }}><b>Designation:</b></label>
            <FormControl sx={{ m: 1, minWidth: 170, position: 'relative', left: '30px' }} size="small">

                <Select name="designation" value={formValues.designation} onChange={handleFormValues}>

                    {options.designation.choices.map((name) => (
                        <MenuItem key={name.value} value={name.value}>
                            {name.display_name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl><br />

            <label style={{ top: '5px', position: 'relative', left: '38px' }}><b>From Date:</b></label>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                    value={formValues.date}
                    onChange={(value) => handleFormValues({ target: { name: "date", value: value } })}
                    renderInput={(params) => (
                        <TextField size="small" sx={{ width: "170px", position: 'relative', left: '50px' }} {...params} />
                    )}
                />
            </LocalizationProvider>

            <Button variant="contained" style={{ position: "relative", top: "20px", left: "110px" }}>Convert</Button>
        </div>
    );
}

export default ConfirmTrainee;