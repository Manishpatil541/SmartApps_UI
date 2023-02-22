import React from "react";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import ProjectService from "../service";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import {
  gridPageCountSelector,
  gridPageSelector,
  useGridApiContext,
  useGridSelector,
} from "@mui/x-data-grid";
 

const projectService = new ProjectService();

function ProjectReport() {
  const [projectDetails, setProjectDetails] = React.useState([]);
  const [projectDetailsData, setProjectDetailsData] = React.useState([]);
  
  React.useEffect(() => {
    projectService
      .getProjectDetails("/api/project_create/project-create/")
      .then((res) => setProjectDetails(res))
      .catch((err) => console.error(err));
  }, []);

   

  React.useEffect(() => {
    projectService
      .getProjectDetailData()
      .then((res) => setProjectDetailsData(res.data))
      .catch((err) => console.error(err));
  }, []);

  const StyledDataGrid = styled(DataGrid)(({ theme }) => ({
    border: 1,
    color:
      theme.palette.mode === "light" ? "#212121" : "rgba(255,255,255,0.85)",
    fontFamily: [
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(","),
    WebkitFontSmoothing: "auto",
    letterSpacing: "normal",
    "& .MuiDataGrid-columnsContainer": {
      backgroundColor: theme.palette.mode === "light" ? "#fafafa" : "#1d1d1d",
    },
    "& .MuiDataGrid-iconSeparator": {
      display: "none",
    },
    "& .MuiDataGrid-columnHeader, .MuiDataGrid-cell": {
      borderRight: `0.2px solid ${
        theme.palette.mode === "light" ? "#e0e0e0" : "#303030"
      }`,
    },
    "& .MuiDataGrid-columnsContainer, .MuiDataGrid-cell": {
      borderBottom: `0.2px solid ${
        theme.palette.mode === "light" ? "#9e9e9e" : "#303030"
      }`,
    },
    "& .MuiDataGrid-cell": {
      color:
        theme.palette.mode === "light"
          ? "rgba(0,0,0,.85)"
          : "rgba(255,255,255,0.65)",
    },
    "& .MuiPaginationItem-root": {
      borderRadius: 15,
    },
  }));

  const [roleOptions, setRoleOptions] = React.useState({
    role: { choices: [] },
    department: { choices: [] },
    project_name: { choices: [] },
  });

  const [options, setOptions] = React.useState({
    user: { choices: [] },
  });

  const [getoptions, setGetOptions] = React.useState({
    project_code: { choices: [] },
  });

 
  const getPartNoOptions = () => {
    projectService
      .getAssignCodeOptions()
      .then((data) => {
        setGetOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getPartNoOptions();
  }, []);

   

  const getroleOptions = () => {
    projectService
      .getRoleOptions()
      .then((data) => {
        setRoleOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getroleOptions();
  }, []);

  const getOptions = () => {
    projectService
      .getProjectOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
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
        width: 180,
      },
    },
  };

   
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
    <div>
      <Typography
        style={{  margin: 20 }}
        gutterbottom=" true"
        variant="h5"
        align="center"
      >
        Project Report
      </Typography>
     

      <Grid
        sx={{ marginLeft: "20px", marginRight: "20px", marginBottom: "20px" }}
      >
        {/* <Table3 projectName={projectName} toDate={toDate} startDate={startDate} /> */}

        <Box
          sx={{
            height: 450,
            width: "98%",
            "& .super-app-theme--header": {
               backgroundColor: "#20ad96"
            }
          }}
        >
          <StyledDataGrid
            columns={[
              { field: "entry_date", headerName: "Date", width: 150,headerClassName: "super-app-theme--header", },
              { field: "entry_day", headerName: "Entry Day", width: 150 ,headerClassName: "super-app-theme--header"},
              {
                field: "project_id", headerName: "Project ID",
                valueGetter: (params) => {
                  return params.row.timesheet_row_id?.project_id;
                },
                width: 100,headerClassName: "super-app-theme--header"
              },
              {
                field: "project_name",
                valueGetter: (params) => {
                  return params.row.timesheet_row_id?.project_name;
                },
                headerName: "Project Names",
                width: 200, headerClassName: "super-app-theme--header"
              },
              {
                field: "project_code_assign_id_name",
                valueGetter: (params) => {
                  return params.row.timesheet_row_id
                    ?.project_code_assign_id_name;
                },
                headerName: "Project Code",
                width: 150, headerClassName: "super-app-theme--header"
              },
              {
                field: "project_part_id_name",
                valueGetter: (params) => {
                  return params.row.timesheet_row_id?.project_part_id_name;
                },
                headerName: "Part No",
                width: 100, headerClassName: "super-app-theme--header"
              },
              {
                field: "employee_name",
                valueGetter: (params) => {
                  return params.row.timesheet_row_id?.employee_name;
                },
                headerName: "Employee",
                width: 200, headerClassName: "super-app-theme--header"
              },
              { field: "entry_description", headerName: "Entry Description", width: 300 ,headerClassName: "super-app-theme--header" },
              {
                field: "activity_name",
                valueGetter: (params) => {
                  return params.row.timesheet_row_id?.activity_name;
                },
                headerName: "Activity",
                width: 150,headerClassName: "super-app-theme--header"
              },

              { field: "entry_hour", headerName: " Entry Hour", width: 100,headerClassName: "super-app-theme--header" },
            ]}
            rows={projectDetailsData}
            components={{ Toolbar: GridToolbar, Pagination: CustomPagination }}
            // components={{Pagination: CustomPagination, }}
            pageSize={6}
            rowsPerPageOptions={[6]}
          />
        
        </Box>
      </Grid>
    
    </div>
  );
}

export default ProjectReport;
