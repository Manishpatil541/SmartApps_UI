import React, {useContext, useState} from 'react';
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
import { ToastContext } from "../../providers/ToastProvider";
import {
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import { Table } from "react-bootstrap";
import { TableContainer } from "@mui/material";
import Paper from "@mui/material/Paper";


const projectService = new ProjectService();

function CreateProjectCode() {

  const [projectName, setProjectName] = React.useState('');
  const [projectCode, setProjectCode] = React.useState('');
  const [projectData, setProjectData] = useState('');
  console.log(projectData)
  const [text, setText] = React.useState('');
  const toast = useContext(ToastContext);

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

  const getData = () => {
    projectService
      .getProjectCode()
      .then((res) => setProjectData(res.data))
      .catch((err) => console.error(err));
  };

  React.useEffect(() => {
    getData();
  }, []);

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
        toast.showSuccess("Data Added  Succssfully !!!!");
      })
      .catch((err) => {
        console.error(err);
      });
  }

  const deleteActivity = (id) => {
    projectService
    .deleteProjectCode(id)
    .then(( ) => {
      toast.showError("Activity Deleted  Succssfully !!!!");
      getData();
    })
   
  };

  return (
    <div>

   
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
                  <FormControl sx={{ m: 1  }}>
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
                   sx={{ m: 1 }}
                    placeholder="Project Code"
                    label=" Project Code"
                    value={projectCode}
                    onChange={(e) => setProjectCode(e.target.value)}
                    variant="outlined"
                     />
                </Grid>

                <Grid xs={12} sm={6} item>
                  <Typography gutterbottom =" true" variant="h7" align="left">
                    Add Comments
                  </Typography>
                  <TextField
                    sx={{ m: 1 }}
                    placeholder="Text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    label="Text "
                    variant="outlined"
                    />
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
    <TableContainer sx={{ padding: "50px" }} component={Paper}>
    <Table>
      <TableHead>
        <TableRow
          sx={{
            "& .MuiTableCell-root": {
              fontWeight: 600,
            },
          }}
          style={{ backgroundColor: "#57C4BE" }}
        >
          <TableCell sx={{ fontSize: "14px" }}> Sl.no</TableCell>
          <TableCell sx={{ fontSize: "14px" }}>
            Project Name
          </TableCell>
          <TableCell sx={{ fontSize: "14px" }}>Project Code</TableCell>
          <TableCell sx={{ fontSize: "14px" }}>Created By</TableCell>
          <TableCell sx={{ fontSize: "14px" }}>Comments</TableCell>
          <TableCell sx={{ fontSize: "14px" }}>Action</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
      {projectData && projectData.map((data) => (
          <TableRow>
            <TableCell sx={{ fontSize: "16px" }}>
             {data.id}
            </TableCell>
            <TableCell sx={{ fontSize: "16px" }}>
             {data.project_name}
            </TableCell>
            <TableCell sx={{ fontSize: "16px" }}>
               {data.project_code}
            </TableCell>
            <TableCell sx={{ fontSize: "16px" }}>   {data.created_by_name} </TableCell>
            <TableCell sx={{ fontSize: "16px" }}> {data.comments} </TableCell>
            <TableCell sx={{ fontSize: "16px" }}>
              <Button
                onClick={() => deleteActivity(data.id)}
                variant="outlined"
                color="error"
              >
                Delete
              </Button>
            </TableCell>
          </TableRow>
         ))} 
      </TableBody>
    </Table>
  </TableContainer>
    </div>
  );
}

export default CreateProjectCode;