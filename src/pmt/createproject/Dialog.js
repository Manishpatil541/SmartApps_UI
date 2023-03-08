import React, { useContext } from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import Stack from "@mui/material/Stack";
import { useState } from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import OutlinedInput from "@mui/material/OutlinedInput";
import FormControl from "@mui/material/FormControl";
import ProjectService from "../service";
import Grid from "@mui/material/Grid";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import { ToastContext } from "../../providers/ToastProvider";
import { useFormik } from "formik";
import * as Yup from "yup";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import Chip from "@mui/material/Chip";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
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
            position: "absolute",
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

const years = [" 0", " 1", " 2", " 3", " 4", " 5", " 6"];
const months = [
  " 0",
  " 1",
  " 2",
  " 3",
  " 4",
  " 5",
  " 6",
  " 7",
  " 8",
  " 9",
  " 10",
  " 11",
];

const projectService = new ProjectService();

export default function DialogueForm({ openInputForm, handleClickClose }) {
  const [projectName, setProjectName] = useState("");
  const [projectId, setProjectId] = useState("");
  const [projectScope, setProjectScope] = useState("");
  const [projectType, setProjectType] = useState("");
  // const [projectStatus, setProjectStatus] = useState("")
  const [projectDescription, setProjectDescription] = useState("");
  const [projectHardware, setProjectHardware] = useState("");
  const [resource, setResource] = useState("");
  const [location, setLocation] = useState(" ");
  const [tool, setTool] = useState(" ");
  const [duration, setDuration] = useState(" ");
  const [year, setYear] = useState(" ");
  const [month, setMonth] = useState(" ");
  const [hours, setHours] = useState(" ");
  const [date, setDate] = useState(null);
  const [enddate, setEndDate] = useState(null);
  const [addprojectType, setAddProjectType] = useState("");
  const [addLocation, setAddLocation] = useState("");
  const [addTool, setAddTool] = useState("");
  const [status, setStatus] = useState("");
  const toast = useContext(ToastContext);
  const [loading, setLoading] = useState(true);

  const [options, setOptions] = useState({
    project_status: { choices: [] },
    type_pf_project: { choices: [] },
    location: { choices: [] },
    tools: { choices: [] },
  });
  const [open, setOpen] = React.useState(false);
  const [open1, setOpen1] = React.useState(false);
  const [toolopen, setToolOpen] = React.useState(false);

  const formik = useFormik({
    initialValues: {
      projectName: "",
      projectId: "",
      irrNo: "",
      projectScope: "",
      projectType: "",
      projectDescription: "",
      projectHardware: "",
      status: "",
      resource: "",
      tool: [],
      location: "",
      month: "",
      year: "",
      hours: "",
      enddate: null,
      date: null,
    },

    onSubmit: () => {
      setLoading(false);
       console.log(formik.values.tool)

      const data = {
        project_name: formik.values.projectName,
        project_id: formik.values.projectId,
        irr_number: formik.values.irrNo,
        scope_of_project: formik.values.projectScope,
        type_pf_project: formik.values.projectType,
        project_desc: formik.values.projectDescription,
        hardware_requirements: formik.values.projectHardware,
        project_status: formik.values.status,
        resource_type: formik.values.resource,
        tool: formik.values.tool,
        location: formik.values.location,
        month: formik.values.month,
        year: formik.values.year,
        estimated_hours: formik.values.hours,
        end_date: formik.values.enddate,
        start_date: formik.values.date,
      };
      
      projectService
        .postprojectDetails(data)
        .then((_) => {
          setLoading(true);
          handleClickClose();
          toast.showSuccess("Data Added  Succssfully !!!!");
        })
        .catch((err) => {
          console.error(err);
        });
    },
    validationSchema: Yup.object({
      projectName: Yup.string().required("Project name is required"),
      projectId: Yup.string().required("Project Id is required"),
      irrNo: Yup.string().required("irrNo  is required"),
      projectScope: Yup.string().required("project Scope is required"),
      projectType: Yup.string().required("project Type is required"),
      projectDescription: Yup.string().required(
        "project Description  is required"
      ),
      projectHardware: Yup.string().required("projectHardware is required"),
      status: Yup.string().required("status is required"),
      resource: Yup.string().required("resource is required"),
      location: Yup.string().required("location is required"),
      tool: Yup.array().required("tool is required"),
      month: Yup.string().required("month is required"),
      year: Yup.string().required("year is required"),
      hours: Yup.string().required("hours is required"),
      enddate: Yup.string().required("enddate is required").nullable(),
      date: Yup.string().required("date is required").nullable(),
    }),
  });

  const onSubmitHandle = () => {
    formik.handleSubmit();
  };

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
        setAddLocation("");
        handleClose1("");
        getOptions();
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const onSubmitHandleTool = () => {
    const data = {
      tool_used: addTool,
    };
    projectService
      .postTool(data)
      .then((_) => {
        setAddTool("");
        toolhandleClose("");
        getOptions();
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const onSubmitHandle1 = () => {
    const data = {
      type_of_project: addprojectType,
    };
    projectService
      .postProjectType(data)
      .then((_) => {
        setAddProjectType("");
        handleClose("");
        getOptions();
      })
      .catch((err) => {
        console.error(err);
      });
  };

  // const onSubmitHandle = () => {
  //   const data = {
  //     project_name: projectName,
  //     project_id: projectId,
  //     type_pf_project: projectType,
  //     scope_of_project: projectScope,
  //     project_desc: projectDescription,
  //     hardware_requirements: projectHardware,
  //     resource_type: resource,
  //     location: location,
  //     tools: tool,
  //     // duration: duration,
  //     estimated_hours: hours,
  //     start_date: date,
  //     end_date: enddate,
  //     // project_status: projectStatus,
  //     month: month,
  //     year: year
  //   };

  //   projectService
  //     .postprojectDetails(data)
  //     .then((_) => {
  //       handleClickClose();
  //       // setProjectStatus("");
  //       setProjectType("")
  //       setProjectName("");
  //       setProjectId("");
  //       setProjectScope("");
  //       setProjectDescription("");
  //       setProjectHardware("");
  //       setResource("");
  //       setLocation("");
  //       setTool("");
  //       // setDuration("");
  //       setHours("");
  //       setDate("");
  //       setEndDate("");
  //       toast.showSuccess("Data Added  Succssfully !!!!");
  //     })
  //     .catch((err) => {
  //       console.error(err);
  //     });
  // };

  const getOptions = () => {
    projectService
      .getProjectOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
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
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClickClose}
        >
          Add Project
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <Box
            sx={{
              width: "100%",
              p: 1,
            }}
          >
            <Stack>
              <Stack spacing={1} marginBottom={2}>
                <h5 style={{ color: "Black" }}>Project Details</h5>
                <TextField
                  width="400"
                  id="outlined-basic"
                  value={formik.values.projectName}
                  label="Project Name"
                  name="projectName"
                  onChange={formik.handleChange}
                  variant="outlined"
                />
                {formik.touched.projectName && formik.errors.projectName ? (
                  <p style={{ color: "red" }}>{formik.errors.projectName}</p>
                ) : null}
              </Stack>
              <Stack marginBottom>
                <TextField
                  id="outlined-basic"
                  onChange={formik.handleChange}
                  value={formik.values.projectId}
                  label="Project ID"
                  name="projectId"
                  // size='small'
                  variant="outlined"
                />
                {formik.touched.projectId && formik.errors.projectId ? (
                  <p style={{ color: "red" }}>{formik.errors.projectId}</p>
                ) : null}
              </Stack>
            </Stack>
            <Stack marginBottom>
                <TextField
                  id="outlined-basic"
                  onChange={formik.handleChange}
                  value={formik.values.irrNo}
                  label="Irr No"
                  name="irrNo"
                  // size='small'
                  variant="outlined"
                />
                {formik.touched.irrNo && formik.errors.irrNo ? (
                  <p style={{ color: "red" }}>{formik.errors.irrNo}</p>
                ) : null}
              </Stack>
            <Stack spacing={1} marginBottom={2}>
              <TextField
                id="outlined-basic"
                value={formik.values.projectScope}
                name="projectScope"
                label="Project Scope"
                onChange={formik.handleChange}
                variant="outlined"
              />
              {formik.touched.projectScope && formik.errors.projectScope ? (
                <p style={{ color: "red" }}>{formik.errors.projectScope}</p>
              ) : null}
            </Stack>

            <InputLabel id="demo-multiple-name-label">Project Type</InputLabel>
            <Select
              sx={{ m: 1, width: 300 }}
              labelId="demo-multiple-name-label"
              id="demo-multiple-name"
              value={formik.values.projectType}
              name="projectType"
              onChange={formik.handleChange}
              // onChange={(e) => setProjectType(e.target.value)}
              input={<OutlinedInput label="Name" />}
              MenuProps={MenuProps}
            >
              {options.type_pf_project.choices.map((name) => (
                <MenuItem key={name.value} value={name.value}>
                  {name.display_name}
                </MenuItem>
              ))}
            </Select>
            {formik.touched.projectType && formik.errors.projectType ? (
              <p style={{ color: "red" }}>{formik.errors.projectType}</p>
            ) : null}
            <AddCircleOutlineRoundedIcon onClick={handleClickOpen} />
            <Stack spacing={1} marginBottom={2}>
              <TextareaAutosize
                label="Project Description"
                aria-label="minimum height"
                minRows={3}
                value={formik.values.projectDescription}
                name="projectDescription"
                onChange={formik.handleChange}
                // onChange={(e) => setProjectDescription(e.target.value)}
                placeholder="Project Description"
                style={{ width: "100%" }}
                variant="outlined"
              />
              {formik.touched.projectDescription &&
              formik.errors.projectDescription ? (
                <p style={{ color: "red" }}>
                  {formik.errors.projectDescription}
                </p>
              ) : null}
            </Stack>
            <Stack spacing={1} marginBottom={2}>
              <TextareaAutosize
                label="Hardware Requirement"
                aria-label="minimum height"
                minRows={3}
                value={formik.values.projectHardware}
                name="projectHardware"
                onChange={formik.handleChange}
                // value={projectHardware}
                // onChange={(e) => setProjectHardware(e.target.value)}
                placeholder="Hardware Requirement"
                style={{ width: "100%" }}
                variant="outlined"
              />
              {formik.touched.projectHardware &&
              formik.errors.projectHardware ? (
                <p style={{ color: "red" }}>{formik.errors.projectHardware}</p>
              ) : null}
            </Stack>
            <Stack spacing={1} marginBottom={2}>
              <InputLabel id="demo-simple-select-helper-label">
                Resource type
              </InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={formik.values.resource}
                name="resource"
                onChange={formik.handleChange}
                // value={resource}
                label="Age"
                // onChange={(e) => setResource(e.target.value)}
              >
                <MenuItem value={"Billable"}>Billable</MenuItem>
                <MenuItem value={"Non Billable"}>Non Billable</MenuItem>
              </Select>
              {formik.touched.resource && formik.errors.resource ? (
                <p style={{ color: "red" }}>{formik.errors.resource}</p>
              ) : null}
            </Stack>
            <InputLabel id="demo-multiple-name-label">Location</InputLabel>
            <FormControl sx={{ m: 1, width: 300 }}>
              <InputLabel id="demo-multiple-name-label">Location</InputLabel>
              <Select
                labelId="demo-multiple-name-label"
                id="demo-multiple-name"
                // multiple
                value={formik.values.location}
                name="location"
                onChange={formik.handleChange}
                // value={location}
                // onChange={(e) => setLocation(e.target.value)}
                input={<OutlinedInput label="Location" />}
                MenuProps={MenuProps}
              >
                {options.location.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.location && formik.errors.location ? (
                <p style={{ color: "red" }}>{formik.errors.location}</p>
              ) : null}
            </FormControl>
            <AddCircleOutlineRoundedIcon onClick={handleClickOpen1} />
            <FormControl sx={{ m: 1, width: 300 }}>
              <InputLabel id="demo-multiple-name-label">status</InputLabel>
              <Select
                labelId="demo-multiple-name-label"
                id="demo-multiple-name"
                value={formik.values.status}
                name="status"
                onChange={formik.handleChange}
                input={<OutlinedInput label="Location" />}
                MenuProps={MenuProps}
              >
                {options.project_status.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.status && formik.errors.status ? (
                <p style={{ color: "red" }}>{formik.errors.status}</p>
              ) : null}
            </FormControl>

            <InputLabel id="demo-multiple-name-label">Tools Used</InputLabel>
            <FormControl sx={{ m: 1, width: 300 }}>
              <InputLabel id="demo-multiple-name-label">Tools Used</InputLabel>
               
              <Select
                multiple={true}
                labelId="demo-multiple-name-label"
                id="demo-multiple-name"
                // multiple
                value={formik.values.tool}
                name="tool"
                onChange={formik.handleChange}
                input={<OutlinedInput label="Tools Used" />}
                MenuProps={MenuProps}
              >
                {options.tools.choices.map((name) => (
                  <MenuItem key={name.value} value={name.display_name}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.tool && formik.errors.tool ? (
                <p style={{ color: "red" }}>{formik.errors.tool}</p>
              ) : null}
            </FormControl>
            <AddCircleOutlineRoundedIcon onClick={toolhandleClickOpen} />
            <Stack spacing={1} marginBottom={2}>
              <InputLabel id="demo-simple-select-helper-label">
                Duration
              </InputLabel>
              {/* <Box sx={{ width: "80%" }}> */}
                <Grid
                  container
                  rowSpacing={1}
                  style={{ marginLeft: "0px" }}
                  columnSpacing={{ xs: 2, sm: 2, md: 3 }}
                >
                  <Grid item xs={3}>
                    <FormControl sx={{ m: 1, width: 200 }}>
                      <InputLabel id="demo-multiple-name-label">
                        Year
                      </InputLabel>
                      <Select
                        labelId="demo-multiple-name-label"
                        id="demo-multiple-name"
                        // multiple
                        value={formik.values.year}
                        name="year"
                        onChange={formik.handleChange}
                        // value={year}
                        // onChange={(e) => setYear(e.target.value)}
                        input={<OutlinedInput label="Name" />}
                        MenuProps={MenuProps}
                      >
                        {years.map((name) => (
                          <MenuItem key={name} value={name}>
                            {name}
                          </MenuItem>
                        ))}
                      </Select>
                      {formik.touched.year && formik.errors.year ? (
                        <p style={{ color: "red" }}>{formik.errors.year}</p>
                      ) : null}
                    </FormControl>
                  </Grid>
                  <Grid item xs={2}>
                    <FormControl sx={{ m: 1, width: 200 }}>
                      <InputLabel id="demo-multiple-name-label">
                        Month
                      </InputLabel>
                      <Select
                        labelId="demo-multiple-name-label"
                        id="demo-multiple-name"
                        value={formik.values.month}
                        name="month"
                        onChange={formik.handleChange}
                        // value={month}
                        // onChange={(e) => setMonth(e.target.value)}
                        input={<OutlinedInput label="Month" />}
                        MenuProps={MenuProps}
                      >
                        {months.map((name) => (
                          <MenuItem key={name} value={name}>
                            {name}
                          </MenuItem>
                        ))}
                      </Select>
                      {formik.touched.month && formik.errors.month ? (
                        <p style={{ color: "red" }}>{formik.errors.month}</p>
                      ) : null}
                    </FormControl>
                  </Grid>
                </Grid>
              {/* </Box> */}
            </Stack>
            <Stack spacing={1} marginBottom={2}>
              <TextField
                width="100"
                id="outlined-basic"
                value={formik.values.hours}
                name="hours"
                onChange={formik.handleChange}
                // value={hours}
                label="Estimated hours"
                // onChange={(e) => setHours(e.target.value)}
                variant="outlined"
              />
              {formik.touched.hours && formik.errors.hours ? (
                <p style={{ color: "red" }}>{formik.errors.hours}</p>
              ) : null}
            </Stack>
            <Stack spacing={1} marginBottom={2}>
              <FormControl sx={{ m: 1, minWidth: 200 }}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    sx={{ height: "30px" }}
                    label="Start Date"
                    value={formik.values.date}
                    onChange={(value) =>
                      formik.handleChange({
                        target: { name: "date", value: value },
                      })
                    }
                    format="YYYY-MM-DD"
                    renderInput={(params) => <TextField {...params} />}
                  />
                </LocalizationProvider>
                {formik.touched.date && formik.errors.date ? (
                  <p style={{ color: "red" }}>{formik.errors.date}</p>
                ) : null}
              </FormControl>
            </Stack>
            <Stack spacing={1} marginBottom={2}>
              <FormControl sx={{ m: 1, minWidth: 200 }}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    sx={{ height: "30px" }}
                    label="End Date"
                    value={formik.values.enddate}
                    onChange={(value) =>
                      formik.handleChange({
                        target: { name: "enddate", value: value },
                      })
                    }
                    format="YYYY-MM-DD"
                    renderInput={(params) => <TextField {...params} />}
                  />
                </LocalizationProvider>
                {formik.touched.enddate && formik.errors.enddate ? (
                  <p style={{ color: "red" }}>{formik.errors.enddate}</p>
                ) : null}
              </FormControl>
            </Stack>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleClickClose}>
            Cancel
          </Button>
          <Button onClick={onSubmitHandle}>Submit</Button>
        </DialogActions>
      </BootstrapDialog>

      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        <DialogActions>
          <Typography sx={{ marginRight: "60%", fontWeight: "bold" }}>
            Add Project Type
          </Typography>
        </DialogActions>
        <DialogContent dividers>
          <FormControl sx={{ m: 1, minWidth: 320 }}>
            <Typography
              style={{ paddingTop: 12 }}
              gutterbottom=" true"
              variant="h7"
              align="left"
            >
              Project Type
            </Typography>
            <TextField
              placeholder="Project Type"
              label="Project Type"
              value={addprojectType}
              onChange={(e) => setAddProjectType(e.target.value)}
              variant="outlined"
              fullWidth
              required
            />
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
        <DialogActions>
          <Typography sx={{ marginRight: "60%", fontWeight: "bold" }}>
            Add Location
          </Typography>
        </DialogActions>
        <DialogContent dividers>
          <FormControl sx={{ m: 1, minWidth: 320 }}>
            <Typography
              style={{ paddingTop: 12 }}
              gutterbottom=" true"
              variant="h7"
              align="left"
            >
              Add Location
            </Typography>
            <TextField
              placeholder="Add Location"
              label="Add Location"
              value={addLocation}
              onChange={(e) => setAddLocation(e.target.value)}
              variant="outlined"
              fullWidth
              required
            />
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
        <DialogActions>
          <Typography sx={{ marginRight: "60%", fontWeight: "bold" }}>
            Add Tool
          </Typography>
        </DialogActions>
        <DialogContent dividers>
          <FormControl sx={{ m: 1, minWidth: 320 }}>
            <Typography
              style={{ paddingTop: 12 }}
              gutterbottom=" true"
              variant="h7"
              align="left"
            >
              Add Tool
            </Typography>
            <TextField
              placeholder="Add Tool"
              label="Add Tool"
              value={addTool}
              onChange={(e) => setAddTool(e.target.value)}
              variant="outlined"
              fullWidth
              required
            />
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
