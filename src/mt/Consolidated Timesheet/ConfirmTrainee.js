import { useState, useEffect, useContext } from 'react';
import { Card } from '@mui/material';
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
    let idss;
    const id = filterData.map((d) => {
        idss = d.id;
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
            date_of_confirmation: dateConvert
        }
        console.log(data)
        hrservice
            .postConfrimTrainee(data, idss)
            .then(_ => {
                setFormValues(initialValues)
                toast.showSuccess("Confirmed")
                
            })
            .catch(err => {
                console.error(err);
            });
    }

    return (
        <div style={{margin:"20px" } } className="top_menu">
            <label style={{ top: '15px', position: 'relative', left: '10px' }}><b>Select Location:</b></label>
            <FormControl sx={{ m: 1, minWidth: 170, position: 'relative', left: '7px' }} size="small">
                <Select name="location" value={formValues.location} onChange={handleFormValues}>
                    {options.work_zone.choices.map((name) => (
                        <MenuItem key={name.value} value={name.display_name}>
                            {name.display_name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl><br />
            <label style={{ top: '15px', position: 'relative' }}><b>Employee Name:</b></label>
            <FormControl sx={{ m: 1, minWidth: 170, }} size="small">
                <Select name="employeeName" value={formValues.employeeName} onChange={handleFormValues}>
                    {result.map((name) => (
                        <MenuItem key={name.value} value={name.username}>
                            {name.username}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl><br />
            <label style={{ top: '15px', position: 'relative', left: '30px' }}><b>Designation:</b></label>
            <FormControl sx={{ m: 1, minWidth: 170, position: 'relative', left: '30px' }} size="small">
                <Select name="desig" value={formValues.desig} onChange={handleFormValues}>
                    {options.designation.choices.map((name) => (
                        <MenuItem key={name.value} value={name.display_name}>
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
            <Toast ref={toast} />
            <Button onClick={handleSubmit} variant="contained" style={{ position: "relative", top: "20px", left: "110px" }}>Confirm Trainee</Button>
        </div>
    );
}
export default ConfirmTrainee;