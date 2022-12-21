import React, { useEffect, useState } from 'react';
import { Autocomplete, Box, Button, FormControl, Grid, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import ConvertIndia from './consolidatedservice';
import { Toast } from 'primereact/toast';
import { ToastContext } from "../../providers/ToastProvider";
import { useContext } from 'react';
import moment from "moment";
import { useFormik } from "formik";
import * as Yup from "yup";


const convertempservice = new ConvertIndia()
function ConvertEmpindia() {
    const [empolyeNames, setEmpolyeNames] = useState([]);
    const [selectedEmployee, setSeletedEmployee] = useState('');
    const toast = useContext(ToastContext);
    const [options, setOptions] = useState({
        username: { choices: [] },
        work_zone: { choices: [] },
        employee_type: { choices: [] },
    })

    const formik = useFormik({
        initialValues: {
            branch: "",
            selectemployee: "",
            joining_date: null,
            employeeType: "",
        },
        onSubmit: (values) => {
            console.log(values)
        },
        validationSchema: Yup.object({
            joining_date: Yup.string().required("joining date is required!").nullable(true),
            branch: Yup.string().required("Location is required!"),
            selectemployee: Yup.string().required("select employee is required!"),
            employeeType: Yup.string()
                .required("employeeType is required!"),
        }),
    });


    function getList() {
        convertempservice.getConfirmEmployee()
            .then(res => setEmpolyeNames(res))
            .catch(err => console.error(err));
    }

    const joiningdate = moment(formik.values.joining_date).format("YYYY-MM-DD");

    const getOptions = () => {
        convertempservice
            .getConvertEmployeeOptions()
            .then((data) => {
                setOptions(data.options);
            })
            .catch((_) => "There was an error fetching data");
    };

    useEffect(() => {
        getOptions();
        getList();
    }, [])

    const handleSubmit = () => {
        formik.handleSubmit();
        const data = {
            work_zone: formik.values.branch,
            username: selectedEmployee.label,
            date_of_joining_other_location: joiningdate,
            employee_type: formik.values.employeeType
        }
        convertempservice
            .patchConfirmEmployee(data, selectedEmployee.id)
            .then((_) => {
                setSeletedEmployee('');
                formik.resetForm();
                // setEmpolyeNames("");
                toast.showSuccess("Succssfully");
            })
            .catch((err) => {
                console.error(err);
            });
    }
  
    const filterdLocation = options.work_zone.choices.filter((location) => location.value !== "India")
    console.log('filterdLocation',filterdLocation)
    const namesFilter = empolyeNames.filter((name) => name.employee_type === "Permanent" && name.work_zone===formik.values.branch)
    // console.log('namesFilter',namesFilter)

    const names = namesFilter.map((d) => {
        return { label: d.username, id: d.id }
    })
    const type = options.employee_type.choices.filter((j) => j.value === 'Permanent')
    
    return (
        <div>
            <Grid
                container
                direction="column"
                justifyContent="center"
                alignItems="center"
            >
                <Grid item sx={{ mt: 2, minWidth: 300 }} >
                    <FormControl fullWidth >
                        <InputLabel>Branch</InputLabel>
                        <Select name="branch" label="Branch" value={formik.values.branch}
                            onChange={formik.handleChange} onBlur={formik.handleBlur}>
                            {filterdLocation.map((name) => (
                                <MenuItem key={name.value} value={name.value}>
                                    {name.display_name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    {formik.touched.branch && formik.errors.branch ? <p style={{ color: "red" }}>
                        {formik.errors.branch}</p> : null}
                </Grid>


                <Grid item sx={{ minWidth: 300 }}>
                    <Autocomplete
                        disablePortal
                        options={names}
                        value={selectedEmployee}
                        onBlur={formik.handleBlur}
                        onChange={(event, value) => setSeletedEmployee(value)}
                        sx={{ width: 300, position: "relative", top: "20px" }}
                        renderInput={(params) => <TextField   {...params} label="Search Employee"/>}
                    />
                </Grid>

                <Grid item sx={{ mt: 4, minWidth: 300 }} >
                    <FormControl fullWidth >
                        <InputLabel>Employee Type</InputLabel>
                        <Select name="employeeType" label="EmployeeType" value={formik.values.employeeType}
                            onChange={formik.handleChange} onBlur={formik.handleBlur}>
                            {type.map((name) => (
                                <MenuItem key={name.value} value={name.value}>
                                    {name.display_name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    {formik.touched.employeeType && formik.errors.employeeType ? <p style={{ color: "red" }}>
                        {formik.errors.employeeType}</p> : null}
                </Grid>


                <Grid item sx={{ mt: 2, minWidth: 300 }} >
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DesktopDatePicker label="Joining Date"
                            disableFuture
                            value={formik.values.joining_date}
                            onBlur={formik.handleBlur}
                            onChange={(value) =>
                                formik.handleChange({
                                    target: { name: "joining_date", value: value },
                                })
                            }
                            renderInput={(params) => (
                                <TextField size="small" sx={{ minWidth: 300 }}     {...params} />
                            )}
                        />
                    </LocalizationProvider>
                    {formik.touched.joining_date && formik.errors.joining_date ? <p style={{ color: "red" }}>
                        {formik.errors.joining_date}</p> : null}
                </Grid>

                <Grid item sx={{ mt: 4 }} >
                    <Button variant='contained' onClick={handleSubmit}>Convert</Button>
                </Grid>
            </Grid>

        </ div>
    )
}

export default ConvertEmpindia