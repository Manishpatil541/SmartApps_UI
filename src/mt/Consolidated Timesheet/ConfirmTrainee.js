import { useState, useEffect, useContext } from 'react';
import { Card, Grid } from '@mui/material';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import HRService from "./consolidatedservice";
import Button from "@mui/material/Button"
import moment from 'moment';
import { ToastContext } from '../../providers/ToastProvider';
import { Toast } from 'primereact/toast';
import Chip from "@mui/material/Chip";
const hrservice = new HRService();
const initialValues =
{
    location: '',
    employeeName: '',
    desig: '',
    date: null
};
function ConfirmTrainee() {

    const [formValues, setFormValues] = useState(initialValues);
    const [confirmTrainee, setConfirmTrainee] = useState([]);
    const toast = useContext(ToastContext);
    const [options, setOptions] = useState({
        work_zone: { choices: [] },
        designation: { choices: [] },
        username: { choices: [] },
    });


    useEffect(() => {
        hrservice
            .getConfrimTrainee()
            .then(res => setConfirmTrainee(res))
            .catch(err => console.log(err))
    }, [])



    const dateConvert = moment(formValues.date).format("YYYY-MM-DD")
    const result = confirmTrainee.filter((d) => d.employee_id.includes("T"))
    const filterData = result.filter((data) => data.username === formValues.employeeName)

    const id = filterData.filter((d) => {
        return d.username == formValues.employeeName
    })
    let empid;
    const idss = id.filter((d) => {
        return empid = d.id;
    })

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


    const handleSubmit = () => {
        const data = {
            work_zone: formValues.location,
            username: formValues.employeeName,
            designation_name: formValues.desig,
            date_of_confirmation: dateConvert,
            id: empid

        }

        hrservice
            .postConfrimTrainee(data, empid)
            .then(_ => {
                setFormValues(initialValues)
                toast.showSuccess("Confirmed")

            })
            .catch(err => {
                console.error(err);
            });
    }

    return (
        <div>

            <Grid container direction="row" justifyContent="center" alignItems="center">
                <Card sx={{ mt: 7, boxShadow: '5px 10px 18px #888888', padding: 4, width: 400 }}>
                    <Chip sx={{ backgroundColor: "#1976d2", color: "white", fontSize: '20px', width: '240px', marginLeft: "50px" }} label="Confirm Trainee" />
                    <Grid container direction="row" justifyContent="center" alignItems="center" sx={{ mt: 2 }}>
                        <FormControl fullWidth>
                            <InputLabel>Location</InputLabel>
                            <Select name="location" value={formValues.location} onChange={handleFormValues} label="Location">
                                {options.work_zone.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.display_name}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid sx={{ mt: 2 }}
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center"
                    >
                        <FormControl fullWidth>
                            <InputLabel>Employee Name</InputLabel>
                            <Select name="employeeName" value={formValues.employeeName} onChange={handleFormValues} label="Employee Name">
                                {result.map((name) => (
                                    <MenuItem key={name.value} value={name.username}>
                                        {name.username}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid sx={{ mt: 2 }}
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center"
                    >
                        <FormControl fullWidth>
                            <InputLabel>Designation</InputLabel>
                            <Select name="desig" value={formValues.desig} onChange={handleFormValues} label="Designation">
                                {options.designation.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.display_name}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid sx={{ mt: 2 }}
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center"
                    >
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DesktopDatePicker
                                value={formValues.date}
                                onChange={(value) => handleFormValues({ target: { name: "date", value: value } })}
                                renderInput={(params) => (
                                    <TextField size="small" sx={{ width: 400 }} {...params} />
                                )}
                            />
                        </LocalizationProvider>
                    </Grid>
                    <Toast ref={toast} />

                    <Grid sx={{ mt: 1.7 }}
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center"
                    >
                        <Button onClick={handleSubmit} variant="contained">Confirm Trainee</Button>
                    </Grid>
                </Card>
            </Grid>
        </div>
    );
}
export default ConfirmTrainee;