import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
  } from "@mui/material";
  import { TableContainer } from "@mui/material";
  import Paper from "@mui/material/Paper";
  import LeaveService from "../TimesheetService";
  import moment from "moment";

  const leaveService = new LeaveService();


export default function ProjectTable() {
  const [value, setValue] = React.useState([]);


  React.useEffect(() => {
      leaveService
        .getProjectData()
        .then((res) => setValue(res))
        .catch((err) => console.error(err));
  }, []);


  return (
    <Box sx={{ width: '100%', typography: 'body1' }}>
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
              <TableCell sx={{ fontSize: "14px" }}> Project Code </TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Part No</TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Start Data</TableCell>
              <TableCell sx={{ fontSize: "14px" }}>End Data</TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Estimated Hrs</TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Assigned By</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {value && value?.map((data) => (
              <TableRow>
                <TableCell sx={{ fontSize: "16px" }}>
                  {data.id}
                </TableCell>
                <TableCell sx={{ fontSize: "16px" }}>
                  {data.project_name}
                </TableCell>
                <TableCell sx={{ fontSize: "16px" }}>
                  {data.project_id}
                </TableCell>
                <TableCell sx={{ fontSize: "16px" }}>
               
               </TableCell>
                <TableCell sx={{ fontSize: "16px" }}>  {moment(data.start_date).format("YYYY-MM-DD")} </TableCell>
                <TableCell sx={{ fontSize: "16px" }}>
                  {moment(data.end_date).format("YYYY-MM-DD")}
                </TableCell>
                
                <TableCell sx={{ fontSize: "16px" }}>
                {data.estimated_hours}
                </TableCell>
                <TableCell sx={{ fontSize: "16px" }}>
               
               </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}