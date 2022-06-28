import React from "react";
import { Container, Paper, Box, Typography, TableContainer, TableHead, TablePagination } from "@mui/material";
import ProjectService from "../service";
import Button from '@mui/material/Button';
import TableCell from '@mui/material/TableCell';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
// import { ApproveRejectPoButton } from "../ApprovalRejectProject";
import Link from '@mui/material/Link';
import DialogueForm from "./Dialog";

const projectService = new ProjectService();

function ProjectTable() {
    const [projectDetails, setProjectDetails] = React.useState([])
    const [page, setPage] = React.useState(0)
    const [rowsPerPage, setRowsPerPage] = React.useState(5)
    const [users, setUsers] = React.useState([])
    const [openInputForm, setOpenInputForm] = React.useState(false)

    console.log(projectDetails);


    React.useEffect(() => {
        projectService
            .getProjectDetails("/api/project_create/project-create/?project_status__in=Approved")
            .then((res) =>
                setProjectDetails(res))
            .catch((err) => console.error(err));
    }, []);

    const handleClickOpen = () => {
        setOpenInputForm(true);
    };

    const handleClickClose = () => {
        setOpenInputForm(false);
    };
    return (
        <TableContainer component={Paper}>
             <div className="float" style={{ display: "flex", height: "fitContent" }}>
                <Button 
                onClick={handleClickOpen} 
                variant="contained"
                    style={{ height: "40px" }} color="success">
                    Add New
                </Button>
                <Typography
                    variant="h5"
                    id="tableTitle"
                    padding="5px"
                    marginLeft="25%"
                >
                    Projects waiting for approval
                </Typography>
            </div>
            <DialogueForm
                openInputForm={openInputForm}
                handleClickClose={handleClickClose}
            />
            <Table>
                <TableHead>
                    <TableRow style={{ backgroundColor: "#46cdcd", fontWeight: "bold" }}>
                        <TableCell sx={{ fontWeight: "600" }}>Project Name</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Project ID</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Project Scop</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>HardWare Requirement</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Resource type</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Location</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Type pf project</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Start date</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Estimated hours</TableCell>

                    </TableRow>
                </TableHead>
                <TableBody>
                    {projectDetails.map((projectDetail) => (
                        <TableRow>
                            <TableCell> {projectDetail.project_name}</TableCell>
                            <TableCell>{projectDetail.project_id}</TableCell>
                            <TableCell>{projectDetail.scope_of_project}</TableCell>
                            <TableCell>{projectDetail.hardware_requirements}</TableCell>
                            <TableCell>{projectDetail.resource_type}</TableCell>
                            <TableCell>{projectDetail.working_loc}</TableCell>
                            <TableCell>{projectDetail.project_type}</TableCell>
                            <TableCell>{projectDetail.start_date}</TableCell>
                            <TableCell>{projectDetail.estimated_hours}</TableCell>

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

export default ProjectTable;

