import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { Container, Typography, TableContainer, TableHead, Button, FormControl } from "@mui/material";
import { InputLabel, MenuItem, Select, TextField } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import Divider from '@mui/material/Divider';
import Chip from "@mui/material/Chip";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns"
import Timesheethistory from './timesheethistory'


const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));

export default function Timesheetreports() {

    const [age, setAge] = React.useState('');

    const handleChange = (event) => {
        setAge(event.target.value);
    };

    const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

    return (

        <div>
              {/* <Chip
              label="Timesheet Reports"
              variant="outlined"
              style={{
                position:"relative",
                left:"580px",
                width: "340px",
                marginBottom: "10px",
                fontSize: "20px",
                fontWeight: "600",
                // backgroundColor:"#056449"
              }}
            /> */}
            {/* <Divider /> */}

            <Box sx={{ flexGrow: 1,top:"50px",position:"relative"}}>
                <Grid container spacing={2} className="text1">
                <Grid    item xs={12} sm={8}   lg={2.2} xl={1.8} >
                    {/* <Typography>From Date</Typography> */}
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="Select Form Date"
                // value={Fromdate}
                //  onChange={(e) => setFormdate(e.target.value)}
                onChange={handleChange}
                renderInput={(params) => <TextField size="small" style={{width:"180px"}}{...params} />}
                required
              />
            </LocalizationProvider>
                      

                    </Grid>
                    <Grid    item xs={12} sm={8}   lg={2.2} xl={1.8} >
                        {/* <InputLabel sx={{ color: "#000000" }}  id="demo-simple-select-label"> DOJ</InputLabel> */}
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="Select To Date"
                // value={Fromdate}
                //  onChange={(e) => setFormdate(e.target.value)}
                onChange={handleChange}
                renderInput={(params) => <TextField size="small" style={{width:"180px"}} {...params} />}
                required
              />
            </LocalizationProvider>
                    </Grid>

                    <Grid    item xs={12} sm={8}   lg={2.2} xl={1.8} >
                        {/* <InputLabel sx={{ color: "#000000" }}  id="demo-simple-select-label"> Employee Grade</InputLabel> */}
                        <FormControl size="small">
                        <InputLabel sx={{ color: "#000000", }}  
                         id="demo-simple-select-label">Select Project</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            sx={{ width: "180px", height: "35px" }}
                            id="demo-simple-select"
                            value={age}
                            label="Employee"
                            size="small"
                            onChange={handleChange}
                        >
                            <MenuItem value={10}>HR</MenuItem>
                            <MenuItem value={20}>User</MenuItem>
                            <MenuItem value={30}>Delivery Head</MenuItem>
                            <MenuItem value={30}>Admin HR</MenuItem>
                        </Select>
                        </FormControl>
                    </Grid>

                    <Grid    item xs={12} sm={8}   lg={2.2} xl={1.8} >
                        {/* <InputLabel sx={{ color: "#000000" }}       id="demo-simple-select-label"> Period On Probation</InputLabel> */}
                        <FormControl size="small">
                        <InputLabel sx={{ color: "#000000", }}  
                         id="demo-simple-select-label">Select project code</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            sx={{ width: "180px", height: "35px" }}
                            id="demo-simple-select"
                            value={age}
                            label="Employee"
                            onChange={handleChange}
                        >
                            <MenuItem value={10}>HR</MenuItem>
                            <MenuItem value={20}>User</MenuItem>
                            <MenuItem value={30}>Delivery Head</MenuItem>
                            <MenuItem value={30}>Admin HR</MenuItem>
                        </Select>
                        </FormControl>
                    </Grid>
                    <Grid    item xs={12} sm={8}   lg={2.2} xl={1.8} >
                        {/* <InputLabel sx={{ color: "#000000" }} id="demo-simple-select-label"> Location</InputLabel> */}
                        <FormControl size="small">
                        <InputLabel sx={{ color: "#000000", }}  
                         id="demo-simple-select-label">Select part no</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            sx={{ width: "180px", height: "35px" }}
                            id="demo-simple-select"
                            value={age}
                            label="Employee"
                            onChange={handleChange}
                        >
                            <MenuItem value={10}>HR</MenuItem>
                            <MenuItem value={20}>User</MenuItem>
                            <MenuItem value={30}>Delivery Head</MenuItem>
                            <MenuItem value={30}>Admin HR</MenuItem>
                        </Select>
                        </FormControl>
                    </Grid>

                    <Grid    item xs={12} sm={8}   lg={2.2} xl={3} >
                        {/* <InputLabel sx={{ color: "#000000" }}   id="demo-simple-select-label">Confirm Due Date</InputLabel> */}
                        <FormControl size="small">
                        <InputLabel sx={{ color: "#000000", }}  
                         id="demo-simple-select-label">Select employee</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            sx={{ width: "180px", height: "35px" }}
                            id="demo-simple-select"
                            value={age}
                            label="Employee"
                            onChange={handleChange}
                        >
                            <MenuItem value={10}>HR</MenuItem>
                            <MenuItem value={20}>User</MenuItem>
                            <MenuItem value={30}>Delivery Head</MenuItem>
                            <MenuItem value={30}>Admin HR</MenuItem>
                        </Select>
                        </FormControl>
                    </Grid>
                    
                      <Grid item xs={12} sm={8}   lg={1.3} xl={1} className="button" >
                        <Button variant="outlined" style={{
                        backgroundColor:"#20ad96",color:"white"}}>Search</Button>
                        </Grid>
                        <Grid item xs={12} sm={8}   lg={3} xl={3} >
                        <Button variant="outlined" style={{
                        backgroundColor:"#20ad96",color:"white"}}>Generate Excel report</Button>
                        </Grid>
                        
                        
                </Grid>

                
            </Box>
            <Timesheethistory/>

           
            

        </div>

    );
}


