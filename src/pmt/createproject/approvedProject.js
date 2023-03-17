import React from "react";
import {
  Container,
  Paper,
  Box,
  Typography,
  TableContainer,
  TableHead,
  TablePagination,
} from "@mui/material";
import ProjectService from "../service";
import Button from "@mui/material/Button";
import TableCell from "@mui/material/TableCell";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
// import { ApproveRejectPoButton } from "../ApprovalRejectProject";
import { Link } from "react-router-dom";
import DialogueForm from "./Dialog";
import DataTable from "./Table";
import CustomizedTables from "./Table2";
import "./approvedProject.css";
import moment from "moment";
import { useSelector } from "react-redux";
 

const projectService = new ProjectService();

function ProjectTable() {
  const [projectDetails, setProjectDetails] = React.useState([]);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const [users, setUsers] = React.useState([]);
  const [openInputForm, setOpenInputForm] = React.useState(false);

  React.useEffect(() => {
    projectService
      .getProjectDetails(
        "/api/project_create/project-create/?project_status__in=Approved"
      )
      .then((res) => setProjectDetails(res))
      .catch((err) => console.error(err));
  }, []);

  const handleClickOpen = () => {
    setOpenInputForm(true);
  };

  const handleClickClose = () => {
    setOpenInputForm(false);
  };

  let userRole = useSelector(state => state.user.role)
 
  return (
    <TableContainer component={Paper}>
      <div className="float" style={{ display: "flex", height: "fitContent" }}>
        <Button
          onClick={handleClickOpen}
          variant="contained"
          style={{ height: "40px", marginBottom: "10px" }}
          color="success"
        >
          Add New
        </Button>
        <Typography
          variant="h5"
          id="tableTitle"
          padding="5px"
          marginLeft="38%"
          // backgroundColor="aliceblue"

          borderRadius={"25px"}
        >
          Approved Projects
        </Typography>
      </div>
      <DialogueForm
        openInputForm={openInputForm}
        handleClickClose={handleClickClose}
      />
      <Table>
        <TableHead>
          <TableRow style={{ backgroundColor: "#e0e0e0", fontWeight: "bold" }}>
            <TableCell
              sx={{
                fontWeight: "550",
                fontSize: "16px",
                fontFamily: "inherit",
              }}
            >
              Project Name
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "550",
                fontSize: "16px",
                fontFamily: "inherit",
              }}
            >
              Project ID
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "550",
                fontSize: "16px",
                fontFamily: "inherit",
              }}
            >
              Project Scope
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "550",
                fontSize: "16px",
                fontFamily: "inherit",
              }}
            >
              HardWare Requirement
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "550",
                fontSize: "16px",
                fontFamily: "inherit",
              }}
            >
              Resource type
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "550",
                fontSize: "16px",
                fontFamily: "inherit",
              }}
            >
              Location
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "550",
                fontSize: "16px",
                fontFamily: "inherit",
              }}
            >
              Type of project
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "550",
                fontSize: "16px",
                fontFamily: "inherit",
              }}
            >
              Start date
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "550",
                fontSize: "16px",
                fontFamily: "inherit",
              }}
            >
              Estimated hours
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {projectDetails.map((projectDetail) => (
            <TableRow>
              <TableCell>
                {userRole === "Program Manager" ? <Link to={`/pmt/editProject/${projectDetail.id}`}>
                  {projectDetail.project_name}
                </Link> :
                   projectDetail.project_name 
                }

              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {projectDetail.project_id}
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {projectDetail.scope_of_project}
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {projectDetail.hardware_requirements}
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {projectDetail.resource_type}
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {projectDetail.working_loc}
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {projectDetail.project_type}
              </TableCell>
              <TableCell sx={{ fontSize: "15px" }}>
                {" "}
                {moment(projectDetail.start_date).format("YYYY-MM-DD")}{" "}
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {projectDetail.estimated_hours}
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
      {/* <DataTable/> */}
    </TableContainer>
  );
}


export default ProjectTable;

