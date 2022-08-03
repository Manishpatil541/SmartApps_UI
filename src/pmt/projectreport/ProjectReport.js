import React from 'react';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography';
import { OutlinedInput } from "@mui/material";
import { FormControl} from '@mui/material';

import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import InputLabel from '@mui/material/InputLabel';
import { DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';
import ProjectService from '../service';
import DataTableCrudDemo from './ExcelReport';
import Box from '@mui/material/Box';
import { Dropdown } from "primereact/dropdown";
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import dayjs from "dayjs"
// import { Divider } from 'primereact/divider';
import Table3 from './table3';
import "./ProjectReport.css"


const projectService = new ProjectService();

function ProjectReport() {

  const [age, setAddData] = React.useState('');
  const [projectName, setProjectName] = React.useState('');
  const [employeeName, setEmployeeName] = React.useState('');
  const [startDate, setStartDate] = React.useState(null);
  const [toDate, setToDate] = React.useState(null);
  const [projectDetails, setProjectDetails] = React.useState([])
  const [projectDetail, setProjectDetail] = React.useState([])

  console.log(projectDetail)
  // console.log(toDate)


  React.useEffect(() => {
    projectService
      .getProjectDetails("/api/project_create/project-create/")
      .then((res) =>
        setProjectDetails(res))
      .catch((err) => console.error(err));
  }, []);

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


  function convertDate(endDate) {
    let date = new Date(endDate),
      month = ("0" + (date.getMonth() + 1)).slice(-2),
      day = ("0" + date.getDate()).slice(-2);
    return [date.getFullYear(), month, day].join("-");

  }


  const handleFilterDate = () => {
    let _filteredData = projectDetails
    let startdate = convertDate(startDate)
    let enddate = convertDate(projectDetails.endDate)
    console.log(startdate)
    if (startdate) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.po_confirm_date).isAfter(dayjs(startdate)))
    }
    if (enddate) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.po_confirm_date).isBefore(dayjs(enddate))
      )
    }
    setProjectDetail(_filteredData);
  };

  React.useEffect(() => {
    handleFilterDate()
  }, [])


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

  React.useEffect(() => {
    getroleOptions()
  }, []);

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


  //   React.useEffect(() => {
  //     projectService
  //         .getProjectDetails("/api/project_create/project-create/")
  //         .then((res) =>
  //             setProjectDetails(res))
  //         .catch((err) => console.error(err));
  // }, []);

  //   React.useEffect(() => {
  //     getroleOptions();
  //   }, []);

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
    textalign: 'center',
    color: theme.palette.text.secondary,
  }));

  return (
    <div>
      <Typography style={{ padding: 10 }} gutterbottom=" true" variant="h5" align="center">
        Project Report
      </Typography>
      <Box sx={{
        flexGrow: 1, padding: "20px",
        marginBottom: "30px",
        backgroundColor: "#f5f5f5"
      }}>
        <Grid container spacing={6}>
          <Grid item xs={2}>
          <FormControl fullWidth size="small">
              <InputLabel sx={{ textAlign: "center", alignContent: "center" }}
                id="demo-simple-select-label">Project Name</InputLabel>
              <Select
                labelId="demo-select-small"
                id="demo-select-small"
                label="Project Name"
                sx={{ width: "200px", height: "35px" }}
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
                input={<OutlinedInput label="Project Name" />}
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

          <Grid item xs={2}>
          <FormControl fullWidth size="small">
              <InputLabel sx={{ textAlign: "center", alignContent: "center" }}
                id="demo-simple-select-label"> Employee Name</InputLabel>
              <Select
                labelId="demo-select-small"
                id="demo-select-small"
                label="Employee Name"
                sx={{ width: "200px", height: "35px" }}
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
                input={<OutlinedInput label="Employee Name" />}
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

          <Grid item xs={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ textAlign: "center", alignContent: "center" }}
                id="demo-simple-select-label"> Project Code</InputLabel>
              <Select
                labelId="demo-select-small"
                id="demo-select-small"
                label="Project Code"
                sx={{ width: "200px", height: "35px" }}
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
                input={<OutlinedInput label="Project Code" />}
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
            </FormControl>
           
          </Grid>

          <Grid item xs={2}>
          <FormControl fullWidth size="small">
          
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                label="Start Date "
                sx={{ backgroundColor: "white" }}
                value={startDate}
                // onChange={(e) => setToDate(e.target.value)}
                onChange={(newValue) => {
                  setStartDate(newValue);
                }}
                renderInput={(params) => <TextField size='small' {...params} />}
              />
            </LocalizationProvider>
            </FormControl>
          </Grid>

          <Grid item xs={2}>
          <FormControl fullWidth size="small">
            
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                label=" To Date "
                sx={{ width: "450px" }}
                value={toDate}
                width="450px"
                onChange={(newValue) => {
                  setToDate(newValue);
                }}
                renderInput={(params) => <TextField size='small' {...params} />}
              />
            </LocalizationProvider>
            </FormControl>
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

      <Grid sx={{ marginLeft: "20px", marginRight: "20px", marginBottom: "40px" }}>
        <Table3 projectName={projectName} />
      </Grid>
    </div>
  );
}

export default ProjectReport;