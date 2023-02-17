

import React from "react";
import { Container, Paper, Box, Typography, TableContainer, TableHead, TablePagination } from "@mui/material";
import ProjectService from "../service";
import Button from '@mui/material/Button';
import TableCell from '@mui/material/TableCell';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
// import { useResolvedPath } from "react-router-dom";
// import Createproject from  './Createproject.css'
import moment from "moment";


const projectService = new ProjectService();

function ClosedProjects() {
    const [projectDetails, setProjectDetails] = React.useState([])
    const [page, setPage] = React.useState(0)
    const [rowsPerPage, setRowsPerPage] = React.useState(5)
    const[users, setUsers] = React.useState([])

    // React.useEffect(() => {
    //     projectService
    //         .getProjectDetails()
    //         .then((res) =>
    //             setProjectDetails(res))
    //         .catch((err) => console.error(err));

    // }, []);

    React.useEffect(() => {
        projectService
            .getProjectDetails("/api/project_create/project-create/?project_status__in=Closed")
            .then((res) =>
                setProjectDetails(res))
            .catch((err) => console.error(err));
    }, []);

    return (
        
        <TableContainer component={Paper}>
            <Typography
                    sx={{ flex: '1 1 100%', padding:"20px" }}
                    variant="h5"
                    id="tableTitle"
                    padding="10px"
                    marginLeft="42%"
                >
                    Pending Project 
                </Typography>
        
            <Table>
                <TableHead>
                    <TableRow style={{backgroundColor:"#57C4BE", fontWeight: "bold"}}>
                        <TableCell sx={{ fontWeight: "600" }}>Project Name</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Project ID</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Project Scope</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>HardWare Requirement</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Resource type</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Location</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Type of project</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Start date</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Estimated hours</TableCell>
                        
                    </TableRow>
                </TableHead>    
                <TableBody>
                    {projectDetails.map((projectDetail) => (
                            <TableRow>
                                <TableCell>{projectDetail.project_name}</TableCell>
                                <TableCell>{projectDetail.project_id}</TableCell>
                                <TableCell>{projectDetail.scope_of_project}</TableCell>
                                <TableCell>{projectDetail.hardware_requirements}</TableCell>
                                <TableCell>{projectDetail.resource_type}</TableCell>
                                <TableCell>{projectDetail.working_loc}</TableCell>
                                <TableCell>{projectDetail.project_type}</TableCell>
                                <TableCell> {moment(projectDetail.start_date).format("YYYY-MM-DD")}</TableCell>
                                <TableCell>{projectDetail.estimated_hours }</TableCell>
                            </TableRow>
                        ))}
                </TableBody>
            </Table>
            {/* <TablePagination
         rowsPerPageOptions={[5,10,15,25]}
          count={users.length}
          rowsPerPage={rowsPerPage}
        /> */}
        </TableContainer>
        
 
    );
}

export default ClosedProjects;

