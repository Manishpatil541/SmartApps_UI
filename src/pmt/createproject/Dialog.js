import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import Stack from '@mui/material/Stack';
import { useState } from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import OutlinedInput from '@mui/material/OutlinedInput';
import FormControl from '@mui/material/FormControl';
import ProjectService from '../service';
import Grid from '@mui/material/Grid';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import { ToastContext } from "../../providers/ToastProvider";


const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
  },
}));

const BootstrapDialogTitle = (props) => {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

BootstrapDialogTitle.propTypes = {
  children: PropTypes.node,
  onClose: PropTypes.func.isRequired,
};

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 30,
    },
  },
};

const years = [
  ' 0',
  ' 1',
  ' 2',
  ' 3',
  ' 4',
  ' 5',
  ' 6',
];
const months = [
  ' 0',
  ' 1',
  ' 2',
  ' 3',
  ' 4',
  ' 5',
  ' 6',
  ' 7',
  ' 8',
  ' 9',
  ' 10',
  ' 11'
];

const projectService = new ProjectService();

export default function DialogueForm({ openInputForm, handleClickClose }) {

  const [projectName, setProjectName] = useState("")
  const [projectId, setProjectId] = useState("")
  const [projectScope, setProjectScope] = useState("")
  const [projectType, setProjectType] = useState("")
  // const [projectStatus, setProjectStatus] = useState("")
  const [projectDescription, setProjectDescription] = useState("")
  const [projectHardware, setProjectHardware] = useState("")
  const [resource, setResource] = useState("")
  const [location, setLocation] = useState(" ")
  const [tool, setTool] = useState(" ")
  const [duration, setDuration] = useState(" ")
  const [year, setYear] = useState(" ")
  const [month, setMonth] = useState(" ")
  const [hours, setHours] = useState(" ")
  const [date, setDate] = useState(null);
  const [enddate, setEndDate] = useState(null);
  const [addprojectType, setAddProjectType] = useState("");
  const [addLocation, setAddLocation] = useState("");
  const [addTool, setAddTool] = useState("");
  const toast = useContext(ToastContext);

  const [options, setOptions] = useState({
    project_status: { choices: [] },
    type_pf_project: { choices: [] },
    location: { choices: [] },
    tools: { choices: [] },
  });
  const [open, setOpen] = React.useState(false);
  const [open1, setOpen1] = React.useState(false);
  const [toolopen, setToolOpen] = React.useState(false);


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


  const toolhandleClickOpen = () => {
    setToolOpen(true);
  };

  const toolhandleClose = () => {
    setToolOpen(false);
  };

  const onSubmitHandle2 = () => {
    const data = {
      work_location: addLocation,
    };
    projectService
      .postLocation(data)
      .then((_) => {
        setAddLocation("")
        handleClose1("")
        getOptions();
      })
      .catch((err) => {
        console.error(err);
      });
  }

  const onSubmitHandleTool = () => {
    const data = {
      tool_used: addTool,
    };
    projectService
      .postTool(data)
      .then((_) => {
        setAddTool("")
        toolhandleClose("")
        getOptions();
      })
      .catch((err) => {
        console.error(err);
      });
  }

  const onSubmitHandle1 = () => {
    const data = {
      type_of_project: addprojectType,
    };
    projectService
      .postProjectType(data)
      .then((_) => {
        setAddProjectType("")
        handleClose("")
        getOptions();
      })
      .catch((err) => {
        console.error(err);
      });
  }


  const onSubmitHandle = () => {
    const data = {
      project_name: projectName,
      project_id: projectId,
      project_type: projectType,
      scope_of_project: projectScope,
      project_desc: projectDescription,
      hardware_requirements: projectHardware,
      resource_type: resource,
      location: location,
      tools: tool,
      // duration: duration,
      estimated_hours: hours,
      start_date: date,
      end_date: enddate,
      // project_status: projectStatus,
      month: month,
      year: year
    };

    projectService
      .postprojectDetails(data)
      .then((_) => {
        handleClickClose();
        // setProjectStatus("");
        setProjectType("")
        setProjectName("");
        setProjectId("");
        setProjectScope("");
        setProjectDescription("");
        setProjectHardware("");
        setResource("");
        setLocation("");
        setTool("");
        // setDuration("");
        setHours("");
        setDate("");
        setEndDate("");
        toast.showSuccess("Data Added  Succssfully !!!!");
      })
      .catch((err) => {
        console.error(err);
      });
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

  const handleChange1 = (newValue) => {
    setDate(newValue);
  };

  const handleChange2 = (newValue) => {
    setEndDate(newValue);
  };

  return (
    <div>
      <BootstrapDialog
        onClose={handleClickClose}
        aria-labelledby="customized-dialog-title"
        open={openInputForm}
        fullWidth
        maxWidth="lg"
      >
        <BootstrapDialogTitle id="customized-dialog-title"
          onClose={handleClickClose}
        >
          Add Project
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <Box sx={{
            width: "100%",
            p: 1,
          }} >
            <Stack>
              <Stack spacing={1} marginBottom={2}>
                <h5 style={{ color: "Black" }}>Project Details</h5>
                <TextField width="400"
                  id="outlined-basic"
                  value={projectName}
                  label="Project Name"
                  onChange={(e) => setProjectName(e.target.value)}
                  variant="outlined" />
              </Stack>
              <Stack marginBottom>
                <TextField
                  id="outlined-basic"
                  onChange={(e) => setProjectId(e.target.value)}
                  value={projectId}
                  label="Project ID"
                  // size='small'
                  variant="outlined" />
              </Stack>
            </Stack>
            <Stack spacing={1} marginBottom={2}>
              <TextField id="outlined-basic"
                value={projectScope}
                label="Project Scope"
                onChange={(e) => setProjectScope(e.target.value)}
                variant="outlined" />
            </Stack>

            <InputLabel id="demo-multiple-name-label">Project Type</InputLabel>
            <Select
              sx={{ m: 1, width: 300 }}
              labelId="demo-multiple-name-label"
              id="demo-multiple-name"
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              input={<OutlinedInput label="Name" />}
              MenuProps={MenuProps}
            >
              {options.type_pf_project.choices.map((name) => (
                <MenuItem
                  key={name.value}
                  value={name.display_name}
                >
                  {name.display_name}
                </MenuItem>
              ))}
            </Select>
            <AddCircleOutlineRoundedIcon
              onClick={handleClickOpen}
            />
            <Stack spacing={1} marginBottom={2}>
              <TextareaAutosize
                label="Project Description"
                aria-label="minimum height"
                minRows={3}
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                placeholder="Project Description"
                style={{ width: "100%" }}
                variant="outlined" />
            </Stack>
            <Stack spacing={1} marginBottom={2}>
              <TextareaAutosize
                label="Hardware Requirement"
                aria-label="minimum height"
                minRows={3}
                value={projectHardware}
                onChange={(e) => setProjectHardware(e.target.value)}
                placeholder="Hardware Requirement"
                style={{ width: "100%" }}
                variant="outlined" />
            </Stack>
            <Stack spacing={1} marginBottom={2}>
              <InputLabel id="demo-simple-select-helper-label">Resource type</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={resource}
                label="Age"
                onChange={(e) => setResource(e.target.value)}>
                <MenuItem value={"Billable"}>Billable</MenuItem>
                <MenuItem value={"Non Billable"}>Non Billable</MenuItem>
              </Select>
            </Stack>
            <InputLabel id="demo-multiple-name-label">Location</InputLabel>
            <FormControl sx={{ m: 1, width: 300 }}>
              <InputLabel id="demo-multiple-name-label">Location</InputLabel>
              <Select

                labelId="demo-multiple-name-label"
                id="demo-multiple-name"
                // multiple
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                input={<OutlinedInput label="Location" />}
                MenuProps={MenuProps}
              >
                {options.location.choices.map((name) => (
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
            />
            <FormControl sx={{ m: 1, width: 300 }}>
              <InputLabel id="demo-multiple-name-label">status</InputLabel>
              <Select
                labelId="demo-multiple-name-label"
                id="demo-multiple-name"

                input={<OutlinedInput label="Location" />}
                MenuProps={MenuProps}
              >
                {options.project_status.choices.map((name) => (
                  <MenuItem
                    key={name.value}
                    value={name.value}
                  >
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <InputLabel id="demo-multiple-name-label">Tools Used</InputLabel>
            <FormControl sx={{ m: 1, width: 300 }}>
              <InputLabel id="demo-multiple-name-label">Tools Used</InputLabel>
              <Select
                labelId="demo-multiple-name-label"
                id="demo-multiple-name"
                // multiple
                value={tool}
                onChange={(e) => setTool(e.target.value)}
                input={<OutlinedInput label="Tools Used" />}
                MenuProps={MenuProps}
              >
                {options.tools.choices.map((name) => (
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
              onClick={toolhandleClickOpen}
            />
            <Stack spacing={1} marginBottom={2} >
              <InputLabel id="demo-simple-select-helper-label">Duration</InputLabel>
              <Box sx={{ width: '80%' }}>
                <Grid container rowSpacing={1} style={{ marginLeft: "20px" }} columnSpacing={{ xs: 2, sm: 2, md: 3 }}>
                  <Grid item xs={3}>
                    <FormControl sx={{ m: 1, width: 200 }}>
                      <InputLabel id="demo-multiple-name-label">Year</InputLabel>
                      <Select
                        labelId="demo-multiple-name-label"
                        id="demo-multiple-name"
                        // multiple
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        input={<OutlinedInput label="Name" />}
                        MenuProps={MenuProps}
                      >
                        {years.map((name) => (
                          <MenuItem
                            key={name}
                            value={name}
                          >
                            {name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={2}>
                    <FormControl sx={{ m: 1, width: 200 }}>
                      <InputLabel id="demo-multiple-name-label">Month</InputLabel>
                      <Select
                        labelId="demo-multiple-name-label"
                        id="demo-multiple-name"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        input={<OutlinedInput label="Month" />}
                        MenuProps={MenuProps}
                      >
                        {months.map((name) => (
                          <MenuItem
                            key={name}
                            value={name}
                          >
                            {name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
              </Box>
            </Stack>
            <Stack spacing={1} marginBottom={2}>
              <TextField width="100" id="outlined-basic"
                value={hours} label="Estimated hours"
                onChange={(e) => setHours(e.target.value)}
                variant="outlined" />
            </Stack>
            <Stack spacing={1} marginBottom={2}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DateTimePicker
                  label="Start Date&Time"
                  value={date}
                  // onChange={(e) => setDate(e.target.value)}
                  onChange={handleChange1}
                  renderInput={(params) => <TextField {...params} />}
                />
              </LocalizationProvider>
               {/* <TextField
                id="datetime-local"
                label="Start Date&Time"
                type="datetime-local"
                onChange={handleChange1}
                InputLabelProps={{
                  shrink: true,
                }}
              /> */}
            </Stack>
            <Stack spacing={1} marginBottom={2}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DateTimePicker
                  label="End Date&Time"
                  value={enddate}
                  // onChange={(e) => setDate(e.target.value)}
                  onChange={handleChange2}
                  renderInput={(params) => <TextField {...params} />}
                />
              </LocalizationProvider>
              {/* <TextField
                id="datetime-local"
                label="End Date&Time"
                type="datetime-local"
                onChange={handleChange2}
                InputLabelProps={{
                  shrink: true,
                }}
              /> */}
            </Stack>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleClickClose} >
            Cancel
          </Button>
          <Button autoFocus onClick={onSubmitHandle} >
            Submit
          </Button>
        </DialogActions>
      </BootstrapDialog>

      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        <DialogActions >
          <Typography sx={{ marginRight: "60%", fontWeight: "bold" }}>
            Add Project Type
          </Typography>
        </DialogActions>
        <DialogContent dividers>
          <FormControl sx={{ m: 1, minWidth: 320 }}>
            <Typography style={{ paddingTop: 12 }}
              gutterbottom=" true" variant="h7" align="left">
              Project Type
            </Typography>
            <TextField
              placeholder="Project Type"
              label="Project Type"
              value={addprojectType}
              onChange={(e) => setAddProjectType(e.target.value)}
              variant="outlined"
              fullWidth required />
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
            Add Location
          </Typography>
        </DialogActions>
        <DialogContent dividers>
          <FormControl sx={{ m: 1, minWidth: 320 }}>
            <Typography style={{ paddingTop: 12 }}
              gutterbottom=" true" variant="h7" align="left">
              Add Location
            </Typography>
            <TextField
              placeholder="Add Location"
              label="Add Location"
              value={addLocation}
              onChange={(e) => setAddLocation(e.target.value)}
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


      <BootstrapDialog
        onClose={toolhandleClose}
        aria-labelledby="customized-dialog-title"
        open={toolopen}
      >
        <DialogActions >
          <Typography sx={{ marginRight: "60%", fontWeight: "bold" }}>
            Add Tool
          </Typography>
        </DialogActions>
        <DialogContent dividers>
          <FormControl sx={{ m: 1, minWidth: 320 }}>
            <Typography style={{ paddingTop: 12 }}
              gutterbottom=" true" variant="h7" align="left">
              Add Tool
            </Typography>
            <TextField
              placeholder="Add Tool"
              label="Add Tool"
              value={addTool}
              onChange={(e) => setAddTool(e.target.value)}
              variant="outlined"
              fullWidth required />
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={toolhandleClose}>
            Close
          </Button>
          <Button autoFocus onClick={onSubmitHandleTool}>
            Add
          </Button>
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
