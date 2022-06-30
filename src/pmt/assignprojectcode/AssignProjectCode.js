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
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import { DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';


const projectService = new ProjectService();

function AssignProjectCode() {

  const [employeeName, setEmployeeName] = React.useState('');
  const [projectName, setProjectName] = React.useState('');
  const [projectCode, setProjectCode] = React.useState('');
  const [partNumber, setPartNumber] = React.useState('');
  const [estimatedHre, setEstimatedHrs] = React.useState('');
  const [endDate, setEndDate] = React.useState(null);
  const [open1, setOpen1] = React.useState(false);
  const [startDate, setStartDate] = React.useState(null);
  const [comments, setComments] = React.useState('');

  const [addPartNo, setAddPartNo] = React.useState('');
  const [partProjectName, setPartProjectName] = React.useState('');
  const [partProjectCode, setPartProjectCode] = React.useState('');

  const [options, setOptions] = React.useState({
    project_name: { choices: [] },
    project_code: { choices: [] },
    team_member: { choices: [] },
    part_no: { choices: [] },
  });

  function convertDate(endDate) {
    let date = new Date(endDate),
      month = ("0" + (date.getMonth() + 1)).slice(-2),
      day = ("0" + date.getDate()).slice(-2);
    return [date.getFullYear(), month, day].join("-");

  }

  const getOptions = () => {
    projectService
      .getAssignCodeOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => ("There was an error fetching data"));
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
        setAddPartNo("")
        setPartProjectName("")
        setPartProjectCode("")
        handleClose1()
      })
      .catch((err) => {
        console.error(err);
      });
  }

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

  const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
      padding: theme.spacing(2),
    },
    '& .MuiDialogActions-root': {
      padding: theme.spacing(1),
    },
  }));


  const onSubmitHandle = () => {
    convertDate()
    const data = {
      project_name: projectName,
      project_code: projectCode,
      dept: projectCode,
      part_no: partNumber,
      estimated_hours: estimatedHre,
      end_date: endDate ? convertDate(endDate) : "",
      start_date: startDate ? convertDate(startDate) : "",
      comments: comments,
    };
    console.log(data)
    projectService
      .postAssignProjectCode(data)
      .then((_) => {
        setProjectName("")
        setEmployeeName("")
        setProjectCode("")
        setPartNumber("")
        setEstimatedHrs("")
        setEndDate("")
        setStartDate("")
        setComments("")
        // convertDate1()
        convertDate()
      })
      .catch((err) => {
        console.error(err);
      });
  }

  return (
    <div>
      <Typography style={{ padding: 10 }} gutterBottom variant="h5" align="center">
        Assign Project Code
      </Typography>
      <Grid>
        <Card style={{ maxWidth: 600, padding: "20px 5px", margin: "0 auto" }}>
          <CardContent>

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
                    {options.project_name.choices.map((name) => (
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
                  Project Code
                </Typography>
                <FormControl sx={{ minWidth: 220 }}>
                  <InputLabel id="demo-simple-select-helper-label">Project Code</InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    label="Project Code"
                    sx={{ width: "220px" }}
                    value={projectCode}
                    onChange={(e) =>
                      setProjectCode(e.target.value)
                      // console.log(e)
                    }

                    input={<OutlinedInput label="Location" />}
                    MenuProps={MenuProps}
                  >
                    {options.project_code.choices.map((name) => (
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
                  Part Number
                </Typography>
                <FormControl sx={{ m: 1, minWidth: 220 }}>
                  <InputLabel id="demo-simple-select-helper-label"> Part Number</InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    label="Part Number"
                    sx={{ width: "220px" }}
                    value={partNumber}
                    onChange={(e) => setPartNumber(e.target.value)}
                    input={<OutlinedInput label="Location" />}
                    MenuProps={MenuProps}
                  >
                    {options.part_no.choices.map((name) => (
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
                  Estimated Hours
                </Typography>
                <FormControl sx={{ minWidth: 220 }}>
                  <TextField
                    sx={{ minWidth: 150 }}
                    placeholder="Estimated Hours"
                    onChange={(e) => setEstimatedHrs(e.target.value)}
                    value={estimatedHre}
                    label="Estimated Hours"
                    variant="outlined"
                    fullWidth required />
                </FormControl>

              </Grid>
              <Grid xs={12} sm={6} item>
                <Typography gutterBottom variant="h7" align="left">
                  Start Date
                </Typography>
                <FormControl sx={{ minWidth: 200 }}>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      label="Start Date&Time"
                      value={startDate}
                      // onChange={(e) => setStartDate(e.target.value)}
                      onChange={handleChange1}
                      renderInput={(params) => <TextField {...params} />}
                    />
                  </LocalizationProvider>
                </FormControl>
              </Grid>
              <Grid xs={12} sm={6} item>
                <Typography gutterBottom variant="h7" align="left">
                  End Date
                </Typography>
                <FormControl sx={{ minWidth: 200 }}>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      label="Basic example"
                      value={endDate}
                      onChange={(newValue) => {
                        setEndDate(newValue);
                      }}
                      format="YYYY-MM-DD"
                      renderInput={(params) => <TextField {...params} />}
                    />
                  </LocalizationProvider>
                </FormControl>
              </Grid>
              <Grid xs={12} sm={6} item>
                <Typography gutterBottom variant="h7" align="left">
                  Team Members
                </Typography>
                <FormControl sx={{ m: 1, minWidth: 220 }}>
                  <InputLabel id="demo-simple-select-helper-label">Team Members</InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    label="Select"
                    sx={{ width: "220px" }}
                    value={employeeName}
                    onChange={(e) => setEmployeeName(e.target.value)}
                    input={<OutlinedInput label="Location" />}
                    MenuProps={MenuProps}
                  >
                    {options.team_member.choices.map((name) => (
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
                  Comments
                </Typography>
                <FormControl sx={{ minWidth: 220 }}>
                  <TextField
                    sx={{ minWidth: 150 }}
                    placeholder="Comments"
                    onChange={(e) => setComments(e.target.value)}
                    value={comments}
                    label="Comments"
                    variant="outlined"
                    fullWidth required />
                </FormControl>
              </Grid>
              <Button
                align="left"
                variant="outlined"
                color="primary"
                onClick={onSubmitHandle}>
                Add
              </Button>

            </Grid>

          </CardContent>
        </Card>
      </Grid>
      <BootstrapDialog
        onClose={handleClose1}
        aria-labelledby="customized-dialog-title"
        open={open1}
      >
        <DialogActions >
          <Typography sx={{ marginRight: "60%", fontWeight: "bold" }}>
            Add Part Number
          </Typography>
        </DialogActions>
        <DialogContent dividers>
          {/* <Grid container spacing={1}>
      <Grid xs={12} sm={6} item> */}
          <FormControl sx={{ minWidth: 240 }}>
            <Typography style={{ paddingTop: 1 }}
              gutterBottom variant="h7" align="left">
              Add Part Number
            </Typography>
            <TextField
              placeholder=" Add Part Number"
              label=" Add Part Number"
              value={addPartNo}
              onChange={(e) => setAddPartNo(e.target.value)}
              variant="outlined"
              fullWidth required />
          </FormControl>
          <FormControl sx={{ minWidth: 240, marginLeft: "20px" }}>
            <Typography style={{ paddingTop: 1 }}
              gutterBottom variant="h7" align="left">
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
                <MenuItem
                  key={name.value}
                  value={name.value}
                >
                  {name.display_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl sx={{ m: 1, minWidth: 240 }}>
            <Typography style={{ paddingTop: 1 }}
              gutterBottom variant="h7" align="left">
              Project Code
            </Typography>
            <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    label="Project Code"
                    sx={{ width: "220px" }}
                    value={partProjectCode}
                    onChange={(e) =>
                      setPartProjectCode(e.target.value)
                      // console.log(e)
                    }

                    input={<OutlinedInput label="Location" />}
                    MenuProps={MenuProps}
                  >
                    {options.project_code.choices.map((name) => (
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
          <Button autoFocus onClick={handleClose1}>
            Close
          </Button>
          <Button autoFocus onClick={onSubmitHandle1}>
            Add
          </Button>
        </DialogActions>
      </BootstrapDialog>

    </div>
  );
}

export default AssignProjectCode;