import * as React from 'react';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import ProjectService from "../service";
import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import dayjs from "dayjs"



import {
  gridPageCountSelector,
  gridPageSelector,
  useGridApiContext,
  useGridSelector,
} from '@mui/x-data-grid';
const projectService = new ProjectService();

const StyledDataGrid = styled(DataGrid)(({ theme }) => ({
  border: 1,
  color: 
    theme.palette.mode === 'light' ? '#212121' : 'rgba(255,255,255,0.85)',
  fontFamily: [
    '-apple-system',
    'BlinkMacSystemFont',
    '"Segoe UI"',
    'Roboto',
    '"Helvetica Neue"',
    'Arial',
    'sans-serif',
    '"Apple Color Emoji"',
    '"Segoe UI Emoji"',
    '"Segoe UI Symbol"',
  ].join(','),
  WebkitFontSmoothing: 'auto',
  letterSpacing: 'normal',
  '& .MuiDataGrid-columnsContainer': {
    backgroundColor: theme.palette.mode === 'light' ? '#fafafa' : '#1d1d1d',
  },
  '& .MuiDataGrid-iconSeparator': {
    display: 'none',
  },
  '& .MuiDataGrid-columnHeader, .MuiDataGrid-cell': {
    borderRight: `0.2px solid ${
      theme.palette.mode === 'light' ? '#e0e0e0' : '#303030'
    }`,
  
  },
  '& .MuiDataGrid-columnsContainer, .MuiDataGrid-cell': {
    borderBottom: `0.2px solid ${
      theme.palette.mode === 'light' ? '#9e9e9e' : '#303030'
    }`,
  },
  '& .MuiDataGrid-cell': {
    color:
      theme.palette.mode === 'light' ? 'rgba(0,0,0,.85)' : 'rgba(255,255,255,0.65)',
  },
  '& .MuiPaginationItem-root': {
    borderRadius: 15,
  },
}));

export default function Table3( projectName) {
  const [projectDetails, setProjectDetails] = React.useState([ ])

  

  function convertDate(endDate) {
    let date = new Date(endDate),
      month = ("0" + (date.getMonth() + 1)).slice(-2),
      day = ("0" + date.getDate()).slice(-2);
    return [date.getFullYear(), month, day].join("-");

  }


  React.useEffect(() => {
    projectService
        .getProjectDetails("/api/project_create/project-create/")
        .then((res) =>
            setProjectDetails(res))
        .catch((err) => console.error(err));
}, []);

 
let projectDetail = projectDetails.filter(dt => dt.id === projectName.projectName || dt.project_name === "Smart Pmt" || dt.working_loc === "Hydarabad")


function CustomPagination() {
  const apiRef = useGridApiContext();
  const page = useGridSelector(apiRef, gridPageSelector);
  const pageCount = useGridSelector(apiRef, gridPageCountSelector);

  return (
    <Pagination
      color="primary"
      variant="outlined"
      shape="rounded"
      page={page + 1}
      count={pageCount}
      // @ts-expect-error
      renderItem={(props2) => <PaginationItem {...props2} disableRipple />}
      onChange={(event, value) => apiRef.current.setPage(value - 1)}
    />
  );
}

  return (
    // <div style={{ height: 400, width: '98%' }}>
    <Box  
    sx={{
      height: 450,
      width: '98%',
      '& .super-app-theme--header': {
        backgroundColor: '#9e9e9e',
      },
    }}
  >
      <StyledDataGrid    
        columns={[
          { field: 'id',  hideable: true, width:100, Color: "#f9a825",  },
          { field: 'project_name', headerName: "Project Name", width:200},
          { field: 'project_id' , width:150},
          { field: 'hardware_requirements', width:250 },
          { field: 'project_status', width:200 },
          { field: 'estimated_hours', width:300 },
        ]}
        rows={projectDetails}
        components={{Toolbar: GridToolbar, Pagination: CustomPagination}}
        // components={{Pagination: CustomPagination, }}
        pageSize={6}
        rowsPerPageOptions={[6]}
      />
    {/* 
     */}
      </Box>
  );
}
