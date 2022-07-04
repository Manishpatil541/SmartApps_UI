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
// import DialogueForm from "./Dialog";

const projectService = new ProjectService();

function ReportTable(projectName) {
    const [projectDetails, setProjectDetails] = React.useState([])
    const [page, setPage] = React.useState(0)
    const [rowsPerPage, setRowsPerPage] = React.useState(5)
    const [users, setUsers] = React.useState([])
    const [openInputForm, setOpenInputForm] = React.useState(false)
    console.log(projectName)
    let data = projectDetails.filter(dt => dt.id == Number(projectName))
    console.log(projectDetails)
    console.log(data)
    React.useEffect(() => {
        projectService
            // .getProjectDetails("/api/project_create/project-create/?project_status__in=Approved")
            .getProjectDetails("/api/project_create/project-create/")
            .then((res) =>
                setProjectDetails(res))
            .catch((err) => console.error(err));
    }, []);

    const handleClickOpen = () => {
        setOpenInputForm(true);
    };

    // const handleClickClose = () => {
    //     setOpenInputForm(false);
    // };
    return (
        <TableContainer
            sx={{ marginTop: "10px", padding: "20px" }}

            component={Paper}>
            <div className="float" style={{ display: "flex", height: "fitContent" }}>
            </div>
            <Table>
                <TableHead>
                    <TableRow style={{ backgroundColor: "#ffb333", fontWeight: "bold" }}>
                        <TableCell sx={{ fontWeight: "600" }}> Date</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Project ID</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Project Name</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Project Code</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Part No</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Employee</TableCell>
                        <TableCell sx={{ fontWeight: "600" }}>Entry Description</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {projectDetails.map((projectDetail) => (
                        <TableRow>
                            <TableCell>{projectDetail.start_date}</TableCell>
                            <TableCell>{projectDetail.project_id}</TableCell>
                            <TableCell> {projectDetail.project_name}</TableCell>
                            <TableCell>1002</TableCell>
                            <TableCell> 10</TableCell>
                            <TableCell> {projectDetail.user}</TableCell>
                            <TableCell> {projectDetail.project_desc}</TableCell>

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

export default ReportTable;

