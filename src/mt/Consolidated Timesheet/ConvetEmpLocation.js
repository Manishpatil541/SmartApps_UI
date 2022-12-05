import React, { useContext, useEffect, useState } from 'react';
import { Autocomplete, Box, Button, FormControl, Grid, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import HRService from './consolidatedservice';
import EmployeeSearchService from '../../lmt/EmployeeSearch/EmployeeSearchService';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import moment from "moment"
import { ToastContext } from '../../providers/ToastProvider';
import { Toast } from "primereact/toast";

const service = new HRService();
const EmployeeSearchservice = new EmployeeSearchService();
function ConvetEmployeeLocation() {

    const initialValues = {
        location: "",
        relieve_date: null,
        date_of_joining_other_location: null,
        employeeType: ''
    }
    const [empolyeNames, setEmpolyeNames] = useState([]);
    const [selectedEmployee, setSeletedEmployee] = useState(null);
    const [formValues, setFormvalues] = useState(initialValues);
    const [showError, setShowError] = useState(true);
    const toast = useContext(ToastContext);
    const [options, setOptions] = useState({
        username: { choices: [] },
        work_zone: { choices: [] },
        employee_type: { choices: [] },
    });

    const handleFormValues = (e) => {
        setFormvalues({
            ...formValues,
            [e.target.name]: e.target.value
        })
    }

    function getList() {
        EmployeeSearchservice.getProfile()
            .then(res => setEmpolyeNames(res))
            .catch(err => console.error(err));
    }
    const getOptions = () => {
        service
            .getConvertEmployeeOptions()
            .then((data) => {
                setOptions(data.options);
            })
            .catch((_) => "There was an error fetching data");
    };

    useEffect(() => {
        getOptions();
        getList();
    }, []);



    const namesFilter = empolyeNames.filter((d) => d.employee_type === "Permanent")
    const filterdLocation = options.work_zone.choices.filter((d) => d.value !== "India")
    const names = namesFilter.map((d) => {
        return { label: d.username, id: d.id }
    })
    const relieve_dateConvert = moment(formValues.relieve_date).format("YYYY-MM-DD")
    const date_of_joining_other_locationConvert = moment(formValues.date_of_joining_other_location).format("YYYY-MM-DD")


    const formSubmit = () => {
        onChangeBlur()

        const data = {
            work_zone: formValues.location,
            relieve_date: relieve_dateConvert,
            date_of_joining_other_location: date_of_joining_other_locationConvert,
            username: selectedEmployee.label,
            employee_type: formValues.employeeType
        }
        console.log(data)
        service
            .postConvertEmployee(data, selectedEmployee.id)
            .then((_) => {
                setFormvalues(initialValues)
                setSeletedEmployee(null)
                toast.showSuccess(`Converted to ${formValues.location}`)

            })
            .catch((err) => {
                console.log(err)

            })
    }
    return (
        <div>

            <Grid
                container
                direction="column"
                justifyContent="center"
                alignItems="center"
            > <Grid item>
                    <Autocomplete
                        disablePortal
                        options={names}
                        value={selectedEmployee}

                        onChange={(event, value) => setSeletedEmployee(value)}
                        sx={{ width: 300, position: "relative", top: "20px" }}
                        renderInput={(params) => <TextField   {...params} label="Search Employee" />}
                    />

                </Grid>
                <Grid item sx={{ mt: 4, minWidth: 300 }} >
                    <FormControl fullWidth >
                        <InputLabel>Select Location</InputLabel>
                        <Select value={formValues.location} onChange={handleFormValues} name="location" label="Select Location">
                            {filterdLocation.map((name) => (
                                <MenuItem key={name.value} value={name.value}  >
                                    {name.display_name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    {isValid && <p style={{ color: "red", textAlign: "center" }}>Please select the location</p>}
                </Grid>
                <Grid item sx={{ mt: 2, minWidth: 300 }} >
                    <FormControl fullWidth >
                        <InputLabel>Employee Type</InputLabel>
                        <Select value={formValues.employeeType} onChange={handleFormValues} name="employeeType" label="employeeType">
                            {options.employee_type.choices.map((name) => (
                                <MenuItem key={name.value} value={name.value}  >
                                    {name.display_name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item sx={{ mt: 2 }} >
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DesktopDatePicker label="Relieve Date" disableFuture
                            value={formValues.relieve_date}
                            onChange={(value) => handleFormValues({ target: { name: "relieve_date", value: value } })}
                            renderInput={(params) => (
                                <TextField size="small" sx={{ minWidth: 300 }}   {...params} />
                            )} />
                    </LocalizationProvider>
                </Grid>
                <Grid item sx={{ mt: 2 }} >
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DesktopDatePicker label="Joining Date"
                            disableFuture
                            value={formValues.date_of_joining_other_location}
                            onChange={(value) => handleFormValues({ target: { name: "date_of_joining_other_location", value: value } })}
                            renderInput={(params) => (
                                <TextField size="small" sx={{ minWidth: 300 }}     {...params} />
                            )}
                        />
                    </LocalizationProvider>
                </Grid>
                <Toast ref={toast} />
                <Grid item sx={{ mt: 4 }} >
                    <Button variant='contained' onClick={formSubmit}>Convert</Button>
                </Grid>
            </Grid>

        </ div>
    );
}

export default ConvetEmployeeLocation;