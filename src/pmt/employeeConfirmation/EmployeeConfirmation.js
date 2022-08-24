import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import TableCell from "@mui/material/TableCell";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import { OutlinedInput } from "@mui/material";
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

const projectService = new ProjectService();

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textalign: "center",
  color: theme.palette.text.secondary,
}));

export default function EmployeeConfirmation() {
  const [age, setAge] = React.useState("");
  const [employeeName, setEmployeeName] = React.useState("");
  const [adherence, setAdherence] = React.useState("");
  const [employeeConfirmationData, setEmployeeConfirmationData] = React.useState([]);
  const [startDate, setStartDate] = React.useState(null);

  const [options, setOptions] = React.useState({
    level_2_approved_by: { choices: [] },
    adherence_to_office_hour: { choices: [] },
  });

  console.log(employeeConfirmationData);

  React.useEffect(() => {
    projectService
      .getEmployeeConfirmationData()
      .then((res) => setEmployeeConfirmationData(res.data))
      .catch((err) => console.error(err));
  }, []);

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

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  const label = { inputProps: { "aria-label": "Checkbox demo" } };

  let region = "india";

  const renderFooter = (name) => {
    return (
      <div>
        {region === "India" ? (
          <PDFDownloadLink document={<IndiaTemplate />} fileName={`123.pdf`}>
            {({ blob, url, loading, error }) =>
              loading ? "Loading..." : <Button label="Download"></Button>
            }
          </PDFDownloadLink>
        ) : (
          <PDFDownloadLink fileName={`123.pdf`}>
            {({ blob, url, loading, error }) =>
              loading ? "Loading..." : <Button label="Download"></Button>
            }
          </PDFDownloadLink>
        )}
      </div>
    );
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

  return (
    <div>
      <Typography
        sx={{ padding: "10px", textalign: "center" }}
        variant="h5"
        id="tableTitle"
        padding="10px"
      >
        Employee Confirmation
      </Typography>
      <Divider />

      <Box
        sx={{
          padding: "40px",
          alignContent: "center",
          marginTop: "10px",
          backgroundColor: "#f5f5f5",
          borderRadius: "15px",
        }}
      >
        <Grid container spacing={1}>
          <Grid item xs={1.7}>
            <FormControl fullWidth size="small">
              <InputLabel
                sx={{ textAlign: "center", alignContent: "center" }}
                id="demo-simple-select-label"
              >
                {" "}
                Employee
              </InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label="Select Employee"
                sx={{ width: "150px" }}
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
                input={<OutlinedInput label="Location" />}
                MenuProps={MenuProps}
              >
                {options.level_2_approved_by.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={1.7}>
            {/* <InputLabel sx={{ color: "#000000" }}  id="demo-simple-select-label"> DOJ</InputLabel> */}
            <FormControl sx={{ width: "150px" }}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="DOJ"
                  value={startDate}
                  // onChange={(e) => setStartDate(e.target.value)}
                  onChange={handleChange1}
                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                />
              </LocalizationProvider>
            </FormControl>
          </Grid>

          <Grid item xs={1.7}>
            <TextField
              size="small"
              sx={{ width: "150px" }}
              id="outlined-basic"
              label="Grade"
              variant="outlined"
            />
          </Grid>

          <Grid item xs={1.7}>
            {/* <InputLabel sx={{ color: "#000000" }}       id="demo-simple-select-label"> Period On Probation</InputLabel> */}
            <TextField
              size="small"
              sx={{ width: "150px" }}
              id="outlined-basic"
              label="Activity"
              variant="outlined"
            />
          </Grid>
          <Grid item xs={1.7}>
            {/* <InputLabel sx={{ color: "#000000" }} id="demo-simple-select-label"> Location</InputLabel> */}
            <TextField
              size="small"
              sx={{ width: "150px" }}
              id="outlined-basic"
              label="Location"
              variant="outlined"
            />
          </Grid>

          <Grid item xs={1.7}>
            <FormControl fullWidth size="small">
              <InputLabel
                sx={{ textAlign: "center", alignContent: "center" }}
                id="demo-simple-select-label"
              >
                {" "}
                Adherence 
              </InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label=" Adherence"
                sx={{ width: "150px" }}
                value={adherence}
                onChange={(e) => setAdherence(e.target.value)}
                input={<OutlinedInput label="Location" />}
                MenuProps={MenuProps}
              >
                {options.adherence_to_office_hour.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={1.7}>
            <TextField
              size="small"
              sx={{ width: "150px" }}
              id="outlined-basic"
              label="Over All Health"
              variant="outlined"
            />
          </Grid>
        </Grid>

        <Grid container spacing={1} sx={{ marginTop: "15px" }}></Grid>
      </Box>

      <TableContainer
        sx={{
          width: "100%",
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
              <TableCell sx={{ fontWeight: "600", fontSize: "0.8rem" }}>
                KRA Parameter
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: "600",
                  fontSize: "0.8rem",
                  textalign: "center",
                }}
              >
                {" "}
                KRA Description
              </TableCell>
              <TableCell sx={{ fontWeight: "600", fontSize: "0.8rem" }}>
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell textalign="center"> Self Development </TableCell>
              <TableCell>
                {" "}
                Thin line that groups content in lists and layouts Thin line
                that groups content in lists and layouts Thin line that groups
                content in lists and layouts..
              </TableCell>
              <TableCell>
                {" "}
                <Select
                  sx={{ height: "50px", width: "150px" }}
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={age}
                  label="Age"
                  onChange={handleChange}
                >
                  <MenuItem value={10}>Star</MenuItem>
                  <MenuItem value={20}>Meritorious</MenuItem>
                  <MenuItem value={30}>Achiever </MenuItem>
                  <MenuItem value={30}>Reasonable </MenuItem>
                  <MenuItem value={30}>Trailing </MenuItem>
                </Select>{" "}
              </TableCell>
            </TableRow>
          </TableBody>

          <TableBody>
            <TableRow>
              <TableCell textalign="center"> Self Development </TableCell>
              <TableCell>
                {" "}
                Thin line that groups content in lists and layouts Thin line
                that groups content in lists and layouts Thin line that groups
                content in lists and layouts..
              </TableCell>
              <TableCell>
                {" "}
                <Select
                  sx={{ height: "50px", width: "150px" }}
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={age}
                  label="Age"
                  onChange={handleChange}
                >
                  <MenuItem value={10}>Star</MenuItem>
                  <MenuItem value={20}>Meritorious</MenuItem>
                  <MenuItem value={30}>Achiever </MenuItem>
                  <MenuItem value={30}>Reasonable </MenuItem>
                  <MenuItem value={30}>Trailing </MenuItem>
                </Select>{" "}
              </TableCell>
            </TableRow>
          </TableBody>
          <TableBody>
            <TableRow>
              <TableCell textalign="center"> Self Development </TableCell>
              <TableCell>
                {" "}
                Thin line that groups content in lists and layouts Thin line
                that groups content in lists and layouts Thin line that groups
                content in lists and layouts..
              </TableCell>
              <TableCell>
                {" "}
                <Select
                  sx={{ height: "50px", width: "150px" }}
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={age}
                  label="Age"
                  onChange={handleChange}
                >
                  <MenuItem value={10}>Star</MenuItem>
                  <MenuItem value={20}>Meritorious</MenuItem>
                  <MenuItem value={30}>Achiever </MenuItem>
                  <MenuItem value={30}>Reasonable </MenuItem>
                  <MenuItem value={30}>Trailing </MenuItem>
                </Select>{" "}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <Box
        sx={{
          padding: "20px",
          margin: "20px",
          paddingLeft: "50px",
          backgroundColor: "#f5f5f5",
          borderRadius: "15px",
        }}
      >
        <Grid container spacing={1}>
          <Grid item xs={2.5}>
            <FormControl fullWidth>
              <InputLabel
                sx={{ marginBottom: "15px" }}
                id="demo-simple-select-label"
              >
                Recomended For
              </InputLabel>
              <Select
                labelId="demo-simple-select-label"
                sx={{ width: "250px", height: "55px" }}
                id="demo-simple-select"
                value={age}
                label="Recomended For"
                onChange={handleChange}
              >
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={2.5}>
            {/* <InputLabel sx={{ color: "#000000" }} id="demo-simple-select-label"> Reason For Recomendation</InputLabel> */}
            <TextField
              id="outlined-multiline-static"
              multiline
              rows={2}
              sx={{ width: "250px" }}
              // id="outlined-basic"
              label="Reason For Recomendation"
              variant="outlined"
            />
          </Grid>

          <Grid item xs={2}>
            <Button
              sx={{ marginTop: "25px" }}
              variant="contained"
              size="small"
              onClick={renderFooter}
            >
              Submit
            </Button>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
}
