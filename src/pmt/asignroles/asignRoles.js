import React, { useContext } from "react";
import { useState } from "react";
import TextField from "@mui/material/TextField";
import { OutlinedInput } from "@mui/material";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import CardContent from "@mui/material/CardContent";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import ProjectService from "../service";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { ToastContext } from "../../providers/ToastProvider";
import { TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import { TableContainer } from "@mui/material";
import Paper from "@mui/material/Paper";
import { Table } from "react-bootstrap";
import { useFormik } from "formik";
import * as Yup from "yup";
import CircularProgress from "@mui/material/CircularProgress";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";

const projectService = new ProjectService();

function AsignRoles() {
  // const [projectName, setProjectName] = useState('');
  const [projectData, setProjectData] = useState("");

  const [addRole, setAddRole] = useState("");
  const [roleDept, setRoleDept] = useState("");
  const [addDept, setAddDept] = useState("");
  const toast = useContext(ToastContext);
  const [loading, setLoading] = useState(true);
  const [read, setRead] = useState(false);
  const [write, setWrite] = useState(false);
  const [modify, setModify] = useState(false);

  const [options, setOptions] = useState({
    user: { choices: [] },
  });

  const [roleOptions, setRoleOptions] = React.useState({
    role: { choices: [] },
    department: { choices: [] },
    project_name: { choices: [] },
    employee: { choices: [] },
    folder_path: { choices: [] },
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

  const getData = () => {
    projectService
      .getAssignRoleData()
      .then((res) => setProjectData(res.data))
      .catch((err) => console.error(err));
  };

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
    getData();
  }, []);

  const getroleOptions = () => {
    projectService
      .getRoleOptions()
      .then((data) => {
        setRoleOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getroleOptions();
  }, []);

  const onSubmitHandle1 = () => {
    const data = {
      department: roleDept,
      role: addRole,
    };
    projectService
      .postRole(data)
      .then((_) => {
        setRoleDept("");
        setAddRole("");
        handleClose1("");
        getroleOptions();
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const formik = useFormik({
    initialValues: {
      employee: [],
      role: "",
      working_location: "",
      project_name: "",
      folder_path: "",
      modify: false,
      Write: false,
      read: false,
    },

    onSubmit: (values) => {
      // setLoading(false);
      const data = {
        project_name: formik.values.project_name,
        location: formik.values.working_location,
        employee: formik.values.employee,
        role: formik.values.role,
        folder_path: formik.values.folder_path,
        read: read,
        modify: modify,
        Write: write,
      };
      projectService
        .postRoleDetails(data)
       
        .then((_) => {
          // setLoading(true);
          getData();
          toast.showSuccess("Data Added  Succssfully !!!!");
        })
        .catch((err) => {
          if (err.response.status === 500) {
              toast.showError("There was an error posting data");
              // setLoading(false);
          }
          toast.showWarning("There was an error fetching data");
           
      });
    },
    validationSchema: Yup.object().shape({
      project_name: Yup.string().required("Project name is required"),
      working_location: Yup.string().required("Work Location is required"),
      role: Yup.string().required("Role is required"),
      employee: Yup.array().required("Employee is required"),
      folder_path: Yup.string().required("folder_path is required"),
    }),
  });

  const onSubmitHandle = () => {
    formik.handleSubmit();
  };

  const deleteActivity = (id) => {
    projectService.deleteAssignRole(id).then(() => {
      toast.showError("Activity Deleted  Succssfully !!!!");
      getData();
    });
  };

  return (
    <div>
      <div>
        <Typography
          style={{ padding: 10 }}
          gutterbottom=" true"
          variant="h5"
          align="center"
        >
          Assign Roles
        </Typography>
        <Grid>
          <Card
            style={{
              maxWidth: 600,
              backgroundColor: "#f5f5f5",
              padding: "20px",
              margin: "0 auto",
            }}
          >
            <CardContent>
              <form>
                <Grid container spacing={1}>
                  <Grid xs={12} sm={6} item>
                    <FormControl sx={{ m: 1, minWidth: 220 }}>
                      <InputLabel id="demo-simple-select-helper-label">
                        Project Name
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="Project Name"
                        required
                        name="project_name"
                        value={formik.values.project_name}
                        onChange={formik.handleChange}
                        input={<OutlinedInput label="Project Name" />}
                        MenuProps={MenuProps}
                      >
                        {roleOptions &&
                          roleOptions.project_name.choices.map((name) => (
                            <MenuItem key={name.value} value={name.value}>
                              {name.display_name}
                            </MenuItem>
                          ))}
                      </Select>
                    </FormControl>
                    {formik.touched.project_name &&
                    formik.errors.project_name ? (
                      <p style={{ color: "red" }}>
                        {formik.errors.project_name}
                      </p>
                    ) : null}
                  </Grid>
                  <Grid xs={12} sm={6} style={{ paddingTop: 12 }} item>
                    <TextField
                      sx={{ m: 1 }}
                      placeholder="Working location"
                      label=" Working location"
                      name="working_location"
                      value={formik.values.working_location}
                      onChange={formik.handleChange}
                      variant="outlined"
                    />
                    {formik.touched.working_location &&
                    formik.errors.working_location ? (
                      <p style={{ color: "red" }}>
                        {formik.errors.working_location}
                      </p>
                    ) : null}
                  </Grid>
                  <Grid xs={12} sm={6} item>
                    <FormControl sx={{ m: 1, minWidth: 220 }}>
                      <InputLabel id="demo-simple-select-helper-label">
                        Select Employee
                      </InputLabel>
                      <Select
                        multiple={true}
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="Select Employee"
                        sx={{ width: "220px" }}
                        name="employee"
                        value={formik.values.employee}
                        onChange={formik.handleChange}
                        input={<OutlinedInput label="Select Employee" />}
                        MenuProps={MenuProps}
                      >
                        {roleOptions.employee.choices.map((name) => (
                          <MenuItem key={name.value} value={name.value}>
                            {name.display_name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    {formik.touched.employee && formik.errors.employee ? (
                      <p style={{ color: "red" }}>{formik.errors.employee}</p>
                    ) : null}
                  </Grid>
                   
                  <Grid xs={12} sm={6} item>
                    <FormControl sx={{ m: 1, minWidth: 220 }}>
                      <InputLabel id="demo-simple-select-helper-label">
                        Select Role
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="Select Role"
                        sx={{ width: "220px" }}
                        name="role"
                        value={formik.values.role}
                        onChange={formik.handleChange}
                        input={<OutlinedInput label="Select Role" />}
                        MenuProps={MenuProps}
                      >
                        {roleOptions &&
                          roleOptions.role.choices.map((name) => (
                            <MenuItem key={name.value} value={name.value}>
                              {name.display_name}
                            </MenuItem>
                          ))}
                      </Select>
                    </FormControl>
                    {formik.touched.role && formik.errors.role ? (
                      <p style={{ color: "red" }}>{formik.errors.role}</p>
                    ) : null}
                  </Grid>
                  <Grid xs={12} sm={6} item>
                    <FormControl sx={{ m: 1, minWidth: 220 }}>
                      <InputLabel id="demo-simple-select-helper-label">
                        Select Drive
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label=" Select  Drive"
                        sx={{ width: "220px" }}
                        name="folder_path"
                        value={formik.values.folder_path}
                        onChange={formik.handleChange}
                        input={<OutlinedInput label=" Select  Drive " />}
                        MenuProps={MenuProps}
                      >
                        {roleOptions &&
                          roleOptions.folder_path.choices.map((name) => (
                            <MenuItem key={name.value} value={name.value}>
                              {name.display_name}
                            </MenuItem>
                          ))}
                      </Select>
                    </FormControl>
                    {formik.touched.folder_path && formik.errors.folder_path ? (
                      <p style={{ color: "red" }}>
                        {formik.errors.folder_path}
                      </p>
                    ) : null}
                  </Grid>
                  <Grid xs={12} sm={6} item>
                    <FormControlLabel
                      control={
                        <Checkbox value={read} onClick={() => setRead(!read)} />
                      }
                      label="Read"
                    />
                    <FormControlLabel
                      control={<Checkbox onClick={() => setWrite(!write)} />}
                      label="write"
                    />
                    <FormControlLabel
                      control={<Checkbox onClick={() => setModify(!modify)} />}
                      label="Modify"
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      color="primary"
                      onClick={onSubmitHandle}
                    >
                      Submit
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </CardContent>
          </Card>
          {!loading && (
            <>
              {" "}
              <CircularProgress
                disableShrink
                sx={{ position: "relative", left: "800px", top: "10px" }}
              />
              <p style={{ position: "relative", left: "800px" }}>Loading ...</p>{" "}
            </>
          )}
        </Grid>

        {/* ------------------------------------------------------------ */}

        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>Add Department</DialogTitle>
          <DialogContent dividers>
            <FormControl sx={{ m: 1, minWidth: 320 }}>
              <Typography
                style={{ paddingTop: 12 }}
                gutterbottom=" true"
                variant="h7"
                align="left"
              >
                Add Department
              </Typography>
              <TextField
                placeholder="Add Department"
                label="Add Department"
                value={addDept}
                onChange={(e) => setAddDept(e.target.value)}
                variant="outlined"
                fullWidth
                required
              />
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
              <Typography
                style={{ paddingTop: 12 }}
                gutterbottom=" true"
                variant="h7"
                align="left"
              >
                Employee Role
              </Typography>
              <TextField
                placeholder="Employee Role"
                label="Employee Role"
                value={addRole}
                onChange={(e) => setAddRole(e.target.value)}
                variant="outlined"
                fullWidth
                required
              />
            </FormControl>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose1}>Close</Button>
            <Button onClick={onSubmitHandle1}>Add</Button>
          </DialogActions>
        </Dialog>
      </div>

      <TableContainer
        sx={{ padding: "50px" }}
        component={Paper}
        style={{ position: "relative", top: "120px" }}
      >
        <Table>
          <TableHead>
            <TableRow
              sx={{
                "& .MuiTableCell-root": {
                  fontWeight: 600,
                },
              }}
              style={{ backgroundColor: "#57C4BE" }}
            >
              <TableCell sx={{ fontSize: "14px" }}> Sl.no</TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Employee Name</TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Employee Role </TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Created By</TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {projectData &&
              projectData.map((data) => (
                <TableRow>
                  <TableCell sx={{ fontSize: "16px" }}>{data.id}</TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>
                    {data.employeename}
                  </TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>
                    {data.userrole}
                  </TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>
                    {" "}
                    {data.created_by_name}
                  </TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>
                    <Button
                      onClick={() => deleteActivity(data.id)}
                      variant="outlined"
                      color="error"
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

export default AsignRoles;
