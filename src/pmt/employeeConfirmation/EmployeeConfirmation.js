import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import TableCell from "@mui/material/TableCell";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import { Chip, OutlinedInput, TextareaAutosize } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import {
  Container,
  Typography,
  TableContainer,
  TableHead,
  Button,
  FormControl,
} from "@mui/material";
import { InputLabel, MenuItem, Select, TextField } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import Divider from "@mui/material/Divider";
import "./empConfirmation.css";
import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer";
import IndiaTemplate from "./Templet";
import ProjectService from "../service";
import { ToastContext } from '../../providers/ToastProvider';

const projectService = new ProjectService();

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textalign: "center",
  color: theme.palette.text.secondary,
}));

function EmployeeConfirmation() {
  const initialValues = {
    customer_orientation_1: "",
    customer_orientation_2: "",
    customer_orientation_3: "",
    operational_excellence_1: "",
    operational_excellence_2: "",
    self_development_1: "",
    self_development_2: "",
    people_management_1: "",
    people_management_2: "",
    reason: '',
    reason_for_recomendation: ""
  }

  const [employeeName, setEmployeeName] = React.useState("");
  const [adherence, setAdherence] = React.useState("");
  const [startDate, setStartDate] = React.useState(null);
  const [confirmationduedate, setconfirmationduedate] = React.useState(null);
  const [grade, setGrade] = React.useState('');
  const [probationPeriod, setProbationPeriod] = React.useState('');
  const [location, setLocation] = React.useState('');
  const [overallhealth, setOverallHealth] = React.useState('');
  const [formValues, setFormvalues] = React.useState(initialValues);
  const [recommended, setRecommended] = React.useState('');
  const toast = React.useContext(ToastContext);


  const [options, setOptions] = React.useState({
    employee_name: { choices: [] },
    adherence_to_office_hour: { choices: [] },
    overall_health: { choices: [] },
    kra_employee_name: { choices: [] },
<<<<<<< Updated upstream
    reason_for_recomendation:{ choices: [] },
=======
    reason_for_recomendation: { choices: [] },
>>>>>>> Stashed changes
  });

  const handleFormValues = (e) => {
    setFormvalues({
      ...formValues,
      [e.target.name]: e.target.value,
    });
  }
   
  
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

  const handleChange1 = (newValue) => {
    setStartDate(newValue);
  };

  const handleChange2 = (newValue) => {
    setconfirmationduedate(newValue);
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

  function convertDate(endDate) {
    let date = new Date(endDate),
      month = ("0" + (date.getMonth() + 1)).slice(-2),
      day = ("0" + date.getDate()).slice(-2);
    return [date.getFullYear(), month, day].join("-");

  }

  const onSubmitHandle = () => {
    convertDate()
    const data = {
      employee_name: employeeName,
      employee_grade: grade,
      location: location,
      doj: startDate ? convertDate(startDate) : "",
      confirmation_due_date: confirmationduedate ? convertDate(startDate) : "",
      adherence_to_office_hour: adherence,
      period_on_probation: probationPeriod,
      overall_health: overallhealth,
<<<<<<< Updated upstream
      reason_for_recomendation:recommended,
      recomended_for: formValues.reason,
      
=======
      reason_for_recomendation: formValues.reason_for_recomendation,
      recomended_for: formValues.reason,
>>>>>>> Stashed changes
      kra_employee_name: {
        customer_orientation_1: formValues.customer_orientation_1,
        customer_orientation_2: formValues.customer_orientation_2,
        customer_orientation_3: formValues.customer_orientation_3,
        operational_excellence_1: formValues.operational_excellence_1,
        operational_excellence_2: formValues.operational_excellence_2,
        self_development_1: formValues.self_development_1,
        self_development_2: formValues.self_development_2,
        people_management_1: formValues.people_management_1,
        people_management_2: formValues.people_management_2,
      }
    };
    projectService
      .postConfirmationData(data)
      .then((_) => {
        setAdherence("")
        setEmployeeName("")
        setGrade("")
        setLocation("")
        setStartDate(null)
        setOverallHealth("")
        setProbationPeriod("")
        setconfirmationduedate(null)
        setFormvalues(initialValues)
        setRecommended('')
        toast.showSuccess("Submit Successfully!!");
      })
      .catch((err) => {
        console.error(err);
      });
  }

  return (
    <div >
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
              sx={{ fontSize: '20px', width: '340px', fontWeight: "600", backgroundColor: "#57C4BE", }}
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
                label="Employee"
                sx={{ width: "260px" }}
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
                input={<OutlinedInput label="Location" />}
                MenuProps={MenuProps}
              >
                {options.employee_name.choices.map((name) => (

                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth sx={{ width: "260px", mt: 1 }}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="DOJ"
                  value={startDate}
                  onChange={handleChange1}
                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                />
              </LocalizationProvider>
            </FormControl>

            <TextField
              size="small"
              value={grade}
              sx={{ width: "260px", mt: 1 }}
              id="outlined-basic"
              onChange={(e) => setGrade(e.target.value)}
              label="Grade"
              variant="outlined"
            />

            <TextField
              size="small"
              // disabled
              value={probationPeriod}
              sx={{ width: "260px", mt: 1 }}
              id="outlined-basic"
              onChange={(e) => setProbationPeriod(e.target.value)}
              label="Period on Probation"
              variant="outlined"
            />

            <FormControl sx={{ width: "260px", mt: 1 }}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Due date"
                  value={confirmationduedate}
                  onChange={handleChange2}
                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                />
              </LocalizationProvider>
            </FormControl>

            <TextField
              size="small"
              sx={{ width: "260px", mt: 1 }}
              id="outlined-basic"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              label="Location"
              variant="outlined"
            />
            {/* </Grid> */}


            <FormControl sx={{ width: "260px", mt: 1 }}>
              <InputLabel>Adherence</InputLabel>
              <Select
                label=" Adherence"
                sx={{ width: "260px" }}
                value={adherence}
                onChange={(e) => setAdherence(e.target.value)}
                input={<OutlinedInput label="Adherence" />}
                MenuProps={MenuProps}
              >
                {options.adherence_to_office_hour.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl sx={{ width: "260px", mt: 1 }}>
              <InputLabel>
                Overall Health
              </InputLabel>
              <Select
                label="Overall Health "
                sx={{ width: "260px" }}
                value={overallhealth}
                onChange={(e) => setOverallHealth(e.target.value)}
                input={<OutlinedInput label="Overall Health " />}
                MenuProps={MenuProps}
              >
                {options.overall_health.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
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
            width: "70%",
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
                <TableCell align="center" sx={{ fontWeight: "600", fontSize: "0.8rem" }}>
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
                <TableCell align="center" sx={{ fontWeight: "600", fontSize: "0.8rem", position: 'relative' }}>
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
                  <FormControl fullWidth>
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formValues.customer_orientation_1}
                      name='customer_orientation_1'
                      onChange={handleFormValues}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                  </FormControl>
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
                  <FormControl fullWidth >
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formValues.customer_orientation_2}
                      name='customer_orientation_2'
                      onChange={handleFormValues}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                  </FormControl>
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
                  <FormControl fullWidth >
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formValues.customer_orientation_3}
                      name='customer_orientation_3'
                      onChange={handleFormValues}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                  </FormControl>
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
                  <FormControl fullWidth >
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formValues.operational_excellence_1}
                      name='operational_excellence_1'
                      onChange={handleFormValues}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                  </FormControl>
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
                  <FormControl fullWidth >
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formValues.operational_excellence_2}
                      name='operational_excellence_2'
                      onChange={handleFormValues}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                  </FormControl>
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
                  <FormControl fullWidth >
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formValues.self_development_1}
                      name='self_development_1'
                      onChange={handleFormValues}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                  </FormControl>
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
                  <FormControl fullWidth >
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formValues.self_development_2}
                      name='self_development_2'
                      onChange={handleFormValues}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                  </FormControl>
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
                  <FormControl fullWidth >
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formValues.people_management_1}
                      name='people_management_1'
                      onChange={handleFormValues}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                  </FormControl>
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
                  <FormControl fullWidth >
                    <Select
                      sx={{ height: "50px", width: "150px" }}
                      value={formValues.people_management_2}
                      name='people_management_2'
                      onChange={handleFormValues}
                    >
                      <MenuItem value={"Trailing"}>Trailing</MenuItem>
                      <MenuItem value={"Reasonable"}>Reasonable</MenuItem>
                      <MenuItem value={"Achiever"}>Achiever</MenuItem>
                      <MenuItem value={"Meritorious"}>Meritorious</MenuItem>
                      <MenuItem value={"Star"}>Star</MenuItem>
                    </Select>
                  </FormControl>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>

      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <Paper sx={{ width: "300px", padding: 3 }}>
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Grid>
<<<<<<< Updated upstream
                <FormControl sx={{ width: "260px", mt: 1 }}>
              <InputLabel>Recommended For</InputLabel>
              <Select
                label="Recommended For"
                sx={{ width: "260px" }}
                value={recommended}
                onChange={(e) => setRecommended(e.target.value)}
                MenuProps={MenuProps}
              >
                {options.reason_for_recomendation.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            </Grid>

            <Grid sx={{ mt: 2 }}>
              <TextField  multiline style={{ width: 260 }} 
=======
              <FormControl fullWidth >
                <Select
                  sx={{ height: "50px", width: "150px" }}
                  value={formValues.reason_for_recomendation}
                  name='reason_for_recomendation'
                  onChange={handleFormValues}
                >
                  <MenuItem value={"Confifrmation"}>Confifrmation</MenuItem>
                  <MenuItem value={"Extension of Probation"}>Extension of Probation</MenuItem>
                  <MenuItem value={"Termination"}>Termination</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid sx={{ mt: 2 }}>
              {/* <InputLabel>Reason for Recommendation</InputLabel> */}
              <TextField label='Reason for Recommendation' multiline style={{ width: 220 }}
>>>>>>> Stashed changes
                value={formValues.reason}
                name='reason'
                label="Reason for Recommendation"
                onChange={handleFormValues}></TextField>
            </Grid>

            <Grid
              container
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              <Button
                sx={{ mt: 1 }}
                variant="contained"
                size="small"
                onClick={onSubmitHandle}
              >
                Submit
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Grid>
    </div >
  );
}
export default React.memo(EmployeeConfirmation)