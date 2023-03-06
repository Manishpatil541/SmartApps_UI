import React, { useEffect, useState, useContext } from 'react';
import EmployeeSearchService from '../../lmt/EmployeeSearch/EmployeeSearchService';
import HRService from './consolidatedservice';
import moment from "moment"
import { ToastContext } from "../../providers/ToastProvider";
import { Toast } from 'primereact/toast';
import { Autocomplete, Button, Card, FormControl, Grid, InputLabel, MenuItem, Select, TextareaAutosize, TextField } from '@mui/material';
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
    const [assginLeave, setAssignLeave] = useState([]);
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
    useEffect(() => {
        HRServices
            .getAssignLeave("/api/leave_application/assign-leave/")
            .then((res => setAssignLeave(res)))
            .catch((err) => console.log(err))

    }, [])

    const names = empolyeNames.map((d) => {
        return { label: d.username, id: d.id }
    })

    const handleFormValues = (e) => {
        setFormvalues({
            ...formValues,
            [e.target.name]: e.target.value
        })
    }

    const fromdateConvert = moment(formValues.fromDate).format("YYYY-MM-DD")
    const todateConvert = moment(formValues.toDate).format("YYYY-MM-DD")
    const leaveTypeCheck = leaveAvailable.filter((user) => user.employee_name === selectedEmployee)
    const getDisabledDates = assginLeave.map(data => {
        return data.from_date
    })
    

    const isFromDateApplied = getDisabledDates.some((date) => date === fromdateConvert)

    const formSubmit = () => {
        // const leave_type_pk = options.leave_type.choices.find(o => o.display_name === formValues.leaveType).value


        if (isFromDateApplied) {
            toast.showError(`Already Applied on ${fromdateConvert} date`)
        }
        else {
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
                    toast.showSuccess("Applied Succssfully !!!!");
                })
                .catch((err) => {
                    console.log(err)
                })
        }
    }
    return (
        <div>

            <Grid
                container
                direction="row"
                justifyContent="center"
                alignItems="center"
            >
                <Card sx={{ mt: 15, boxShadow: '5px 10px 18px #888888', padding: 4 }}>
                    <Grid item sx={{}}
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center">
                        <Autocomplete
                            disablePortal
                            options={names}
                            onChange={(event, value) => setSeletedEmployee(value ? value.id : null)}
                            sx={{ width: 300 }}
                            renderInput={(params) => <TextField   {...params} label="Search Employee" />}
                        />
                    </Grid>
                    <Grid item sx={{ mt: 2 }}
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center">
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
                    <Grid item sx={{ mt: 2 }}
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center">
                        <FormControl fullWidth>
                            <InputLabel>Select  Leave Type</InputLabel>
                            <Select value={formValues.leaveType} onChange={handleFormValues} name="leaveType" label="Select  Leave Type"  >
                                {leaveTypeCheck.map((name) => (
                                    <MenuItem key={name.value} value={name.leave_type_leave}>
                                        {name.leave_type_leave}
                                    </MenuItem>

                                ))}
                                <MenuItem value={4}>LOP</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item sx={{ mt: 2 }}
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center">
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DesktopDatePicker

                                value={formValues.fromDate}
                                onChange={(value) => handleFormValues({ target: { name: "fromDate", value: value } })}
                                renderInput={(params) => (
                                    <TextField size="small" sx={{ minWidth: 300 }}    {...params} />
                                )}
                            />
                        </LocalizationProvider>
                    </Grid>
                    <Grid item sx={{ mt: 2 }}
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center">
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DesktopDatePicker
                                value={formValues.toDate}
                                onChange={(value) => handleFormValues({ target: { name: "toDate", value: value } })}
                                renderInput={(params) => (
                                    <TextField size="small" sx={{ minWidth: 300 }}   {...params} />
                                )}
                            />
                        </LocalizationProvider>
                    </Grid>
                    <Grid item sx={{ mt: 2, }}
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center">
                        <TextField name="comment" value={formValues.comment} onChange={handleFormValues} sx={{ minWidth: 300 }} placeholder="comment" />
                    </Grid>
                    <Grid item sx={{ mt: 2 }}
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center">
                        <Toast ref={toast} />
                        <Button onClick={formSubmit} variant='contained'>Assign Leave</Button>
                    </Grid>
                </Card>
            </Grid>

        </div>
    );
}

export default AssignLeave;