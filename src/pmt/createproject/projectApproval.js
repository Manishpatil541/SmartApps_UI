import React from "react";
import { Container, Paper, Typography, TableContainer, TableHead, TablePagination, OutlinedInput, Select } from "@mui/material";
import ProjectService from "../service";
import Button from '@mui/material/Button';
import TableCell from '@mui/material/TableCell';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import { useNavigate } from "react-router-dom";
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import DialogueForm from "./Dialog";
import { Link } from "react-router-dom";
import { styled, alpha } from '@mui/material/styles';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';


const projectService = new ProjectService();

function ProjectApproval() {
  const navigate = useNavigate();
  const [projectDetails, setProjectDetails] = React.useState([])
  const [projectStatus, setProjectStatus] = React.useState("")
  
  const [options, setOptions] = React.useState({
    project_status: { choices: [] },
  });

  const [isLoading, setIsLoading] = React.useState(false);
  

  React.useEffect(() => {
    projectService
      .getProjectDetails("/api/project_create/project-create/?project_status__in=Requested")
      .then((res) =>
        setProjectDetails(res))
      .catch((err) => console.error(err));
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

  const ITEM_HEIGHT = 48;
  const ITEM_PADDING_TOP = 8;
  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 80,
      },
    },
  };

   function LoadingSpinner() {
    return (
        <div className="loading-spinner">
        <CircularProgress/>
        </div>
    );
   }

  const handleSelect = (e, projectId) => {
    setIsLoading(true);
    setProjectStatus(e.target.value)
    postData(projectId, e.target.value)
    
  };

  function refreshPage() {
    // window.location.reload(false);
    projectService
    .getProjectDetails("/api/project_create/project-create/?project_status__in=Requested")
    .then((res) =>
      setProjectDetails(res))
    .catch((err) => console.error(err));
  }

  const postData = (projectId, status) => {
    let data = {
      project_status: status
    }
    projectService
      .patchProject(projectId, data)
      .then((_) => {
        setProjectStatus("")
        refreshPage(); 
        setIsLoading(false) 
      })
      .catch((err) => {
        console.log(err)
      });
  }

  
  return (
    <TableContainer component={Paper}>
      <div className="float" style={{ display: "flex", height: "fitContent" }}>
        <Typography
          variant="h5"
          id="tableTitle"
          padding="5px"
          marginLeft="1%"
        >
          Projects waiting for approval
        </Typography>
      </div>
      {isLoading ? <LoadingSpinner /> : " "}
      <Table>
        <TableHead>
          <TableRow sx={{
            "& .MuiTableCell-root": {
              fontWeight: 600
            }
          }} style={{ backgroundColor: "#bbdefb", fontWeight: "bold" }}>
            <TableCell sx={{ fontSize:"16px" }}>Project Name</TableCell>
            <TableCell sx={{ fontSize:"16px" }}>Project ID</TableCell>
            <TableCell sx={{ fontSize:"16px" }}>Project Scop</TableCell>
            <TableCell sx={{ fontSize:"16px" }}>HardWare Requirement</TableCell>
            <TableCell sx={{ fontSize:"16px" }}>Resource type</TableCell>
            <TableCell sx={{ fontSize:"16px" }}>Location</TableCell>
            <TableCell sx={{ fontSize:"16px" }}>Type of project</TableCell>
            <TableCell sx={{ fontSize:"16px" }}>Start date</TableCell>
            <TableCell sx={{ fontSize:"16px" }}>Estimated hours</TableCell>
            <TableCell sx={{ fontSize:"16px" }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {projectDetails.map((projectDetail) => (
            <TableRow>
              <TableCell>
                <Link to={`/pmt/editProject/${projectDetail.id}`}>
                  {projectDetail.project_name}
                </Link></TableCell>
              <TableCell sx={{ fontSize:"16px" }}>{projectDetail.project_id}</TableCell>
              <TableCell sx={{ fontSize:"16px" }} >{projectDetail.scope_of_project}</TableCell>
              <TableCell sx={{ fontSize:"16px" }}  >{projectDetail.hardware_requirements}</TableCell>
              <TableCell sx={{ fontSize:"16px" }}>{projectDetail.resource_type}</TableCell>
              <TableCell sx={{ fontSize:"16px" }}>{projectDetail.working_loc}</TableCell>
              <TableCell sx={{ fontSize:"16px" }}>{projectDetail.project_type}</TableCell>
              <TableCell sx={{ fontSize:"15px" }}>{projectDetail.start_date}</TableCell>
              <TableCell sx={{ fontSize:"16px" }}>{projectDetail.estimated_hours}</TableCell>
              <TableCell>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  label="Select"
                  sx={{ width: "130px" }}
                  value={projectStatus}
                  onChange={(e) => handleSelect(e, projectDetail.id)}
                  input={<OutlinedInput label="Location" />}
                  MenuProps={MenuProps}
                >
                  {options.project_status.choices.map((name) => (
                    <MenuItem
                      key={name.value}
                      value={name.value}
                    >
                      {name.display_name}
                    </MenuItem>
                  ))}
                </Select>

              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

    </TableContainer>
  );
}

export default ProjectApproval;
