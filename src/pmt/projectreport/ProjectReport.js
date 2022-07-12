import React from 'react';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button'
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import { Divider, OutlinedInput } from "@mui/material";
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import InputLabel from '@mui/material/InputLabel';
import { DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';
import ProjectService from '../service';
import ReportTable from './table';
import DataTableCrudDemo from './ExcelReport';
import { Calendar } from "primereact/calendar";
import Box from '@mui/material/Box';
import { Dropdown } from "primereact/dropdown";
// import { Divider } from 'primereact/divider';


const projectService = new ProjectService();

function ProjectReport() {

  const [age, setAddData] = React.useState('');
  const [projectName, setProjectName] = React.useState('');
  const [employeeName, setEmployeeName] = React.useState('');
  const [startDate, setStartDate] = React.useState(null);
  const [toDate, setToDate] = React.useState(null);
  console.log(projectName)

  const [roleOptions, setRoleOptions] = React.useState({
    role: { choices: [] },
    department: { choices: [] },
    project_name: { choices: [] },
  });

  const [options, setOptions] = React.useState({
    user: { choices: [] },
  });

  const [getoptions, setGetOptions] = React.useState({
    project_code: { choices: [] },

  });


  const getPartNoOptions = () => {
    projectService
      .getAssignCodeOptions()
      .then((data) => {
        setGetOptions(data.options);
      })
      .catch((_) => ("There was an error fetching data"));
  };

  React.useEffect(() => {
    getPartNoOptions();
  }, []);

  const handleChange = (event) => {
    setAddData(event.target.value);
  };


  const getroleOptions = () => {
    projectService
      .getRoleOptions()
      .then((data) => {
        setRoleOptions(data.options);
      })
      .catch((_) => ("There was an error fetching data"));
  };

  const getOptions = () => {
    projectService
      .getProjectOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => ("There was an error fetching data"));
  };

  React.useEffect(() => {
    getOptions();
  }, []);

  React.useEffect(() => {
    getroleOptions();
  }, []);

  const ITEM_HEIGHT = 48;
  const ITEM_PADDING_TOP = 8;
  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 180,
      },
    },
  };

  return (
    <div>
      <Typography style={{ padding: 10 }} gutterBottom variant="h5" align="center">
        Project Report
      </Typography>
      <Divider />

      <Box sx={{ flexGrow: 1, marginTop: 1.5, marginBottom: 2, marginLeft: 5 }}>
        <Grid container>

          <Grid item xs={4} md={2.3}>
            <Card sx={{
              color: "orchid", width: 220,
              height: 90, backgroundColor: "#e91e63",
            }}>
              <Typography variant="h6"
                sx={{
                  align: "center",
                  color: "#fafafa", marginLeft: 6, marginTop: 1
                }}>
                <h6>Select Project</h6>
              </Typography>
              <Dropdown
                // value={selectedTitle}
                marginLeft="20px"
                // options={titles}
                // onChange={onTitleChange}
                style={{ marginLeft: 4, marginTop: 2, width: 210, height: 40 }}
                optionLabel="name"
                placeholder="Select Project"
              />
            </Card>

          </Grid>

          <Grid item xs={4} md={2.3}>
            <Card sx={{
              color: "orchid", width: 220,
              height: 90, backgroundColor: "#2196f3",
            }}>
              <Typography variant="h6"
                sx={{
                  align: "center",
                  color: "#fafafa", marginLeft: 6, marginTop: 1
                }}>
                <h6>Select Employee</h6>
              </Typography>
              <Dropdown
                // value={selectedTitle}
                marginLeft="20px"
                // options={titles}
                // onChange={onTitleChange}
                style={{ marginLeft: 4, marginTop: 2, width: 210, height: 40 }}
                optionLabel="name"
                placeholder="Select Employee"
              />
            </Card>

          </Grid>

          <Grid item xs={4} md={2.3}>
            <Card sx={{
              color: "orchid", width: 220,
              height: 90, backgroundColor: "#43a047",
            }}>
              <Typography variant="h6"
                sx={{
                  align: "center",
                  color: "#fafafa", marginLeft: 6, marginTop: 1
                }}>
                <h6>Project Code</h6>
              </Typography>
              <Dropdown
                // value={selectedTitle}
                marginLeft="20px"
                // options={titles}
                // onChange={onTitleChange}
                style={{ marginLeft: 4, marginTop: 2, width: 210, height: 40 }}
                optionLabel="name"
                placeholder="Select Code"
              />
            </Card>

          </Grid>

          <Grid item xs={4} md={2.3}>
            <Card sx={{
              color: "orchid", width: 220,
              height: 90, backgroundColor: "#ffb300",
            }}>
              <CardContent sx={{ color: "black" }} >
                <div >
                  <Typography variant="h6"
                    sx={{
                      align: "center",
                      color: "#fafafa", marginLeft: 6, marginTop: 0
                    }}>
                    <h6>From Date</h6>
                  </Typography>
                  <Calendar id="range"
                    //  value={fromDate}
                    style={{ width: 400 }}
                    // onChange={(e) => setFromDate(e.target.value)}
                    selectionMode="range" readOnlyInput />
                </div>

              </CardContent>
              {/* <Dropdown
                // value={selectedTitle}
                marginLeft="20px"
                // options={titles}
                // onChange={onTitleChange}
                style={{ marginLeft: 4, marginTop: 2, width: 210, height: 40 }}
                optionLabel="name"
                placeholder="Select Date"
              /> */}
            </Card>

          </Grid>

          <Grid item xs={4} md={2.3}>
            <Card sx={{
              color: "orchid", width: 220,
              height: 90, backgroundColor: "#ff5722",
            }}>
              <CardContent sx={{ color: "black" }} >
                <div >
                  <Typography variant="h6"
                    sx={{
                      align: "center",
                      color: "#fafafa", marginLeft: 6, marginTop: 0
                    }}>
                    <h6>To Date</h6>
                  </Typography>
                  <Calendar id="range"
                    //  value={fromDate}
                    style={{ width: 400 }}
                    // onChange={(e) => setFromDate(e.target.value)}
                    selectionMode="range" readOnlyInput />
                </div>

              </CardContent>
              {/* <Dropdown
                // value={selectedTitle}
                marginLeft="20px"
                // options={titles}
                // onChange={onTitleChange}
                style={{ marginLeft: 4, marginTop: 2, width: 210, height: 40 }}
                optionLabel="name"
                placeholder="Select Date"
              /> */}
            </Card>

          </Grid>


        </Grid>
      </Box>

      <Grid sx={{ marginLeft: "50px" }} container spacing={1}>
        <DataTableCrudDemo />
        <Grid item xs={4}>
          <Button
            onChange={handleChange}
            align="left"
            sx={{ marginTop: "7px" }}
            variant="contained"
            color="primary"
          >submit</Button>
        </Grid>

      </Grid>

      <Divider />
      
      <Grid>
        <Card style={{ maxWidth: 600, padding: "20px", backgroundColor: "#f5f5f5", margin: "0 auto" }}>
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
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      label="Project Name"
                      sx={{ width: "220px" }}
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      input={<OutlinedInput label="Location" />}
                      MenuProps={MenuProps}
                    >
                      {roleOptions.project_name.choices.map((name) => (
                        <MenuItem
                          key={name.value}
                          value={name.value}
                        >
                          {name.display_name}
                        </MenuItem>
                      ))}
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
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      label="Employee Name"
                      sx={{ width: "220px" }}
                      value={employeeName}
                      onChange={(e) => setEmployeeName(e.target.value)}
                      input={<OutlinedInput label="Location" />}
                      MenuProps={MenuProps}
                    >
                      {options.user.choices.map((name) => (
                        <MenuItem
                          key={name.value}
                          value={name.value}
                        >
                          {name.display_name}
                        </MenuItem>
                      ))}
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
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      label="Project Code"
                      sx={{ width: "220px" }}
                      value={employeeName}
                      onChange={(e) => setEmployeeName(e.target.value)}
                      input={<OutlinedInput label="Location" />}
                      MenuProps={MenuProps}
                    >
                      {getoptions.project_code.choices.map((name) => (
                        <MenuItem
                          key={name.value}
                          value={name.value}
                        >
                          {name.display_name}
                        </MenuItem>
                      ))}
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
                      value={startDate}
                      // onChange={(e) => setStartDate(e.target.value)}
                      onChange={(newValue) => {
                        setStartDate(newValue);
                      }}
                      renderInput={(params) => <TextField {...params} />}
                    />
                  </LocalizationProvider>
                </Grid>
                <Grid xs={6} sm={12} item>
                  {/* <Typography gutterBottom variant="h7" align="left">
                    To Date
                  </Typography> */}
                  <h6>To Date</h6>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DateTimePicker
                      label="To Date"
                      sx={{ backgroundColor: "white" }}
                      value={toDate}
                      // onChange={(e) => setToDate(e.target.value)}
                      onChange={(newValue) => {
                        setToDate(newValue);
                      }}
                      renderInput={(params) => <TextField {...params} />}
                    />
                  </LocalizationProvider>
                </Grid>


                <Grid item xs={4}>
                  <Button
                    // type="submit"
                    onChange={handleChange}
                    align="left"
                    sx={{ marginTop: "15px" }}
                    variant="outlined"
                    color="primary">Add</Button>
                </Grid>
                <Grid item xs={6}>
                  <DataTableCrudDemo />
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </Grid>


      <ReportTable
        projectName={projectName} />
    </div>
  );
}

export default ProjectReport;


