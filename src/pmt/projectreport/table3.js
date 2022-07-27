import * as React from 'react';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import ProjectService from "../service";
import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';

import {
  gridPageCountSelector,
  gridPageSelector,
  useGridApiContext,
  useGridSelector,
} from '@mui/x-data-grid';
const projectService = new ProjectService();

const rows = [
  {
    id: 1,
    username: 'Abcd',
    ProjectCode: 38,
    desk: 'D-546',
    Country: 'India',
    City: 'Bangalore',
    Email: "user@email.com",
    Entry_Description: "description description description",
  },
  {
    id: 2,
    username: 'Xyzx',
    ProjectCode: 38,
    desk: 'D-546',
    Country: 'India',
    City: 'Hydrabad',
    Email: "user@email.com",
    Entry_Description: "description",

  },
  {
    id: 3,
    username: 'Muix',
    ProjectCode: 38,
    desk: 'D-546',
    Country: 'Canada',
    City: 'Toranto',
    Email: "user@email.com",
    Entry_Description: "description",

  },
  {
    id: 4,
    username: 'Muixy',
    ProjectCode: 25,
    desk: 'D-042',
    Country: 'USA',
    City: 'NYC',
    Email: "user@email.com",
    Entry_Description: "description",

  },
  {
    id: 5,
    username: 'MUIXa',
    ProjectCode: 25,
    desk: 'D-042',
    Country: 'India',
    City: 'Bangalore',
    Email: "user@email.com",
    Entry_Description: "description",

  },
  
  
];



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

export default function Table3() {

  const [projectDetails, setProjectDetails] = React.useState([ ])

  React.useEffect(() => {
    projectService
        .getProjectDetails("/api/project_create/project-create/")
        .then((res) =>
            setProjectDetails(res))
        .catch((err) => console.error(err));
}, []);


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
