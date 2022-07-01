import React from 'react';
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
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';

const projectService = new ProjectService();

function EditProject() {

  const [projectName, setProjectName] = React.useState('');
  const [location, setLocation] = React.useState('');
  const [role, setRole] = React.useState('');
  const [employeeName, setEmployeeName] = React.useState('');
  const [department, setDepartment] = React.useState('');
  const [addRole, setAddRole] = React.useState('');
  const [roleDept, setRoleDept] = React.useState('');
  const [addDept, setAddDept] = React.useState('');
  const [options, setOptions] = React.useState({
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
  
  const onSubmitHandle2 = () => {
    const data = {
      dept: addDept,
    };
    projectService
      .postDept(data)
      .then((_) => {
        setRoleDept("")
      })
      .catch((err) => {
        console.error(err);
      });
  }

  const onSubmitHandle1 = () => {
    const data = {
      department: roleDept,
      role: addRole
    };
    projectService
      .postRole(data)
      .then((_) => {
        setRoleDept("")
        setAddRole("");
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

  const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
      padding: theme.spacing(2),
    },
    '& .MuiDialogActions-root': {
      padding: theme.spacing(1),
    },
  }));

  return (
    <div>
      <Typography style={{ padding: 10 }} gutterBottom variant="h5" align="center">
        Assign Roles
      </Typography>
      <Grid>
        <Card style={{ maxWidth: 600, padding: "20px 5px", margin: "0 auto" }}>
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
                <Grid xs={12} sm={6} style={{ paddingTop: 12 }} item>
                  <Typography style={{ paddingTop: 12 }} gutterBottom variant="h7" align="left">
                    Working location
                  </Typography>
                  <TextField
                    placeholder="Working location"
                    label=" Working location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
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
                  <Typography gutterBottom variant="h7" align="left">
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
                    onClick={handleClickOpen1}
                    sx={{ marginTop: "20px" }}
                  />
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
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
                    onClick={handleClickOpen}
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

      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        <DialogActions >
          <Typography sx={{ marginRight: "85%", fontWeight: "bold" }}>
            Add Role
          </Typography>
        </DialogActions>
        <DialogContent dividers>
          <FormControl sx={{ m: 1, minWidth: 220 }}>
            <Typography style={{ paddingTop: 12 }}
              gutterBottom variant="h7" align="left">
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
              gutterBottom variant="h7" align="left">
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
                  value={name.value}
                >
                  {name.display_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleClose}>
            Close
          </Button>
          <Button autoFocus onClick={onSubmitHandle1}>
            Add
          </Button>
        </DialogActions>
      </BootstrapDialog>


      <BootstrapDialog
        onClose={handleClose1}
        aria-labelledby="customized-dialog-title"
        open={open1}
      >
        <DialogActions >
          <Typography sx={{ marginRight: "60%", fontWeight: "bold" }}>
            Add Department
          </Typography>
        </DialogActions>
        <DialogContent dividers>
          <FormControl sx={{ m: 1, minWidth: 320 }}>
          <Typography style={{ paddingTop: 12 }}
              gutterBottom variant="h7" align="left">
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
          <Button autoFocus onClick={handleClose1}>
            Close
          </Button>
          <Button autoFocus onClick={onSubmitHandle2}>
            Add
          </Button>
        </DialogActions>
      </BootstrapDialog>

    </div>
  );
}

export default EditProject;
