import * as React from "react";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import TableCell from "@mui/material/TableCell";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import { Chip } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import {LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import {TableContainer,TableHead,Button,FormControl,} from "@mui/material";
import { InputLabel, MenuItem, Select, TextField } from "@mui/material";
import "./empConfirmation.css";
import ProjectService from "../service";
import { ToastContext } from '../../providers/ToastProvider';
import { useFormik } from "formik";
import * as Yup from "yup";

const projectService = new ProjectService();

function EmployeeConfirmation() {
//   const initialValues = {
//     customer_orientation_1: "",
//     customer_orientation_2: "",
//     customer_orientation_3: "",
//     operational_excellence_1: "",
//     operational_excellence_2: "",
//     self_development_1: "",
//     self_development_2: "",
//     people_management_1: "",
//     people_management_2: "",
//     reason: '',
//     reason_for_recomendation: "",
//     activity:'',
//   }

  // const [employeeName, setEmployeeName] = React.useState("");
  // const [adherence, setAdherence] = React.useState("");
  // const [startDate, setStartDate] = React.useState(null);
  // const [confirmationduedate, setconfirmationduedate] = React.useState(null);
  // const [grade, setGrade] = React.useState('');
  // const [probationPeriod, setProbationPeriod] = React.useState('');
  // const [location, setLocation] = React.useState('');
  // const [overallhealth, setOverallHealth] = React.useState('');
  // // const [formValues, setFormvalues] = React.useState(initialValues);
  // const [recommended, setRecommended] = React.useState('');
  const toast = React.useContext(ToastContext);


  const formik = useFormik({
    initialValues : {
      employee_name:'',
      employee_grade:"",
      location:"",
      startDate:null,
      confirmation_due_date:null,
      adherence_to_office_hour:"",
      period_on_probation:"",
      overall_health:"",
      reason_for_recomendation:"",
      recomended_for:"",
      extra_activity:"",
      customer_orientation_1: "",
      customer_orientation_2: "",
      customer_orientation_3: "",
      operational_excellence_1: "",
      operational_excellence_2: "",
      self_development_1: "",
      self_development_2: "",
      people_management_1: "",
      people_management_2: "",
    },
    onSubmit: (values) => {
    const data = {
      employee_name: formik.values.employee_name,
      employee_grade:formik.values.employee_grade,
      location:formik.values.location,
      doj: formik.values.startDate ,
      confirmation_due_date: formik.values.confirmation_due_date ,
      adherence_to_office_hour: formik.values.adherence_to_office_hour,
      period_on_probation: formik.values.period_on_probation,
      overall_health: formik.values.overall_health,
      reason_for_recomendation:formik.values.reason_for_recomendation,
      recomended_for: formik.values.recomended_for,
      extra_activity:formik.values.extra_activity,
      
      kra_employee_name: {
        customer_orientation_1: formik.values.customer_orientation_1,
        customer_orientation_2: formik.values.customer_orientation_2,
        customer_orientation_3: formik.values.customer_orientation_3,
        operational_excellence_1: formik.values.operational_excellence_1,
        operational_excellence_2: formik.values.operational_excellence_2,
        self_development_1: formik.values.self_development_1,
        self_development_2: formik.values.self_development_2,
        people_management_1: formik.values.people_management_1,
        people_management_2: formik.values.people_management_2,
      }
    };
    projectService
      .postConfirmationData(data)
      .then((_) => {
        formik.resetForm();
        toast.showSuccess("Submit Successfully!!");
      })
      .catch((err) => {
        console.error(err);
      });
  },
    validationSchema: Yup.object({
      employee_name: Yup.string().required("employee_name is required"),
      employee_grade: Yup.string().required("employee_grade is required"),
      location: Yup.string().required("Location is required"),
      startDate: Yup.string().required("startDate is required").nullable(true),
      confirmation_due_date: Yup.string().required("Confirmation due date is required").nullable(true),
      adherence_to_office_hour: Yup.string().required("adherence_to_office_hour is required"),
      period_on_probation: Yup.string().required("period_on_probation is required"),
      overall_health: Yup.string().required("overall_health is required"),
      reason_for_recomendation: Yup.string().required("recomended_for is required"),
      recomended_for: Yup.string().min(10, "minimum 10 characters").required("reason_for_recomendation is required"),
      extra_activity: Yup.string()
        .min(10, "minimum 10 characters")
        .required("extra_activity is required"),
    }),
  });

  const onSubmitHandle = () => {
    formik.handleSubmit();
  };

  const [options, setOptions] = React.useState({
    employee_name: { choices: [] },
    adherence_to_office_hour: { choices: [] },
    overall_health: { choices: [] },
    kra_employee_name: { choices: [] },
    reason_for_recomendation:{ choices: [] },
  });

  let names = [];
  names = options.employee_name.choices
  names.map((d) => {
    let a = d.display_name;
  })
  const getOptions = () => {
    projectService
      .getConfirmationOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getOptions();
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

  function convertDate(endDate) {
    let date = new Date(endDate),
      month = ("0" + (date.getMonth() + 1)).slice(-2),
      day = ("0" + date.getDate()).slice(-2);
    return [date.getFullYear(), month, day].join("-");

  }

  return (
    <div style={{ position: "relative", }}>
      <Grid
        container
        direction="column"
        justifyContent="center"
        alignItems="center"
      >
        <Paper elevation={2} sx={{ width: '400px', mt: 3, padding: 2 }}>
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Chip
              sx={{ fontSize: '20px', fontWeight: "600", backgroundColor: "#57C4BE", }}
              label="Employee Confirmation"
              variant="outlined"
            />
          </Grid>
          <Grid
            container
            direction="column"
            justifyContent="center"
            alignItems="center"
          >

            <FormControl size="small" sx={{ mt: 2 }}>
              <InputLabel
                sx={{ textAlign: "center", alignContent: "center" }}
                id="demo-simple-select-label"
              >
                Employee Name
              </InputLabel>
              <Select
                label="Employee Name"
                name="employee_name"
                sx={{ width: "350px" }}
                value={formik.values.employee_name}
                onChange={formik.handleChange}
                MenuProps={MenuProps}
              >
                {options.employee_name.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.employee_name && formik.errors.employee_name ? (
                <p style={{ color: "red" }}>{formik.errors.employee_name}</p>
              ) : null}
            </FormControl>

            <FormControl fullWidth sx={{ width: "350px", mt: 1 }}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="DOJ"
                  name="startDate"
                  value={formik.values.startDate}
                  onChange={(value) =>
                    formik.handleChange({
                      target: { name: "startDate", value: value },
                    })
                  }
                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                />
              </LocalizationProvider>
              {formik.touched.startDate && formik.errors.startDate ? (
                <p style={{ color: "red" }}>{formik.errors.startDate}</p>
              ) : null}
            </FormControl>

            <Grid>  
            <TextField
              size="small"
              name="employee_grade"
              value={formik.values.employee_grade}
              sx={{ width: "350px", mt: 1 }}
              id="outlined-basic"
              onChange={formik.handleChange}
              label="Employee Grade"
              variant="outlined"
            />
             {formik.touched.employee_grade && formik.errors.employee_grade ? (
                <p style={{ color: "red" }}>{formik.errors.employee_grade}</p>
              ) : null}
              </Grid> 
              
              <Grid>
            <TextField
              size="small"
              // disabled
              name="period_on_probation"
              value={formik.values.period_on_probation}
              sx={{ width: "350px", mt: 1 }}
              id="outlined-basic"
              onChange={formik.handleChange}
              label="Period on Probation"
              variant="outlined"
            />
            {formik.touched.period_on_probation && formik.errors.period_on_probation ? (
                <p style={{ color: "red" }}>{formik.errors.period_on_probation}</p>
              ) : null}
              </Grid>

            <FormControl sx={{ width: "350px", mt: 1 }}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Confirmation Due date"
                  name="confirmation_due_date"
                  value={formik.values.confirmation_due_date}
                  onChange={(value) =>
                    formik.handleChange({
                      target: { name: "confirmation_due_date", value: value },
                    })
                  }
                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                />
              </LocalizationProvider>
              {formik.touched.confirmation_due_date && formik.errors.confirmation_due_date ? (
                <p style={{ color: "red" }}>{formik.errors.confirmation_due_date}</p>
              ) : null}
            </FormControl>

            <Grid>
            <TextField
              size="small"
              name="location"
              sx={{ width: "350px", mt: 1 }}
              id="outlined-basic"
              value={formik.values.location}
              onChange={formik.handleChange}
              label="Location"
              variant="outlined"
            />
            {formik.touched.location && formik.errors.location ? (
                <p style={{ color: "red" }}>{formik.errors.location}</p>
              ) : null}
              </Grid>

            <FormControl sx={{  mt: 1 }}>
              <InputLabel>Adherence to office hours</InputLabel>
              <Select
                label=" Adherence to office hours"
                name="adherence_to_office_hour"
                sx={{ width: "350px" }}
                value={formik.values.adherence_to_office_hour}
                onChange={formik.handleChange}
                MenuProps={MenuProps}
              >
                {options.adherence_to_office_hour.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.adherence_to_office_hour && formik.errors.adherence_to_office_hour ? (
                <p style={{ color: "red" }}>{formik.errors.adherence_to_office_hour}</p>
              ) : null}
            </FormControl>

            <FormControl sx={{  mt: 1 }}>
              <InputLabel>
                Overall Health
              </InputLabel>
              <Select
                label="Overall Health "
                name="overall_health"
                sx={{ width: "350px" }}
                value={formik.values.overall_health}
                onChange={formik.handleChange}
                MenuProps={MenuProps}
              >
                {options.overall_health.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.overall_health && formik.errors.overall_health ? (
                <p style={{ color: "red" }}>{formik.errors.overall_health}</p>
              ) : null}
            </FormControl>
          </Grid>
        </Paper>
      </Grid>
      {/* </Box> */}

      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >

        <TableContainer
          sx={{
            width: "90%",
            // marginRight: "50px",
            // marginLeft: "80px",
            padding: "20px",
            overflow: "inherit",
          }}
        >
          <Table
            sx={{
              marginRight: "300px",
              padding: "50px",
              justifyContent: "center",
            }}
          >
            <TableHead>
              <TableRow
                style={{
                  height: "50px",
                  backgroundColor: "#57C4BE",
                  fontWeight: "bold",
                }}
              >
                <TableCell align="center" sx={{ fontWeight:"600", fontSize:"0.8rem" }}>
                  KRA Parameter
                </TableCell>
                <TableCell align="center"
                  sx={{
                    fontWeight: "600",
                    fontSize: "0.8rem",
                  }}
                >
                  KRA Description
                </TableCell>
                <TableCell align="center" sx={{ fontWeight:"600", fontSize:"0.8rem", position:'relative' }}>
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell align="center">Customer Orientation</TableCell>
                <TableCell align="center">
                  Adaptability to work in new project,processes and domains
                </TableCell>
                <TableCell align="center">
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formik.values.customer_orientation_1}
                      name='customer_orientation_1'
                      onChange={formik.handleChange}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                </TableCell>
              </TableRow>
            </TableBody>

            <TableBody>
              <TableRow>
                <TableCell align="center">Customer Orientation</TableCell>
                <TableCell align="center">
                  Appreciations from the client
                </TableCell>
                <TableCell align="center">
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formik.values.customer_orientation_2}
                      name='customer_orientation_2'
                      onChange={formik.handleChange}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                </TableCell>
              </TableRow>
            </TableBody>
            <TableBody>
              <TableRow>
                <TableCell align="center">Customer Orientation</TableCell>
                <TableCell align="center">
                  Handling of client communiation
                </TableCell>
                <TableCell align="center">
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formik.values.customer_orientation_3}
                      name='customer_orientation_3'
                      onChange={formik.handleChange}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                </TableCell>
              </TableRow>
            </TableBody>
            <TableBody>
              <TableRow>
                <TableCell align="center">Operational Excellence </TableCell>
                <TableCell align="center">
                  Maintaining the defined FTR,EV & SV during the excution of the projects
                </TableCell>
                <TableCell align="center">
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formik.values.operational_excellence_1}
                      name='operational_excellence_1'
                      onChange={formik.handleChange}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                </TableCell>
              </TableRow>
            </TableBody>

            <TableBody>
              <TableRow>
                <TableCell align="center">Operational Excellence </TableCell>
                <TableCell align="center">
                  Maintaining 95% productivity
                </TableCell>
                <TableCell align="center">
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formik.values.operational_excellence_2}
                      name='operational_excellence_2'
                      onChange={formik.handleChange}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                </TableCell>
              </TableRow>
            </TableBody>
            <TableBody>
              <TableRow>
                <TableCell align="center">Self Development</TableCell>
                <TableCell align="center">
                  Ability to work independently and suggest process improvements
                </TableCell>
                <TableCell align="center">
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formik.values.self_development_1}
                      name='self_development_1'
                      onChange={formik.handleChange}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                </TableCell>
              </TableRow>
            </TableBody>
            <TableBody>
              <TableRow>
                <TableCell align="center">Self Development</TableCell>
                <TableCell align="center">
                  Learning one additional CANDIDATE tool for gain exposure in a domain
                </TableCell>
                <TableCell align="center">
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formik.values.self_development_2}
                      name='self_development_2'
                      onChange={formik.handleChange}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                </TableCell>
              </TableRow>
            </TableBody>
            <TableBody>
              <TableRow>
                <TableCell align="center">People Management</TableCell>
                <TableCell align="center">
                  Maintaining cardial working relation among the team
                </TableCell>
                <TableCell align="center">
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formik.values.people_management_1}
                      name='people_management_1'
                      onChange={formik.handleChange}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                </TableCell>
              </TableRow>
            </TableBody>
            <TableBody>
              <TableRow>
                <TableCell align="center">People Management</TableCell>
                <TableCell align="center">
                  Guiding,Supervising & Helping others at work
                </TableCell>
                <TableCell align="center">
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formik.values.people_management_2}
                      name='people_management_2'
                      onChange={formik.handleChange}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>


        <Grid
        container
        direction="column"
        justifyContent="center"
        alignItems="center"
      > 
        <TextField  multiline style={{ width: 800,}} 
                value={formik.values.extra_activity}
                name='extra_activity'
                label="Extra Activity"
                onChange={formik.handleChange}/>
                 {formik.touched.extra_activity && formik.errors.extra_activity ? (
                <p style={{ color: "red" }}>{formik.errors.extra_activity}</p>
              ) : null}
                </Grid>

          <Grid sx={{paddingBottom:6}}
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Grid>
                <FormControl sx={{ width: "260px", mt: 1 }}>
              <InputLabel>Recommended For</InputLabel>
              <Select
                label="Recommended For"
                name="reason_for_recomendation"
                sx={{ width: "260px" }}
                value={formik.values.reason_for_recomendation}
                onChange={formik.handleChange}
              >
                {options.reason_for_recomendation.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            {formik.touched.reason_for_recomendation && formik.errors.reason_for_recomendation ? (
                <p style={{ color: "red" }}>{formik.errors.reason_for_recomendation}</p>
              ) : null}
            </Grid>

            <Grid sx={{ mt: 1,ml:2 }}>
              <TextField  multiline style={{ width: 260 }} 
                value={formik.values.recomended_for}
                name='recomended_for'
                label="Reason for Recommendation"
                onChange={formik.handleChange}></TextField>
                  {formik.touched.recomended_for && formik.errors.recomended_for ? (
                <p style={{ color: "red" }}>{formik.errors.recomended_for}</p>
              ) : null}
            </Grid> 

            <Grid  
            container
            direction="row"
            justifyContent="center"
            alignItems="center">
              <Button
                sx={{ mt: 3,ml:2}}
                variant="contained"
                size="small"
                onClick={onSubmitHandle}
              >
                Submit
              </Button>
            </Grid>
          </Grid>
    </div >
  );
}
export default React.memo(EmployeeConfirmation)