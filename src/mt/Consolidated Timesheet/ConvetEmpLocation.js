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
import { useFormik } from "formik";
import * as Yup from "yup";

const service = new HRService();
const EmployeeSearchservice = new EmployeeSearchService();
function ConvetEmployeeLocation() {

    const formik = useFormik({
        initialValues: {
            location: "",
            relieve_date: null,
            date_of_joining_other_location: null,
            employeeType: "",
            selectedEmployee: ""
        },
        onSubmit: (values) => {
            const data = {
                work_zone: formik.values.location,
                relieve_date: relieve_dateConvert,
                date_of_joining_other_location: date_of_joining_other_locationConvert,
                username: selectedEmployee.label,
                employee_type: formik.values.employeeType
            }

            service
                .postConvertEmployee(data, selectedEmployee.id)
                .then((_) => {
                    setSeletedEmployee(null)
                    formik.resetForm();
                    toast.showSuccess(`Converted to ${formik.values.location}`)

                })
                .catch((err) => {
                    console.log(err)

                })
        },
        validationSchema: Yup.object({
            location: Yup.string().required("Location   is required"),
            relieve_date: Yup.string().required("Relieve Date   is required").nullable(true),
            date_of_joining_other_location: Yup.string().required("Joining Date is required").nullable(true),
            employeeType: Yup.string()
                .required("Employee Type is required"),
        }),
    });

    const [empolyeNames, setEmpolyeNames] = useState([]);
    const [selectedEmployee, setSeletedEmployee] = useState(null);
    const toast = useContext(ToastContext);
    const [options, setOptions] = useState({
        username: { choices: [] },
        work_zone: { choices: [] },
        employee_type: { choices: [] },
    });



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
    const relieve_dateConvert = moment(formik.values.relieve_date).format("YYYY-MM-DD")
    const date_of_joining_other_locationConvert = moment(formik.values.date_of_joining_other_location).format("YYYY-MM-DD")


    const formSubmit = () => {
        formik.handleSubmit()

    }
    return (
        <div>

            <Grid
                container
                direction="row"
                justifyContent="center"
                alignItems="center"
            >
                <Grid
                    container
                    direction="row"
                    justifyContent="center"
                    alignItems="center">
                    <Autocomplete
                        disablePortal
                        options={names}
                        value={selectedEmployee}
                        onChange={(event, value) => setSeletedEmployee(value)}
                        sx={{ width: 300 }}
                        renderInput={(params) => <TextField   {...params} label="Search Employee" />}
                    />

                </Grid>
                <Grid sx={{ mt: 2,minWidth: 300  }}
                    container
                    direction="row"
                    justifyContent="center"
                    alignItems="center" >
                    <FormControl fullWidth sx={{ maxWidth: 300 }} >
                        <InputLabel>Select Location</InputLabel>
                        <Select value={formik.values.location} onBlur={formik.handleBlur}
                            onChange={formik.handleChange} name="location" label="Select Location">
                            {filterdLocation.map((name) => (
                                <MenuItem key={name.value} value={name.value}     >
                                    {name.display_name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    {formik.touched.location && formik.errors.location ? <p style={{ color: "red" }}>
                        {formik.errors.location}</p> : null}
                </Grid>
 
                <Grid item sx={{ mt: 4, minWidth: 300 }} >
                    <FormControl fullWidth >
                        <InputLabel>Employee Type</InputLabel>
                        <Select name="employeeType" label="EmployeeType" value={formik.values.employeeType}
                            onChange={formik.handleChange} onBlur={formik.handleBlur}>
                             {options.employee_type.choices.map((name) => (
                                <MenuItem key={name.value} value={name.value}   >
                                    {name.display_name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    {formik.touched.employeeType && formik.errors.employeeType ? <p style={{ color: "red" }}>
                        {formik.errors.employeeType}</p> : null}
                </Grid>
                <Grid sx={{ mt: 2 }}
                    container
                    direction="row"
                    justifyContent="center"
                    alignItems="center">
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DesktopDatePicker label="Relieve Date" disableFuture
                            value={formik.values.relieve_date}
                            onChange={(value) => formik.handleChange({ target: { name: "relieve_date", value: value } })}
                            renderInput={(params) => (
                                <TextField size="small" onBlur={formik.handleBlur} sx={{ minWidth: 300 }}   {...params} />
                            )} />
                    </LocalizationProvider>
                    {formik.touched.relieve_date && formik.errors.relieve_date ? <p style={{ color: "red" }}>
                        {formik.errors.relieve_date}</p> : null}
                </Grid>
                <Grid item sx={{ mt: 2 }}
                    container
                    direction="row"
                    justifyContent="center"
                    alignItems="center" >
                    <LocalizationProvider dateAdapter={AdapterDateFns}  >
                        <DesktopDatePicker label="Joining Date"
                            disableFuture
                            value={formik.values.date_of_joining_other_location}
                            onChange={(value) => formik.handleChange({ target: { name: "date_of_joining_other_location", value: value } })}
                            renderInput={(params) => (
                                <TextField size="small" sx={{ minWidth: 300 }}    {...params} />
                            )}
                        />
                    </LocalizationProvider>

                    {formik.touched.date_of_joining_other_location && formik.errors.date_of_joining_other_location ? <p style={{ color: "red" }}>
                        {formik.errors.date_of_joining_other_location}</p> : null}
                </Grid>
                <Toast ref={toast} />
                <Grid item sx={{ mt: 4 }}
                    container
                    direction="row"
                    justifyContent="center"
                    alignItems="center">
                    <Button variant='contained' onClick={formSubmit}>Convert</Button>
                </Grid>
            </Grid>

        </ div>
    );
}

export default ConvetEmployeeLocation;