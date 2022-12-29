import React from 'react';
import { useState } from 'react';
import TextField from '@mui/material/TextField';
import { OutlinedInput } from "@mui/material";
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button'
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import ProjectService from '../service';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
const projectService = new ProjectService();

function EditProject() {

  const [projectName, setProjectName] = useState('');
  const [location, setLocation] = useState('');
  const [role, setRole] = useState('');
  const [employeeName, setEmployeeName] = useState('');
  const [department, setDepartment] = useState('');
  const [addRole, setAddRole] = useState('');
  const [roleDept, setRoleDept] = useState('');
  const [addDept, setAddDept] = useState('');
  const [options, setOptions] = useState({
    user: { choices: [] },
  });

  const [roleOptions, setRoleOptions] = React.useState({
    role: { choices: [] },
    department: { choices: [] },
    project_name: { choices: [] },
  });
  const [open, setOpen] = React.useState(false);
  const [open1, setOpen1] = React.useState(false);


  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleClickOpen1 = () => {
    setOpen1(true);
  };
  const handleClose1 = () => {
    setOpen1(false);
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
        getroleOptions();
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

  const getroleOptions = () => {
    projectService
      .getRoleOptions()
      .then((data) => {
        setRoleOptions(data.options);
      })
      .catch((_) => ("There was an error fetching data"));
  };

  React.useEffect(() => {
    getroleOptions();
  }, []);

  const onSubmitHandle1 = () => {
    const data = {
      department: roleDept,
      role: addRole
    };
    projectService
      .postRole(data)
      .then((_) => {
        setRoleDept("")
        setAddRole("")
        handleClose1("")
    getroleOptions();

      })
      .catch((err) => {
        console.error(err);
      });
  }

  const onSubmitHandle = () => {
    const data = {
      department: department,
      employee: employeeName,
      role: role,
      working_location: location,
      project_name: projectName
    };
    projectService
      .postRoleDetails(data)
      .then((_) => {
        setDepartment("")
        setEmployeeName("");
        setRole("");
        setLocation("");
        setProjectName("");
      })
      .catch((err) => {
        console.error(err);
      });
  };

  return (
    <div>
      <Typography style={{ padding: 10 }} gutterbottom =" true" variant="h5" align="center">
        Assign Roles
      </Typography>
      <Grid>
        <Card style={{ maxWidth: 600, backgroundColor:"#f5f5f5", padding: "20px", margin: "0 auto" }}>
          <CardContent>
            <form>
              <Grid container spacing={1}>
                <Grid xs={12} sm={6} item>
                  <Typography gutterbottom =" true" variant="h7" align="left">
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
                <Grid xs={12} sm={6} style={{ paddingTop: 12 }} item>
                  <Typography style={{ paddingTop: 12 }} gutterbottom =" true" variant="h7" align="left">
                    Working location
                  </Typography>
                  <TextField
                   sx={{ m: 1 }}
                    placeholder="Working location"
                    label=" Working location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    variant="outlined"
                    />
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterbottom =" true" variant="h7" align="left">
                    Select Employee:
                  </Typography>
                  <FormControl sx={{ m: 1, minWidth: 290 }}>
                    <InputLabel id="demo-simple-select-helper-label">Select</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      label="Select Employee"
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
                  <Typography gutterbottom =" true" variant="h7" align="left">
                    Department
                  </Typography>
                  <FormControl sx={{ m: 1, minWidth: 220 }}>
                    <InputLabel id="demo-simple-select-helper-label">Department</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      label="Department"
                      sx={{ width: "220px" }}
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      input={<OutlinedInput label="Location" />}
                      MenuProps={MenuProps}
                    >
                      {roleOptions.department.choices.map((name) => (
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
                  <Typography gutterbottom =" true" variant="h7" align="left">
                    Employee Role
                  </Typography>
                  <FormControl sx={{ m: 1, minWidth: 220 }}>
                    <InputLabel id="demo-simple-select-helper-label">Select Role</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      label="Department"
                      sx={{ width: "220px" }}
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      input={<OutlinedInput label="Location" />}
                      MenuProps={MenuProps}
                    >
                      {roleOptions.role.choices.map((name) => (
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
                    onClick={handleClickOpen1}
                    sx={{ marginTop: "20px" }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    // type="submit"
                    align="left"
                    variant="outlined"
                    color="primary" onClick={onSubmitHandle}>Add</Button>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </Grid>

      {/* ------------------------------------------------------------ */}

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Add Department</DialogTitle>
        <DialogContent dividers>
          <FormControl sx={{ m: 1, minWidth: 320 }}>
          <Typography style={{ paddingTop: 12 }}
              gutterbottom =" true" variant="h7" align="left">
             Add Department
            </Typography>
            <TextField
              placeholder="Add Department"
              label="Add Department"
              value={addDept}
              onChange={(e) => setAddDept(e.target.value)}
              variant="outlined"
              fullWidth required />
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
          <Button onClick={submit}>Add</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={open1} onClose={handleClose1}>
        <DialogTitle>Add Role</DialogTitle>
        <DialogContent dividers>
          <FormControl sx={{ m: 1, minWidth: 220 }}>
            <Typography style={{ paddingTop: 12 }}
              gutterbottom =" true" variant="h7" align="left">
              Employee Role
            </Typography>
            <TextField
              placeholder="Employee Role"
              label="Employee Role"
              value={addRole}
              onChange={(e) => setAddRole(e.target.value)}
              variant="outlined"
              fullWidth required />
          </FormControl>
          <FormControl sx={{ m: 1, minWidth: 220 }}>
            <Typography style={{ paddingTop: 12 }}
              gutterbottom =" true" variant="h7" align="left">
              Department
            </Typography>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              label="Department"
              sx={{ width: "220px" }}
              value={roleDept}
              onChange={(e) => setRoleDept(e.target.value)}
              input={<OutlinedInput label="Location" />}
              MenuProps={MenuProps}
            >
              {roleOptions.department.choices.map((name) => (
                <MenuItem
                  key={name.value}
                  value={name.display_name}
                >
                  {name.display_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose1}>Close</Button>
          <Button onClick={onSubmitHandle1}>Add</Button>
        </DialogActions>
      </Dialog>

    </div>
  );
}

export default EditProject;
