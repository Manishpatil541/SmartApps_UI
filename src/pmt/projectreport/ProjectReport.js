import React from "react";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { OutlinedInput } from "@mui/material";
import { FormControl } from "@mui/material";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import InputLabel from "@mui/material/InputLabel";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import ProjectService from "../service";
import DataTableCrudDemo from "./ExcelReport";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import dayjs from "dayjs";
import Table3 from "./table3";
import Fuse from "fuse.js";
import "./ProjectReport.css";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import SearchIcon from "@mui/icons-material/Search";
import { alpha } from "@mui/material/styles";
import InputBase from "@mui/material/InputBase";
import {
  gridPageCountSelector,
  gridPageSelector,
  useGridApiContext,
  useGridSelector,
} from "@mui/x-data-grid";
import SearchTwoToneIcon from '@mui/icons-material/SearchTwoTone';

const projectService = new ProjectService();

function ProjectReport() {
  const [age, setAddData] = React.useState("");
  const [projectName, setProjectName] = React.useState("");
  const [employeeName, setEmployeeName] = React.useState("");
  const [startDate, setStartDate] = React.useState(null);
  const [toDate, setToDate] = React.useState(null);
  const [projectDetails, setProjectDetails] = React.useState([]);
  const [projectDetailsData, setProjectDetailsData] = React.useState([]);
  const [filteredData, setfilteredData] = React.useState([]);
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    projectService
      .getProjectDetails("/api/project_create/project-create/")
      .then((res) => setProjectDetails(res))
      .catch((err) => console.error(err));
  }, []);

  const SearchIconWrapper = styled("div")(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: "90%",
    position: "absolute",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }));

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

  function convertDate(endDate) {
    let date = new Date(endDate),
      month = ("0" + (date.getMonth() + 1)).slice(-2),
      day = ("0" + date.getDate()).slice(-2);
    return [date.getFullYear(), month, day].join("-");
  }

  const handleFilterDate = () => {
    let _filteredData = projectDetailsData;
    if (startDate) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.entry_date).isAfter(dayjs(startDate))
      );
    }
    if (toDate) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.entry_date).isBefore(dayjs(toDate) + 1)
      );
    }
    setfilteredData(_filteredData);
  };

  React.useEffect(() => {
    handleFilterDate();
  }, [projectDetailsData, startDate,toDate ]);
  

  const fuse = new Fuse(filteredData,   {
    keys: ["timesheet_row_id.project_name", "timesheet_row_id.project_id"],
  });

  const results = fuse.search(query);
  const characherResults = query
    ? results.map((character) => character.item)
    : filteredData;

  function hadleOnSearch({ currentTarget }) {
    setQuery(currentTarget.value);
  }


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

  const handleChange = ( ) => {
    setfilteredData(projectDetailsData)
  };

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

  const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: "inherit",
    "& .MuiInputBase-input": {
      padding: theme.spacing(1, 1, 1, 0),
      // vertical padding + font size from searchIcon
      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
      transition: theme.transitions.create("width"),
      width: "90%",
      [theme.breakpoints.up("sm")]: {
        width: "10ch",
        "&:focus": {
          width: "15ch",
        },
      },
    },
  }));
  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textalign: "center",
    color: theme.palette.text.secondary,
  }));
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

  const Search = styled("div")(({ theme }) => ({
    position: "relative",
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    "&:hover": {
      backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginLeft: 0,
    width: "100%",
    [theme.breakpoints.up("sm")]: {
      marginLeft: theme.spacing(1),
      width: "auto",
    },
  }));

  return (
    <div>
      <Typography
        style={{ padding: 10 }}
        gutterbottom=" true"
        variant="h5"
        align="center"
      >
        Project Report
      </Typography>
      <Box
        sx={{
          flexGrow: 1,
          padding: "20px",
          marginBottom: "30px",
          backgroundColor: "#f5f5f5",
        }}
      >
        <Grid container spacing={6}>
          <Grid item xs={2}>
            <FormControl fullWidth size="small">
             
              <TextField
                sx={{ width: "230px", height: "35px" }}
                size="small"
                id="outlined-basic"
                value={query}
                onChange={hadleOnSearch}
                label="Search Project Name"
                variant="outlined"
              />
            </FormControl> 
          </Grid>

          {/* <Grid item xs={2}>
            <FormControl fullWidth size="small">
              <InputLabel
                sx={{ textAlign: "center", alignContent: "center" }}
                id="demo-simple-select-label"
              >
                {" "}
                Employee Name
              </InputLabel>
              <Select
                labelId="demo-select-small"
                id="demo-select-small"
                label="Employee Name"
                sx={{ width: "200px", height: "35px" }}
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
                input={<OutlinedInput label="Employee Name" />}
                MenuProps={MenuProps}
              >
                {options.user.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid> */}

          <Grid item xs={2}>
            <FormControl fullWidth size="small">
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Filter Start Date "
                  value={startDate}
                  onChange={(newValue) => {
                    setStartDate(newValue);
                  }}
                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                />
              </LocalizationProvider>
            </FormControl>
          </Grid>

          <Grid item xs={2}>
            <FormControl fullWidth size="small">
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Filetr To Date "
                  value={toDate}
                  onChange={(newValue) => {
                    setToDate(newValue);
                  }}
                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                />
              </LocalizationProvider>
            </FormControl>
          </Grid>

          <Grid item xs={2}>
            {/* <Button
              // type="submit"
              onClick={handleChange}
              align="left"
              sx={{ marginTop: "1px" }}
              variant="outlined"
              color="primary"
            >
              Reset
            </Button> */}

            {/* <DataTableCrudDemo /> */}
          </Grid>
        </Grid>
      </Box>

      <Grid
        sx={{ marginLeft: "20px", marginRight: "20px", marginBottom: "40px" }}
      >
        {/* <Table3 projectName={projectName} toDate={toDate} startDate={startDate} /> */}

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
            columns={[
              { field: "entry_date", headerName: "Date", width: 150 },
              { field: "entry_day", width: 150 },
              {
                field: "project_id",
                valueGetter: (params) => {
                  return params.row.timesheet_row_id?.project_id;
                },
                width: 100,
              },
              {
                field: "project_name",
                valueGetter: (params) => {
                  return params.row.timesheet_row_id?.project_name;
                },
                headerName: "Project Names",
                width: 200,
              },
              {
                field: "project_code_assign_id_name",
                valueGetter: (params) => {
                  return params.row.timesheet_row_id
                    ?.project_code_assign_id_name;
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
            rows={characherResults}
            components={{ Toolbar: GridToolbar, Pagination: CustomPagination }}
            // components={{Pagination: CustomPagination, }}
            pageSize={6}
            rowsPerPageOptions={[6]}
          />
          {/*
           */}
        </Box>
      </Grid>
    </div>
  );
}

export default ProjectReport;
