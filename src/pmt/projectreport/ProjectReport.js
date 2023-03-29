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
import { connect } from "react-redux";


const projectService = new ProjectService();

function ProjectReport({user}) {
  const [projectDetails, setProjectDetails] = React.useState([]);

  React.useEffect(() => {
    user&&
    projectService
      .getProjectDetails(`/api/timesheet/Apply_Timesheet/?employee_name=${user.id}`)
      .then((res) => setProjectDetails(res))
      .catch((err) => console.error(err));
  }, []);

let  rows=[];
projectDetails.forEach((d)=>{
  d.timesheet_data.forEach((d1)=>{
    rows.push({
      id:d.id,
      id:d1.id,
      entry_date:d1.entry_date?d1.entry_date:'--',
      entry_day:d1.entry_day?d1.entry_day:'--',
      project_id:d.project_id?d.project_id:'--',
      project_id_name:d.project_id_name?d.project_id_name:'--',
      project_code_assign_id:d.project_code_assign_id?d.project_code_assign_id:'--',
      employee_name:d.employee_name?d.employee_name:'--',
      entry_description:d1.entry_description?d1.entry_description:'--',
      activity:d.activity?d.activity:'--',
      entry_hour:d1.entry_hour?d1.entry_hour:'--',
      project_part_id_name:d.project_part_id_name?d.project_part_id_name:'--'
    })
  })
})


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

  const columns = [
    {
      field: "entry_date",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong >{"Date"}</strong>
      ),
    },

    {
      field: "entry_day",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong >{"Entry Day"}</strong>
      ),
    },

    {
      field: "project_id",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong >{"Project ID"}</strong>
      ),
    },

    {
      field: "project_id_name",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong >{"Project Names"}</strong>
      ),
    },

    {
      field: "project_code_assign_id",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong >{"Project Code"}</strong>
      ),
    },
    {
      field: "project_part_id_name",
      width: 170,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong >{"Part No"}</strong>
      ),
    },
    {
      field: "employee_name",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong >{"Employee"}</strong>
      ),
    },
    {
      field: "activity",
      width: 160,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong >{"Activity"}</strong>
      ),
    },

    {
      field: "entry_hour",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong >{"Entry Hour"}</strong>
      ),
    },
    
  ]

  return (
    <div style={{ position: "relative", top: "20px" }}>
      <Typography

        gutterbottom=" true"
        variant="h5"
        align="center"
      >
        Project Report
      </Typography>

      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <Box
          sx={{
            height: 400,
            width: "90%",
            mt: 3,
            "& .super-app-theme--header": {
              backgroundColor: "#20ad96",
            },
          }}
        >
          <DataGrid
            rows={rows}
            columns={columns}
            pageSize={100}
            rowsPerPageOptions={[10]}
            components={{ Toolbar: GridToolbar }}
            disableDensitySelector
          />
        </Box>
      </Grid>

    </div>
  );
}
const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};
export default connect(mapStateToProps)(ProjectReport);
