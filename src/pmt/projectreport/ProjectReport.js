import React from 'react';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button'
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import InputLabel from '@mui/material/InputLabel';
import { DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';


function ProjectReport() {

  const [age, setAge] = React.useState('');
  const [enddate, setEndDate] = React.useState(null);

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  const handleChange2 = (newValue) => {
    setEndDate(newValue);
  };
  return (
    <div>
      <Typography style={{ padding: 10 }} gutterBottom variant="h5" align="center">
        Project Report
      </Typography>
      <Grid>
        <Card style={{ maxWidth: 600, padding: "20px", margin: "0 auto" }}>
          <CardContent>
            <form>
              <Grid container spacing={1}>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    Project Name
                  </Typography>
                  <FormControl sx={{ m: 1, minWidth: 220 }}>
                    <InputLabel id="demo-simple-select-helper-label">Project Name</InputLabel>
                    <Select
                      labelId="demo-simple-select-helper-label"
                      id="demo-simple-select-helper"
                      value={age}
                      label="Project Name"
                      onChange={handleChange}
                    >
                      <MenuItem value="">
                      </MenuItem>
                      <MenuItem value={"pro"}>Project-1</MenuItem>
                      <MenuItem value={20}>Project-2</MenuItem>
                      <MenuItem value={30}>Project-3</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    Employee Name
                  </Typography>
                  <FormControl sx={{ m: 1, minWidth: 220 }}>
                    <InputLabel id="demo-simple-select-helper-label">Employee Name</InputLabel>
                    <Select
                      labelId="demo-simple-select-helper-label"
                      id="demo-simple-select-helper"
                      value={age}
                      label="Project Name"
                      onChange={handleChange}
                    >
                      <MenuItem value="">
                      </MenuItem>
                      <MenuItem value={"pro"}>emp-1</MenuItem>
                      <MenuItem value={20}>emp-2</MenuItem>
                      <MenuItem value={30}>emp-3</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    Project Code
                  </Typography>
                  <FormControl sx={{ m: 1, minWidth: 220 }}>
                    <InputLabel id="demo-simple-select-helper-label">Project Code</InputLabel>
                    <Select
                      labelId="demo-simple-select-helper-label"
                      id="demo-simple-select-helper"
                      value={age}
                      label="Project Name"
                      onChange={handleChange}
                    >
                      <MenuItem value="">
                      </MenuItem>
                      <MenuItem value={"pro"}>1100</MenuItem>
                      <MenuItem value={20}>2100</MenuItem>
                      <MenuItem value={30}>3100</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    Start Date
                  </Typography>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DateTimePicker
                      label="Start Date"
                      value={enddate}
                      // onChange={(e) => setDate(e.target.value)}

                      renderInput={(params) => <TextField {...params} />}
                    />
                  </LocalizationProvider>
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    To Date
                  </Typography>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DateTimePicker
                      label="To Date"
                      value={enddate}
                      // onChange={(e) => setDate(e.target.value)}

                      renderInput={(params) => <TextField {...params} />}
                    />
                  </LocalizationProvider>
                </Grid>
                <Grid item xs={12}>
                  <Button
                    // type="submit"
                    onChange={handleChange2}
                    align="left"
                    variant="outlined"
                    color="primary">Add</Button>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </Grid>
    </div>
  );
}

export default ProjectReport;