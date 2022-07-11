import React from "react";
import { Container, Paper, Box, Typography, TableContainer, TableHead, TablePagination } from "@mui/material";
import ProjectService from "../service";
import Button from '@mui/material/Button';
import TableCell from '@mui/material/TableCell';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';

const projectService = new ProjectService();

function ReportTable(projectName) {
    const [projectDetails, setProjectDetails] = React.useState([ ])
    let data = projectDetails?.filter((dt) => dt.id === projectName)
    // let user = filteredData.find((item) => item.created_by === Number(c))
   
    React.useEffect(() => {
        projectService
            .getProjectDetails("/api/project_create/project-create/")
            .then((res) =>
                setProjectDetails(res))
            .catch((err) => console.error(err));
    }, []);

    return (
        <TableContainer
            sx={{ marginTop: "10px", padding: "20px" }}

            component={Paper}>
            <div className="float" style={{ display: "flex", height: "fitContent" }}>
            </div>
            <Table>
                <TableHead>
                    <TableRow style={{ backgroundColor: "#f9a825", fontWeight: "bold" }}>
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
                    {projectDetails?.map((projectDetail) => (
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

