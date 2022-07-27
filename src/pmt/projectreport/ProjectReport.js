import React from 'react';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography';
import { OutlinedInput } from "@mui/material";
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import InputLabel from '@mui/material/InputLabel';
import { DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';
import ProjectService from '../service';
import ReportTable from './table';
import DataTableCrudDemo from './ExcelReport';
import { Calendar } from "primereact/calendar";
import Box from '@mui/material/Box';
import { Dropdown } from "primereact/dropdown";
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
// import { Divider } from 'primereact/divider';
import Table2 from './table2';
import Table3 from './table3';
import "./ProjectReport.css"


const projectService = new ProjectService();

function ProjectReport() {

  const [age, setAddData] = React.useState('');
  const [projectName, setProjectName] = React.useState('');
  const [employeeName, setEmployeeName] = React.useState('');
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
    setAddData(event.target.value);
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
  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
  }));

  return (
    <div>
      <Typography style={{ padding: 10 }} gutterBottom variant="h5" align="center">
        Project Report
      </Typography>
      <Box sx={{ flexGrow: 1, padding: "20px",
       marginBottom: "30px", 
        backgroundColor: "#f5f5f5" }}>
        <Grid container spacing={6}>
          <Grid item xs={2}>
            <InputLabel gutterBottom variant="h5"
              sx={{ fontSize: "15px", fontWeight: "60px" }}>Project Name</InputLabel>
            <Select
              labelId="demo-select-small"
              id="demo-select-small"
              label="Employee Name"
              sx={{ width: "200px", height: "35px" }}
              value={employeeName}
              onChange={(e) => setEmployeeName(e.target.value)}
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
          </Grid>

          <Grid item xs={2}>
            <InputLabel gutterBottom variant="h5"
              sx={{ fontSize: "15px", fontWeight: "60px" }}>Employee Name</InputLabel>
            <Select
              labelId="demo-select-small"
              id="demo-select-small"
              label="Employee Name"
              sx={{ width: "200px", height: "35px" }}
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
          </Grid>

          <Grid item xs={2}>
            <InputLabel gutterBottom variant="h5"
              sx={{ fontSize: "15px", fontWeight: "60px" }}>Project Code</InputLabel>
            <Select
              labelId="demo-select-small"
              id="demo-select-small"
              label="Employee Name"
              sx={{ width: "200px", height: "35px" }}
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
          </Grid>

          <Grid item xs={2}>
          <InputLabel gutterBottom variant="h5"
              sx={{ fontSize: "15px", fontWeight: "60px" }}>Start Date</InputLabel>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                label=" "
                sx={{ backgroundColor: "white" }}
                value={toDate}
                // onChange={(e) => setToDate(e.target.value)}
                onChange={(newValue) => {
                  setStartDate(newValue);
                }}
                renderInput={(params) => <TextField {...params} />}
              />
            </LocalizationProvider>
          </Grid>

          <Grid item xs={2}>
          <InputLabel gutterBottom variant="h5"
              sx={{ fontSize: "15px", fontWeight: "60px" }}>To Date</InputLabel>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                label=" "
                sx={{ width: "450px" }}
                value={toDate}
                width="450px"
                // onChange={(e) => setToDate(e.target.value)}
                onChange={(newValue) => {
                  setToDate(newValue);
                }}
                renderInput={(params) => <TextField {...params} />}
              />
            </LocalizationProvider>
          </Grid>

          <Grid item xs={2}>
            <Button
              // type="submit"
              onChange={handleChange}
              align="left"
              sx={{ marginTop: "1px" }}
              variant="outlined"
              color="primary">Submit</Button>

            <DataTableCrudDemo />
          </Grid>

        </Grid>
      </Box>

     {/* <Table2/> */}
     <Grid sx={{ marginLeft:"20px", marginRight:"20px", marginBottom:"40px" }}>
     <Table3/>
     </Grid>

      {/* <ReportTable
        projectName={projectName} /> */}
    </div>
  );
}

export default ProjectReport;




// import React from "react";

// export default function ProjectReport() {
//   const [isOn, setIsOn] = React.useState(false);

//   return (
//     <>
//       <input
//         type="checkbox"
//         checked={isOn}
//         onClick={(e) => setIsOn(e.target.val)}
//       />
//       <br />
//       <button onClick={() => setIsOn((prevState) =>
//         !prevState)}>Toggle</button>
//     </>
//   );
// }