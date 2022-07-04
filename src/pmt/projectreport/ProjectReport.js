import React from 'react';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button'
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import { OutlinedInput } from "@mui/material";


import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import InputLabel from '@mui/material/InputLabel';
import { DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';
import ProjectService from '../service';
import ReportTable from './table';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';


const projectService = new ProjectService();

function ProjectReport() {

  const [age, setAge] = React.useState('');
  const [enddate, setEndDate] = React.useState(null);
  const [projectName, setProjectName] = React.useState('');
  const [employeeName, setEmployeeName] = React.useState('');
  const [addProjectType, setAddProjectType] = React.useState('');
  const [addDept, setAddDept] = React.useState('');
  const [startDate, setStartDate] = React.useState(null);
  const [toDate, setToDate] = React.useState(null);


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


  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };


  const submit = () => {
    const data = {
      dept: addDept,
    };
    projectService
      .postDept(data)
      .then((_) => {
        setAddDept("");
        handleClose("");
      })
      .catch((err) => {
        console.error(err);
      });
  }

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
    setAge(event.target.value);
  };

  const handleChange2 = (newValue) => {
    setEndDate(newValue);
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


  const onSubmitHandle1 = () => {
    const data = {
      type_of_project: addProjectType,
    };
    projectService
      .postProjectType(data)
      .then((_) => {
        setAddProjectType("")
        handleClose("")
      })
      .catch((err) => {
        console.error(err);
      });
  }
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
                  <AddCircleOutlineRoundedIcon
                    onClick={handleClickOpen}
                  />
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
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    To Date
                  </Typography>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DateTimePicker
                      label="To Date"
                      value={toDate}
                      // onChange={(e) => setToDate(e.target.value)}
                      onChange={(newValue) => {
                        setToDate(newValue);
                      }}
                      renderInput={(params) => <TextField {...params} />}
                    />
                  </LocalizationProvider>
                </Grid>
                <Grid item xs={12}>
                  <Button
                    // type="submit"
                    onChange={handleChange}
                    align="left"
                    variant="outlined"
                    color="primary">Add</Button>
                  <Button
                    sx={{ marginLeft: "10px" }}
                    // type="submit"
                    onChange={handleChange}
                    align="left"
                    variant="outlined"
                    color="primary">Generate Report</Button>
                </Grid>

              </Grid>
            </form>
          </CardContent>
        </Card>
      </Grid>
      <ReportTable
        projectName={projectName} />

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Subscribe</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            id="name"
            label="Email Address"
            value={addDept}
            onChange={(e) => setAddDept(e.target.value)}
            type="email"
            fullWidth
            variant="standard"
          />
          <TextField
            autoFocus
            margin="dense"
            id="name"
            label="Email Address"
            value={addDept}
            onChange={(e) => setAddDept(e.target.value)}
            type="email"
            fullWidth
            variant="standard"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={submit}>Add</Button>
        </DialogActions>
      </Dialog>

    </div>
  );
}

export default ProjectReport;


