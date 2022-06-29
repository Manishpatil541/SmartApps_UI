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

const projectService = new ProjectService();

function AssignProjectCode() {

  const [age, setAge] = React.useState('');
  const [employeeName, setEmployeeName] = React.useState('');
  const [projectName, setProjectName] = React.useState('');
  const [projectCode, setProjectCode] = React.useState('');
  const [partNumber, setPartNumber] = React.useState('');
  const [estimatedHre, setEstimatedHrs] = React.useState('');
  const [options, setOptions] = React.useState({
    project_name: { choices: [] },
    project_code: { choices: [] },
    team_member: { choices: [] },
  });

  const handleChange = (event) => {
    setAge(event.target.value);
  };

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
  const onSubmitHandle = () => {
    const data = {
      project_name: projectName,
      project_code: employeeName,
      dept: projectCode,
      dept: partNumber,
      estimated_hours: estimatedHre,
    };
    projectService
      .postDept(data)
      .then((_) => {
        setProjectName("")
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
            <form>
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
                  <FormControl sx={{ m: 1, minWidth: 220 }}>
                    <InputLabel id="demo-simple-select-helper-label">Project Code</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      label="Project Code"
                      sx={{ width: "220px" }}
                      value={projectCode}
                      onChange={(e) => setProjectCode(e.target.value)}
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
                    <TextField
                    placeholder="Part Number"
                    label="Part Number"
                    value={partNumber}
                    onChange={(e) => setPartNumber(e.target.value)}
                    variant="outlined"
                    fullWidth required />
                  </FormControl>
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    Estimated Hours
                  </Typography>
                  <TextField
                    sx={{ m: 1, minWidth: 150 }}
                    placeholder="Estimated Hours"
                    onChange={(e) => setEstimatedHrs(e.target.value)}
                    value={estimatedHre}
                    label="Estimated Hours"
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    Start Date
                  </Typography>
                  <TextField
                    sx={{ m: 1, minWidth: 150 }}
                    placeholder="Start Date"
                    onChange={(e) => setEstimatedHrs(e.target.value)}
                    value={estimatedHre}
                    label="Start Date"
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    End Date
                  </Typography>
                  <TextField
                    sx={{ m: 1, minWidth: 150 }}
                    placeholder="End Date"
                    onChange={(e) => setEstimatedHrs(e.target.value)}
                    value={estimatedHre}
                    label="End Date"
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid item xs={12}>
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
                  
                  <Button
                    // type="submit"
                    align="left"
                    variant="outlined"
                    color="primary"
                    onChange={onSubmitHandle}
                    >Add</Button>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </Grid>
    </div>
  );
}

export default AssignProjectCode;