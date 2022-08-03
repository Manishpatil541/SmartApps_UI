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

function CreateProjectCode() {

  const [projectName, setProjectName] = React.useState('');
  const [projectCode, setProjectCode] = React.useState('');
  const [text, setText] = React.useState('');
  const [options, setOptions] = React.useState({
    project_name: { choices: [] },
  });

  const getOptions = () => {
    projectService
      .getProjectCodeOptions()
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
      project_code: projectCode,
      comments: text
    };
    projectService
      .postCreateProjectCode(data)
      .then((_) => {
        setProjectName("")
        setProjectCode("");
        setText("");
      })
      .catch((err) => {
        console.error(err);
      });
  }

  return (
    <div>
      <Typography style={{ padding: 10 }} gutterbottom =" true" variant="h5" align="center">
        Create Project Code
      </Typography>
      <Grid>
        
        <Card style={{ maxWidth: 600, padding: "20px 5px", backgroundColor:"#f5f5f5", margin: "0 auto" }}>
          <CardContent>
            <form>
              <Grid container spacing={1}>
                <Grid xs={12} sm={6} item>
                  <Typography gutterbottom =" true" variant="h7" align="left">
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
                  <Typography gutterbottom =" true" variant="h7" align="left">
                    Project Code
                  </Typography>

                  <TextField
                    placeholder="Project Code"
                    label=" Project Code"
                    value={projectCode}
                    onChange={(e) => setProjectCode(e.target.value)}
                    variant="outlined"
                    fullWidth required />
                </Grid>

                <Grid xs={12} sm={6} item>
                  <Typography gutterbottom =" true" variant="h7" align="left">
                    Add Comments
                  </Typography>
                  <TextField
                    sx={{ m: 1, minWidth: 150 }}
                    placeholder="Text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    label="Text "
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    align="left"
                    variant="outlined"
                    color="primary"
                     onClick={onSubmitHandle}>
                      Add
                      </Button>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>

      </Grid>
    </div>
  );
}

export default CreateProjectCode;
