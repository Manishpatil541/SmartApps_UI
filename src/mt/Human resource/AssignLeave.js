import React, { useEffect, useState, useContext } from 'react';
import EmployeeSearchService from '../../lmt/EmployeeSearch/EmployeeSearchService';
import HRService from './hrservice';
import moment from "moment"
import { ToastContext } from "../../providers/ToastProvider";
import { Toast } from 'primereact/toast';
import { Autocomplete, Box, Button, FormControl, Grid, InputLabel, MenuItem, Select, TextareaAutosize, TextField } from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';

const EmployeeSearchservice = new EmployeeSearchService();
const HRServices = new HRService();

function AssignLeave() {
    const initialValues = {
        fromDate: null,
        toDate: null,
        comment: '',
        leaveType: '',
        dayType: ''
    }

    const [empolyeNames, setEmpolyeNames] = useState([]);
    const [selectedEmployee, setSeletedEmployee] = useState(null);
    const [leaveAvailable, setleaveAvailable] = useState([]);
    const [formValues, setFormvalues] = useState(initialValues);
    const toast = useContext(ToastContext);

    const [options, setOptions] = useState({
        leave: { choices: [] },
        leave_type: { choices: [] },
    });


    const getOptions = () => {
        HRServices
            .getAssignLeaveOptions()
            .then((data) => {
                setOptions(data.options);
            })
            .catch((_) => "There was an error fetching data");
    };

    useEffect(() => {
        getList();
        getOptions();

    }, []);
    function getList() {
        EmployeeSearchservice.getEmplyeesearch()
            .then(res => setEmpolyeNames(res))
            .catch(err => console.error(err));
    }

    useEffect(() => {
        HRServices
            .getleaveAvailibity("api/leave_application/leave-availability/")
            .then((res => setleaveAvailable(res)))
            .catch((err) => console.log(err))

    }, [])

    const names = empolyeNames.map((d) => {
        return { label: d.username, id: d.id }
    })
console.log(names)
    const handleFormValues = (e) => {
        setFormvalues({
            ...formValues,
            [e.target.name]: e.target.value
        })
    }

    const fromdateConvert = moment(formValues.fromDate).format("YYYY-MM-DD")
    const todateConvert = moment(formValues.toDate).format("YYYY-MM-DD")
    const leaveTypeCheck = leaveAvailable.filter((user) => user.employee_name === selectedEmployee)


    const formSubmit = () => {
        const data = {
            leave: formValues.dayType,
            from_date: fromdateConvert,
            to_date: todateConvert,
            manager_comment: formValues.comment,
            employee_name: selectedEmployee,
            leave_type: formValues.leaveType,

        }
        console.log(data)
        HRServices
            .postAssignLeave(data)
            .then((_) => {
                setFormvalues(initialValues)
                setSeletedEmployee(null)
                toast.showSuccess("  Applied   Succssfully !!!!");
            })
            .catch((err) => {
                console.log(err)
            })
    }
    return (
        <div  >

            <Box 
                sx={{
                    width: 500,
                    height: 500,
                    backgroundColor: "#f5f5f5",
                    ml: 2,
                    mt: 2,
                    padding: "10px",
                     
                }}
            >
                <Grid
                    container
                    direction="column"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    sx={{ ml: 6, }}

                >
                    <Grid item>
                        <Autocomplete
                            disablePortal
                            options={names}
                            onChange={(event, value) => setSeletedEmployee(value ? value.id : null)}
                            sx={{ width: 300, position: "relative", top: "20px" }}
                            renderInput={(params) => <TextField   {...params} label="Search Employee" />}
                        />
                    </Grid>
                    <Grid item sx={{ mt: 4, minWidth: 300 }} >
                        <FormControl fullWidth>
                            <InputLabel>Day Type</InputLabel>
                            <Select value={formValues.dayType} onChange={handleFormValues} name="dayType" label="Day Type">
                                {options.leave.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item sx={{ mt: 2, minWidth: 300 }} >
                        <FormControl fullWidth>
                            <InputLabel>Select  Leave Type</InputLabel>
                            <Select value={formValues.leaveType} onChange={handleFormValues} name="leaveType" label="Select  Leave Type"  >
                                {leaveTypeCheck.length === 0 ? <MenuItem value={4}>LOP</MenuItem> : options.leave_type.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item sx={{ mt: 2, minWidth: 300 }} >
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DesktopDatePicker
                                value={formValues.fromDate}
                                onChange={(value) => handleFormValues({ target: { name: "fromDate", value: value } })}
                                renderInput={(params) => (
                                    <TextField size="small"    {...params} />
                                )}
                            />
                        </LocalizationProvider>
                    </Grid>
                    <Grid item sx={{ mt: 2, minWidth: 300 }} >
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DesktopDatePicker
                                value={formValues.toDate}
                                onChange={(value) => handleFormValues({ target: { name: "toDate", value: value } })}
                                renderInput={(params) => (
                                    <TextField size="small"    {...params} />
                                )}
                            />
                        </LocalizationProvider>
                    </Grid>
                    <Grid item sx={{ mt: 2, minWidth: 300 }} >
                        <TextareaAutosize name="comment" value={formValues.comment} onChange={handleFormValues} />
                    </Grid>
                    <Grid item sx={{ mt: 2, minWidth: 300 }} >
                        <Toast ref={toast} />
                        <Button onClick={formSubmit} variant='contained'>Assign Leave</Button>

                    </Grid>
                </Grid>
            </Box>
        </div>
    );
}

export default AssignLeave;