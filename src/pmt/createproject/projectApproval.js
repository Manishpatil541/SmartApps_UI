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
  const [page, setPage] = React.useState(0)
  const [rowsPerPage, setRowsPerPage] = React.useState(5)
  const [users, setUsers] = React.useState([])
  const [openInputForm, setOpenInputForm] = React.useState(false)
  const [projectStatus, setProjectStatus] = React.useState("")
  console.log(projectStatus)
  
  const [options, setOptions] = React.useState({
    project_status: { choices: [] },
  });

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleClickOpen = () => {
    setOpenInputForm(true);
  };

  const handleClickClose = () => {
    setOpenInputForm(false);
  };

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

  const handleSelect = (e, projectId) => {
    setProjectStatus(e.target.value)
    postData(projectId, e.target.value)
  };

  const postData = (projectId, status) => {
    let data = {
      project_status: status
    }
    console.log(data)

    projectService
      .patchProject(projectId, data)
      .then((_) => {
        setProjectStatus("")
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
      <Table>
        <TableHead>
          <TableRow sx={{
            "& .MuiTableCell-root": {
              fontWeight: 600
            }
          }} style={{ backgroundColor: "#46cdcd", fontWeight: "bold" }}>
            <TableCell>Project Name</TableCell>
            <TableCell>Project ID</TableCell>
            <TableCell>Project Scop</TableCell>
            <TableCell>HardWare Requirement</TableCell>
            <TableCell>Resource type</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Type pf project</TableCell>
            <TableCell>Start date</TableCell>
            <TableCell>Estimated hours</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {projectDetails.map((projectDetail) => (
            <TableRow>
              <TableCell>
                <Link to={`/pmt/editProject/${projectDetail.id}`}>
                  {projectDetail.project_name}
                </Link></TableCell>
              <TableCell>{projectDetail.project_id}</TableCell>
              <TableCell>{projectDetail.scope_of_project}</TableCell>
              <TableCell>{projectDetail.hardware_requirements}</TableCell>
              <TableCell>{projectDetail.resource_type}</TableCell>
              <TableCell>{projectDetail.working_loc}</TableCell>
              <TableCell>{projectDetail.project_type}</TableCell>
              <TableCell>{projectDetail.start_date}</TableCell>
              <TableCell>{projectDetail.estimated_hours}</TableCell>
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
      
      {/* <TablePagination
                rowsPerPageOptions={[5, 10, 15, 25]}
                count={users.length}
                rowsPerPage={rowsPerPage}
            /> */}
    </TableContainer>
  );
}

export default ProjectApproval;
