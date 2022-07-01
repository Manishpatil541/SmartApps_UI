import React from 'react';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button'
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import ProjectService from '../service';
import { useParams } from 'react-router-dom';
import { InputLabel, MenuItem, OutlinedInput, Select } from '@mui/material';
import { FormControl } from 'react-bootstrap';


const projectService = new ProjectService();

function EditProject() {
  const { projectId } = useParams();

  const [projectDetails, setProjectDetails] = React.useState({})
  //  console.log(projectDetails)

  // const updateProjectDetails = (e) => {
  //   const data = {
  //       ...customerInvoiceDetails,
  //       designer: designerFormValues,
  //   }
  const [options, setOptions] = React.useState({
    project_status: { choices: [] },
    type_pf_project: { choices: [] },
    location: { choices: [] },
    tools: { choices: [] },
  });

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

  const handleOnChange = (e) => {
    setProjectDetails({...projectDetails,[e.target.name]: e.target.value})
  }

  const handleSubmit = () => {
    const data = {
      projectDetails
    };
    projectService
      .postprojectDetails(data)
      .then((_) => {
        setProjectDetails("")
      })
      .catch((err) => {
        console.error(err);
      });
  }

  React.useEffect(() => {
    projectService
      .getProjectDetailsEdit(projectId)
      .then((res) => {
        setProjectDetails(res)
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <Typography style={{ padding: 10 }} gutterBottom variant="h5" align="center">
        Edit Project Details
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
                  <TextField
                    // label="Project Name"
                    name="project_name"
                    value={projectDetails.project_name}
                    onChange={handleOnChange}
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    Project ID
                  </Typography>

                  <TextField
                    // label="Project ID"
                    // name="project_id"
                    value={projectDetails.project_id}
                    onChange={handleOnChange}
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid xs={12} item>
                  <Typography gutterBottom variant="h7" align="left">
                    Project Scop
                  </Typography>
                  <TextField
                    name="scope_of_project"
                    value={projectDetails.scope_of_project}
                    onChange={handleOnChange}
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid item xs={12}>
                  <Typography gutterBottom variant="h7" align="left">
                    Project Type
                  </Typography>
                  <TextField
                    name="project_type"
                    value={projectDetails.project_type}
                    onChange={handleOnChange}
                    variant="outlined"
                    fullWidth required />
                </Grid>

                <Grid item xs={12}>
                  <Typography gutterBottom variant="h7" align="left">
                    Project Description
                  </Typography>
                  <TextField
                    name="project_desc"
                    value={projectDetails.project_desc}
                    onChange={handleOnChange}
                    multiline rows={3}
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid item xs={12}>
                  <Typography gutterBottom variant="h7" align="left">
                    Hardware Requirement
                  </Typography>
                  <TextField
                    name="hardware_requirements"
                    value={projectDetails.hardware_requirements}
                    onChange={handleOnChange}
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid item xs={12}>
                  <Typography gutterBottom variant="h7" align="left">
                    Resource Type
                  </Typography>
                  <TextField
                    name="resource_type"
                    type="email"
                    value={projectDetails.resource_type}
                    onChange={handleOnChange}
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid xs={12} sm={6} item>
                <InputLabel id="demo-multiple-name-label">Location</InputLabel>
                  <Select
                    style={{ width: 150 }}
                    labelId="demo-multiple-name-label"
                    id="demo-multiple-name"
                    name='location'
                    onChange={handleOnChange}
                    value={projectDetails.location || ""}

                    input={<OutlinedInput label="Month" />}
                  // MenuProps={MenuProps}
                  >
                    {options.location.choices.map((location) => (
                      <MenuItem
                        key={location.value}
                        value={location.value}
                      >
                        {location.display_name}
                      </MenuItem>
                    ))}
                  </Select>
               
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    Tools Used
                  </Typography>
                  <TextField
                    name="tools_used"
                    value={projectDetails.tools_used}
                    onChange={handleOnChange}
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    Duration
                  </Typography>
                  <TextField
                    name="year"
                    value={projectDetails.year}
                    onChange={handleOnChange}
                    variant="outlined"
                    fullWidth required />
                </Grid>
               
                <Grid xs={12} sm={6} style={{ paddingTop: 8}} item>
                <Typography gutterBottom variant="h7" align="left">
                    Month
                  </Typography>
                  <TextField
                    name="month"
                    value={projectDetails.month}
                    onChange={handleOnChange}
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid item xs={12}>
                  <Typography gutterBottom variant="h7" align="left">
                    Estimated Hours
                  </Typography>
                  <TextField
                    name="estimated_hours"
                    value={projectDetails.estimated_hours}
                    onChange={handleOnChange}
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    Start Date
                  </Typography>
                  <TextField
                   name="start_date"
                    value={projectDetails.start_date}
                    onChange={handleOnChange}
                    variant="outlined"
                    fullWidth required />
                </Grid>
                <Grid xs={12} sm={6} item>
                  <Typography gutterBottom variant="h7" align="left">
                    End Date
                  </Typography>
                  <TextField
                   name="end_date"
                    value={projectDetails.end_date}
                    onChange={handleOnChange}
                    variant="outlined"
                    fullWidth required />
                </Grid>
               
                <Grid item xs={12}>
                  {/* <Button
                    align="left"
                    variant="outlined"
                    color="primary">Edit</Button> */}
                  <Button
                    align="right"
                    sx={{ marginLeft: "20px" }}
                    variant="outlined"
                    onClick={handleSubmit}
                    color="primary">Save</Button>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </Grid>
    </div>
  );
}
export default EditProject;
