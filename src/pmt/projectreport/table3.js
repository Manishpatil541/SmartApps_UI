import * as React from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import ProjectService from "../service";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import dayjs from "dayjs";

import {
  gridPageCountSelector,
  gridPageSelector,
  useGridApiContext,
  useGridSelector,
} from "@mui/x-data-grid";
const projectService = new ProjectService();

const StyledDataGrid = styled(DataGrid)(({ theme }) => ({
  border: 1,
  color: theme.palette.mode === "light" ? "#212121" : "rgba(255,255,255,0.85)",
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

export default function Table3(projectName, toDate, startDate) {
  const [projectDetails, setProjectDetails] = React.useState([]);
  const [projectDetailsData, setProjectDetailsData] = React.useState([]);
  const [filteredData, setfilteredData] = React.useState([]);


  console.log(filteredData);
  // console.log(projectDetailsData);


  const handleFilterDate = () => {
    let _filteredData = projectDetailsData;
    if (startDate) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.date).isAfter(dayjs(startDate))
      );
    }
    if (toDate) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.date).isBefore(dayjs(toDate) + 1)
      );
    }
    setfilteredData(_filteredData);
  };

  React.useEffect(() => {
    handleFilterDate();
  }, [projectDetailsData, startDate, toDate]);



  function convertDate(endDate) {
    let date = new Date(endDate),
      month = ("0" + (date.getMonth() + 1)).slice(-2),
      day = ("0" + date.getDate()).slice(-2);
    return [date.getFullYear(), month, day].join("-");
  }

  React.useEffect(() => {
    projectService
      .getProjectDetailData()
      .then((res) => setProjectDetailsData(res.data))
      .catch((err) => console.error(err));
  }, []);

  React.useEffect(() => {
    projectService
      .getProjectDetails("/api/project_create/project-create/")
      .then((res) => setProjectDetails(res))
      .catch((err) => console.error(err));
  }, []);

  let projectDetail = projectDetails.filter(
    (dt) =>
      dt.id === projectName.projectName ||
      dt.project_name === "Smart Pmt" ||
      dt.working_loc === "Hydarabad"
  );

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
        width: "98%",
        "& .super-app-theme--header": {
          backgroundColor: "#9e9e9e",
        },
      }}
    >
      <StyledDataGrid
        // getRowId={() => "timesheet_row_id.project_id"}
        columns={[
          { field: "entry_date",   headerName: "Date", width: 150 },
          { field: "entry_day", width: 150 },
          { field: "project_id", 
          valueGetter: (params) => {
            return params.row.timesheet_row_id?.project_id;
          },
          width: 100 },
          {
            field: "project_name",
            valueGetter: (params) => {
              return params.row.timesheet_row_id?.project_name;
            },
            headerName: "Project Name",
            width: 200,
          },
          {
            field: "project_code_assign_id_name",
            valueGetter: (params) => {
              return params.row.timesheet_row_id?.project_code_assign_id_name;
            },
            headerName: "Project Code",
            width: 150,
          },
          {
            field: "project_part_id_name",
            valueGetter: (params) => {
              return params.row.timesheet_row_id?.project_part_id_name;
            },
            headerName: "Part No",
            width: 100,
          },
          {
            field: "employee_name",
            valueGetter: (params) => {
              return params.row.timesheet_row_id?.employee_name;
            },
            headerName: "Employee",
            width: 200,
          },
          { field: "entry_description", width: 300 },
          {
            field: "activity_name",
            valueGetter: (params) => {
              return params.row.timesheet_row_id?.activity_name;
            },
            headerName: "Activity",
            width: 150,
          },
          
          { field: "entry_hour", width: 100 },
        ]}
        rows={projectDetailsData}
        components={{ Toolbar: GridToolbar, Pagination: CustomPagination }}
        // components={{Pagination: CustomPagination, }}
        pageSize={6}
        rowsPerPageOptions={[6]}
      />
      {/*
       */}
    </Box>
  );
}
