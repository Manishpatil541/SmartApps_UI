import React, { useContext, useState } from "react";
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

import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { ToastContext } from "../../providers/ToastProvider";
import { TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import { Table } from "react-bootstrap";
import { TableContainer } from "@mui/material";
import Paper from "@mui/material/Paper";
import { useFormik } from "formik";
import * as Yup from "yup";

const projectService = new ProjectService();

function AssignProjectCode() {
  const [employeeName, setEmployeeName] = useState("");
  const [projectName, setProjectName] = useState("");
  const [projectCode, setProjectCode] = useState("");
  const [partNumber, setPartNumber] = useState("");
  const [estimatedHre, setEstimatedHrs] = useState("");
  const [endDate, setEndDate] = useState(null);
  const [open1, setOpen1] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [comments, setComments] = useState("");

  const [addPartNo, setAddPartNo] = useState("");
  const [partProjectName, setPartProjectName] = useState("");
  const [partProjectCode, setPartProjectCode] = useState("");
  const toast = useContext(ToastContext);
  const [projectData, setProjectData] = useState("");

  const [options, setOptions] = useState({
    project_name: { choices: [] },
    project_code: { choices: [] },
    team_member: { choices: [] },
    part_no: { choices: [] },
  });

  console.log(options);

  function convertDate(endDate) {
    let date = new Date(endDate),
      month = ("0" + (date.getMonth() + 1)).slice(-2),
      day = ("0" + date.getDate()).slice(-2);
    return [date.getFullYear(), month, day].join("-");
  }

  const getData = () => {
    projectService
      .getAssignProjectCode()
      .then((res) => setProjectData(res.data))
      .catch((err) => console.error(err));
  };

  React.useEffect(() => {
    getData();
  }, []);

  const getOptions = () => {
    projectService
      .getAssignCodeOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getOptions();
  }, []);

  const onSubmitHandle1 = () => {
    const data = {
      part_no: addPartNo,
      project_name: partProjectName,
      project_code: partProjectCode,
    };
    projectService
      .postPartNumber(data)
      .then((_) => {
        setAddPartNo("");
        setPartProjectName("");
        setPartProjectCode("");
        handleClose1();
        getOptions();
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

  const handleChange1 = (newValue) => {
    setStartDate(newValue);
  };

  const handleClickOpen1 = () => {
    setOpen1(true);
  };

  const handleClose1 = () => {
    setOpen1(false);
  };

  const formik = useFormik({
    initialValues: {
      project_name: "",
      project_code: "",
      part_no: "",
      estimated_hours: "",
      end_date: null,
      start_date: null,
      team_member: [],
      comments: "",
    },
    onSubmit: () => {
      const data = {
        project_name: formik.values.project_name,
        project_code: formik.values.project_code,
        part_no: formik.values.part_no,
        estimated_hours: formik.values.estimated_hours,
        end_date: end_date,
        start_date: start_date,
        team_member: formik.values.team_member,
        comments: formik.values.comments,
      };
      projectService
        .postProjectCode(data)
        .then((_) => {
          setProjectName("");
          setEmployeeName("");
          setProjectCode("");
          setPartNumber("");
          setEstimatedHrs("");
          setEndDate("");
          setStartDate("");
          setComments("");
          toast.showSuccess("Data Added  Succssfully !!!!");
          getData();
        })
        .catch((err) => {
          console.error(err);
        });
    },
    validationSchema: Yup.object({
      project_name: Yup.string().required("Project name is required"),
      project_code: Yup.string().required("Project Code is required"),
      part_no: Yup.string().required("Part No is required"),
      estimated_hours: Yup.string().required("Est Hrs are required"),
      end_date: Yup.string().required("End Date is required").nullable(true),
      start_date: Yup.string()
        .required("Start Date is required")
        .nullable(true),
      team_member: Yup.array().required("Team member is required"),
      comments: Yup.string().required("comments are required"),
    }),
  });

  const onSubmitHandle = () => {
    formik.handleSubmit();
  };

  const end_date = formik.values.end_date
    ? convertDate(formik.values.end_date)
    : "";
  const start_date = formik.values.end_date
    ? convertDate(formik.values.start_date)
    : "";

  const deleteActivity = (id) => {
    projectService.deleteAssignProjectCode(id).then(() => {
      toast.showError("Activity Deleted  Succssfully !!!!");
      getData();
    });
  };

  return (
    <div>
      <div style={{ position: "relative", top: "120px" }}>
        <Typography style={{ padding: 10 }} gutterbottom=" true" variant="h5" align="center">
          Assign Project Code
        </Typography>

        <Grid>
          <Card
            style={{
              maxWidth: 600,
              padding: "20px ",
              backgroundColor: "#f5f5f5",
              margin: "0 auto",
            }}
          >
            <CardContent>
              <form>
                <Grid container spacing={1}>
                  <Grid xs={12} sm={6} item>
                    <Typography gutterbottom=" true" variant="h7" align="left">
                      Project Name
                    </Typography>
                    <FormControl sx={{ m: 1, minWidth: 220 }}>
                      <InputLabel id="demo-simple-select-helper-label">
                        Project Name
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="Project Name"
                        sx={{ width: "220px" }}
                        name="project_name"
                        value={formik.values.project_name}
                        onChange={formik.handleChange}
                        input={<OutlinedInput label="Project Name" />}
                        MenuProps={MenuProps}
                      >
                        {options.project_name.choices.map((name) => (
                          <MenuItem key={name.value} value={name.value}>
                            {name.display_name}
                          </MenuItem>
                        ))}
                      </Select>
                      {formik.touched.project_name &&
                      formik.errors.project_name ? (
                        <p style={{ color: "red" }}>
                          {formik.errors.project_name}
                        </p>
                      ) : null}
                    </FormControl>
                  </Grid>
                  <Grid xs={12} sm={6} item>
                    <Typography gutterbottom=" true" variant="h7" align="left">
                      Project Code
                    </Typography>
                    <FormControl sx={{ m: 1, minWidth: 220 }}>
                      <InputLabel id="demo-simple-select-helper-label">
                        Project Code
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="Project Code"
                        sx={{ width: "220px" }}
                        name="project_code"
                        value={formik.values.project_code}
                        onChange={formik.handleChange}
                        input={<OutlinedInput label="Project Code" />}
                        MenuProps={MenuProps}
                      >
                        {options.project_code.choices.map((name) => (
                          <MenuItem key={name.value} value={name.value}>
                            {name.display_name}
                          </MenuItem>
                        ))}
                      </Select>
                      {formik.touched.project_code &&
                      formik.errors.project_code ? (
                        <p style={{ color: "red" }}>
                          {formik.errors.project_code}
                        </p>
                      ) : null}
                    </FormControl>
                  </Grid>
                  <Grid xs={12} sm={6} item>
                    <Typography gutterbottom=" true" variant="h7" align="left">
                      Part Number
                    </Typography>
                    <FormControl sx={{ m: 1, minWidth: 220 }}>
                      <InputLabel id="demo-simple-select-helper-label">
                        {" "}
                        Part Number
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="Part Number"
                        sx={{ width: "220px" }}
                        name="part_no"
                        value={formik.values.part_no}
                        onChange={formik.handleChange}
                        input={<OutlinedInput label="Part Number" />}
                        MenuProps={MenuProps}
                      >
                        {options.part_no.choices.map((name) => (
                          <MenuItem key={name.value} value={name.value}>
                            {name.display_name}
                          </MenuItem>
                        ))}
                      </Select>
                      {formik.touched.part_no && formik.errors.part_no ? (
                        <p style={{ color: "red" }}>{formik.errors.part_no}</p>
                      ) : null}
                    </FormControl>
                    <AddCircleOutlineRoundedIcon
                      onClick={handleClickOpen1}
                      sx={{ marginTop: "20px" }}
                    />
                  </Grid>
                  <Grid xs={12} sm={6} item>
                    <Typography
                      sx={{ marginBottom: "15px" }}
                      gutterbottom=" true"
                      variant="h7"
                      align="left"
                    >
                      Estimated Hours
                    </Typography>
                    <FormControl sx={{ minWidth: 220 }}>
                      <TextField
                        sx={{ minWidth: 150 }}
                        placeholder="Estimated Hours"
                        name="estimated_hours"
                        value={formik.values.estimated_hours}
                        onChange={formik.handleChange}
                        label="Estimated Hours"
                        variant="outlined"
                        fullWidth
                        required
                      />
                      {formik.touched.estimated_hours &&
                      formik.errors.estimated_hours ? (
                        <p style={{ color: "red" }}>
                          {formik.errors.estimated_hours}
                        </p>
                      ) : null}
                    </FormControl>
                  </Grid>
                  <Grid xs={12} sm={6} item>
                    <Typography gutterbottom=" true" variant="h7" align="left">
                      Start Date
                    </Typography>
                    <FormControl sx={{ m: 1, minWidth: 200 }}>
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          label="Start Date"
                          value={formik.values.start_date}
                          onChange={(value) =>
                            formik.handleChange({
                              target: { name: "start_date", value: value },
                            })
                          }
                          renderInput={(params) => <TextField {...params} />}
                        />
                      </LocalizationProvider>
                      {formik.touched.start_date && formik.errors.start_date ? (
                        <p style={{ color: "red" }}>
                          {formik.errors.start_date}
                        </p>
                      ) : null}
                    </FormControl>
                  </Grid>
                  <Grid xs={12} sm={6} item>
                    <Typography gutterbottom=" true" variant="h7" align="left">
                      End Date
                    </Typography>
                    <FormControl sx={{ m: 1, minWidth: 200 }}>
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          sx={{ height: "30px" }}
                          label="End Date"
                          value={formik.values.end_date}
                          onChange={(value) =>
                            formik.handleChange({
                              target: { name: "end_date", value: value },
                            })
                          }
                          format="YYYY-MM-DD"
                          renderInput={(params) => <TextField {...params} />}
                        />
                      </LocalizationProvider>
                      {formik.touched.end_date && formik.errors.end_date ? (
                        <p style={{ color: "red" }}>{formik.errors.end_date}</p>
                      ) : null}
                    </FormControl>
                  </Grid>

                  <Grid xs={12} sm={6} item>
                    <Typography gutterbottom=" true" variant="h7" align="left">
                      Team Members
                    </Typography>
                    <FormControl sx={{ m: 1, minWidth: 220 }}>
                      <InputLabel id="demo-simple-select-helper-label">
                        Team Members
                      </InputLabel>
                      <Select
                        multiple={true}
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="Select"
                        sx={{ width: "220px" }}
                        name="team_member"
                        value={formik.values.team_member}
                        onChange={formik.handleChange}
                        input={<OutlinedInput label="Team Member" />}
                        MenuProps={MenuProps}
                      >
                        {options.team_member.choices.map((name) => (
                          <MenuItem key={name.value} value={name.display_name}>
                            {name.display_name}
                          </MenuItem>
                        ))}
                      </Select>
                      {formik.touched.team_member &&
                      formik.errors.team_member ? (
                        <p style={{ color: "red" }}>
                          {formik.errors.team_member}
                        </p>
                      ) : null}
                    </FormControl>
                  </Grid>
                  <Grid xs={12} sm={6} item>
                    <Typography gutterbottom=" true" variant="h7" align="left">
                      Comments
                    </Typography>
                    <FormControl sx={{ m: 1, minWidth: 220 }}>
                      <TextField
                        sx={{ minWidth: 150 }}
                        placeholder="Comments"
                        name="comments"
                        value={formik.values.comments}
                        onChange={formik.handleChange}
                        label="Comments"
                        variant="outlined"
                        fullWidth
                        required
                      />
                      {formik.touched.comments && formik.errors.comments ? (
                        <p style={{ color: "red" }}>{formik.errors.comments}</p>
                      ) : null}
                    </FormControl>
                  </Grid>
                  <Button
                    sx={{ marginLeft: "42%" }}
                    align="left"
                    variant="outlined"
                    color="primary"
                    onClick={onSubmitHandle}
                  >
                    Add
                  </Button>
                </Grid>
              </form>
            </CardContent>
          </Card>
        </Grid>

        <Dialog open={open1} onClose={handleClose1}>
          {/* <DialogTitle>Add Part No</DialogTitle> */}
          <DialogActions>
            <Typography sx={{ marginRight: "70%", fontWeight: "bold" }}>
              Add Part Number
            </Typography>
          </DialogActions>
          <DialogContent dividers>
            <FormControl sx={{ minWidth: 220 }}>
              <Typography
                style={{ paddingTop: 1 }}
                gutterbottom=" true"
                variant="h7"
                align="left"
              >
                Add Part Number
              </Typography>
              <TextField
                placeholder=" Add Part Number"
                label=" Add Part Number"
                value={addPartNo}
                onChange={(e) => setAddPartNo(e.target.value)}
                variant="outlined"
                fullWidth
                required
              />
            </FormControl>
            <FormControl sx={{ minWidth: 240, marginLeft: "20px" }}>
              <Typography
                style={{ paddingTop: 1 }}
                gutterbottom=" true"
                variant="h7"
                align="left"
              >
                Project Name
              </Typography>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label="Project Name"
                sx={{ width: "220px" }}
                value={partProjectName}
                onChange={(e) => setPartProjectName(e.target.value)}
                input={<OutlinedInput label="Location" />}
                MenuProps={MenuProps}
              >
                {options.project_name.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl sx={{ m: 1, minWidth: 240 }}>
              <Typography
                style={{ paddingTop: 1 }}
                gutterbottom=" true"
                variant="h7"
                align="left"
              >
                Project Code
              </Typography>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label="Project Code"
                sx={{ width: "220px" }}
                value={partProjectCode}
                onChange={(e) => setPartProjectCode(e.target.value)}
                input={<OutlinedInput label="Location" />}
                MenuProps={MenuProps}
              >
                {options.project_code.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose1}>Cancel</Button>
            <Button onClick={onSubmitHandle1}>Add</Button>
          </DialogActions>
        </Dialog>
      </div>
      <TableContainer sx={{ padding: "50px" }} component={Paper} style={{ position: "relative", top: "120px" }}>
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
              <TableCell sx={{ fontSize: "14px" }}>Project Name</TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Project Code </TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Part No </TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Assigned To </TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Assigned By </TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Start Date </TableCell>
              <TableCell sx={{ fontSize: "14px" }}>End Date </TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Estimated Hours </TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Comments</TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {projectData &&
              projectData.map((data) => (
                <TableRow>
                  <TableCell sx={{ fontSize: "16px" }}>{data.id}</TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>
                    {data.project}
                  </TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>
                    {data.project_code}
                  </TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>
                    {data.part_no}{" "}
                  </TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>
                    {data.teammember}{" "}
                  </TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>
                    {data.created_by_name}{" "}
                  </TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>
                    {data.start_date}{" "}
                  </TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>
                    {data.end_date}{" "}
                  </TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>
                    {data.estimated_hours}{" "}
                  </TableCell>
                  <TableCell sx={{ fontSize: "16px" }}>
                    {data.comments}{" "}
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

export default AssignProjectCode;
