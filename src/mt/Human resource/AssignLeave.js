import { Autocomplete, Button, FormControl, Grid, InputLabel, MenuItem, Select, TextareaAutosize, TextField } from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import React, { useEffect, useState } from 'react';
import EmployeeSearchService from '../../lmt/EmployeeSearch/EmployeeSearchService';
import HRService from './hrservice';
import moment from "moment"
const EmployeeSearchservice = new EmployeeSearchService();
const HRServices = new HRService();

function AssignLeave(props) {

    const initialValues = {
        fromDate: null,
        toDate: null,
        comment: '',
        id: '',
    }
    const [searchField, setSearchField] = useState("");
    const [empolyeNames, setEmpolyeNames] = useState([]);
    const [selectedEmployee, setSeletedEmployee] = useState(null);
    const [employee, setEmpolyee] = useState([]);
    const [leaveType, setLeaveType] = useState([]);
    const [leaveAvailable, setleaveAvailable] = useState([]);
    const [formValues, setFormvalues] = useState(initialValues);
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
    const namesAvailable = leaveAvailable.map((d) => {
        return d.employee_name_user
    })
 console.log(leaveType)

    const result = empolyeNames.filter((user) => user.id === selectedEmployee)
    const result1 = leaveAvailable.filter((user) => user.employee_name === selectedEmployee)

    const handleFormValues = (e) => {
        setFormvalues({
            ...formValues,
            [e.target.name]: e.target.value
        })
    }

    const fromdateConvert = moment(formValues.fromDate).format("YYYY-MM-DD")
    const todateConvert = moment(formValues.toDate).format("YYYY-MM-DD")
    const formSubmit = () => {

        const data = {
            leave: employee,
            from_date: fromdateConvert,
            to_date: todateConvert,
            manager_comment: formValues.comment,
            employee_name: selectedEmployee,
            leave_type_name: leaveType,
            employee_name_user: searchField

        }
        HRServices
            .postAssignLeave(data)
            .then((_) => {
                setFormvalues(initialValues)
                setSeletedEmployee(null)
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
                        <Select value={employee} onChange={(e) => setEmpolyee(e.target.value)} label="Day Type">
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
                        <Select value={leaveType} onChange={(e) => setLeaveType(e.target.value)} label="Select  Leave Type"  >
                            {result1.map((name) => (
                                <MenuItem key={name.value} value={name.leave_type_leave}>
                                    {name.leave_type_leave}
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
                    <Button onClick={formSubmit} variant='contained'>Assign Leave</Button>
                </Grid>
            </Grid>
        </div>
    );
}

export default AssignLeave;