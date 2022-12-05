import React, { useEffect, useState } from 'react';
import { Autocomplete, Box, Button, FormControl, Grid, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import ConvertIndia from './consolidatedservice';
import { Toast } from 'primereact/toast';
import { ToastContext } from "../../providers/ToastProvider";
import { useContext } from 'react';
 

const initialValues = {
    branch: "",
    selectemployee:"",
    joining_date: null,
}

const convertempservice=new ConvertIndia()
function ConvertEmpindia() {
    const [formValues,setFormValues]=useState(initialValues);
    const [empolyeNames, setEmpolyeNames] = useState([]);
    const [selectedEmployee, setSeletedEmployee] = useState(null);
    const toast = useContext(ToastContext);
    const [options,setOptions]=useState({
        username:{choices:[]},
        work_zone:{choices:[]}, 
    })

    const handleChange=(e)=>{
        setFormValues({
            ...formValues,
            [e.target.name]: e.target.value
        })
    }

    // function getList() {
    //     convertempservice.getConfirmEmployee()
    //         .then(res => setEmpolyeNames(res))
    //         .catch(err => console.error(err));
    // }

    const getOptions = () => {
        convertempservice
            .getConvertEmployeeOptions()
            .then((data) => {
                setOptions(data.options);
            })
            .catch((_) => "There was an error fetching data");
    };

    useEffect(()=>{
        getOptions();
        // getList();
    },[])

    const handleSubmit=()=>{
        const data={
            work_zone:formValues.branch,
            username:formValues.selectemployee,
            date_of_joining_other_location:formValues.joining_date
        }
        convertempservice
          .postConfirmEmployee(data)
          .then((_) => {
            setFormValues(initialValues)
            toast.showSuccess("Succssfully");
          })
          .catch((err) => {
            console.error(err);
          });
    }

    // const namesFilter = empolyeNames.filter((d) => d.employee_type === "Permanent")
    const filterdLocation = options.work_zone.choices.filter((d) => d.value !== "India")
    // const names = namesFilter.map((d) => {
    //     return { label: d.username, id: d.id }
    // })

  return (
    <div>
    <Grid
        container
        direction="column"
        justifyContent="center"
        alignItems="center"
    > 
        <Grid item sx={{ mt: 4, minWidth: 300 }} >
            <FormControl fullWidth >
                <InputLabel>Branch</InputLabel>
                <Select  name="branch" label="Branch" value={formValues.branch} onChange={handleChange}>
                    {filterdLocation.map((name) => (
                        <MenuItem key={name.value} value={name.value}>
                            {name.display_name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </Grid>

        {/* <Grid item>
                    <Autocomplete
                        disablePortal
                        options={names}
                        onChange={(event, value) => setSeletedEmployee(value ? value.id : null)}
                        sx={{ width: 300, position: "relative", top: "20px" }}
                        renderInput={(params) => <TextField   {...params} label="Search Employee" />}
                    />
                </Grid> */}

<Grid item sx={{ mt: 4, minWidth: 300 }} >
            <FormControl fullWidth >
                <InputLabel>Select Employee</InputLabel>
                <Select  name="selectemployee" label="Select Employee" value={formValues.selectemployee} onChange={handleChange}>
                    {options.username.choices.map((name) => (
                        <MenuItem key={name.value} value={name.value}>
                            {name.display_name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </Grid>
    
        
        <Grid item sx={{ mt: 4 }} >
            <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker label="Joining Date"
                    disableFuture
                    value={formValues.joining_date}
                    onChange={(value) => handleChange({ target: { name: "joining_date", value: value } })}
                    renderInput={(params) => (
                        <TextField size="small" sx={{ minWidth: 300 }}     {...params} />
                    )}
                />
            </LocalizationProvider>
        </Grid>
        <Grid item sx={{ mt: 4 }} >
            <Button variant='contained' onClick={handleSubmit}>Convert</Button>
        </Grid>
    </Grid>

</ div>
  )
}

export default ConvertEmpindia