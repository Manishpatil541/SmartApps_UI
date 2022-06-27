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
  const [options, setOptions] = React.useState({
    user: { choices: [] },
  });

  const handleChange = (event) => {
    setAge(event.target.value);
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
      <Typography style={{ padding:10 }} gutterBottom variant="h5" align="center">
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
                      labelId="demo-simple-select-helper-label"
                      id="demo-simple-select-helper"
                      value={age}
                      label="Project Name"
                      onChange={handleChange}
                    >
                      <MenuItem value="">
                      </MenuItem>
                      <MenuItem value={"pro"}>Project-1</MenuItem>
                      <MenuItem value={20}>Project-2</MenuItem>
                      <MenuItem value={30}>Project-3</MenuItem>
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
                      labelId="demo-simple-select-helper-label"
                      id="demo-simple-select-helper"
                      value={age}
                      label="Project Name"
                      onChange={handleChange}
                    >
                      <MenuItem value="">
                      </MenuItem>
                      <MenuItem value={"pro"}>1100</MenuItem>
                      <MenuItem value={20}>2100</MenuItem>
                      <MenuItem value={30}>3100</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    Part Number
                  </Typography>
                  <FormControl sx={{ m: 1, minWidth: 220 }}>
                    <InputLabel id="demo-simple-select-helper-label">Part Number</InputLabel>
                    <Select
                      labelId="demo-simple-select-helper-label"
                      id="demo-simple-select-helper"
                      value={age}
                      label="Part Number"
                      onChange={handleChange}
                    >
                      <MenuItem value="">
                      </MenuItem>
                      <MenuItem value={"pro"}>1</MenuItem>
                      <MenuItem value={20}>2</MenuItem>
                      <MenuItem value={30}>3</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid xs={12} sm={6}  item>
                  <Typography  gutterBottom variant="h7" align="left">
                  Estimated Hours
                  </Typography>     
                  <TextField
                  sx={{ m: 1, minWidth: 150 }}
                    placeholder="Estimated Hours"
                    label="Estimated Hours"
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
                  <Button
                    // type="submit"
                    align="left"
                    variant="outlined"
                    color="primary">Add</Button>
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