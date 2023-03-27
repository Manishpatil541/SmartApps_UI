import * as React from "react";
import { alpha, styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import LeaveService from "../ManagerServicePage";
import { DataGrid, GridToolbar, gridClasses } from "@mui/x-data-grid";
import { CustomFooterTotalComponent } from "./customFooter.js";
import { connect } from "react-redux";


const leaveService = new LeaveService();

  function DataGridDemo({ user }) {
  const [timeSheetData, setTimeSheetData] = React.useState([]);
  const [total, setTotal] = React.useState(0);

  const getTimesheet = () => {

    if(user.role==="CEO" ||"HR Admin")
    {
      leaveService
      .getTimesheet(
        `api/timesheet/Apply_Timesheet/`
      )
      .then((data) => setTimeSheetData(data));
    }
    else
    {
      leaveService
      .getTimesheet(
        `api/timesheet/Apply_Timesheet/?employee_name__reports_to=${user.id}`
      )
      .then((data) => setTimeSheetData(data));
    };
    
    }
   

  const ODD_OPACITY = 0.2;

  const StripedDataGrid = styled(DataGrid)(({ theme }) => ({
    [`& .${gridClasses.row}.even`]: {
      backgroundColor: theme.palette.grey[200],
      "&:hover, &.Mui-hovered": {
        backgroundColor: alpha(theme.palette.primary.main, ODD_OPACITY),
        "@media (hover: none)": {
          backgroundColor: "transparent",
        },
      },
      "&.Mui-selected": {
        backgroundColor: alpha(
          theme.palette.primary.main,
          ODD_OPACITY + theme.palette.action.selectedOpacity
        ),
        "&:hover, &.Mui-hovered": {
          backgroundColor: alpha(
            theme.palette.primary.main,
            ODD_OPACITY +
              theme.palette.action.selectedOpacity +
              theme.palette.action.hoverOpacity
          ),
          // Reset on touch devices, it doesn't add specificity
          "@media (hover: none)": {
            backgroundColor: alpha(
              theme.palette.primary.main,
              ODD_OPACITY + theme.palette.action.selectedOpacity
            ),
          },
        },
      },
    },
  }));

  const columns = [
    {
      field: "entry_date",
      headerName: "Date",
      headerClassName: "super-app-theme--header",
      width: 140,
      editable: true,
      align:"center"
    },
    {
      field: "entry_day",
      headerName: "Day",
      headerClassName: "super-app-theme--header",
      width: 140,
      editable: true,
      align:"center"
    },
    {
      field: "project_id",
      headerName: "Project ID",
      headerClassName: "super-app-theme--header",
      width: 130,
      editable: true,
      align:"center"
    },
    {
      field: "project_name",
      headerName: "Project Name",
      headerClassName: "super-app-theme--header",
      width: 170,
      editable: true,
      align:"center"
    },

    {
      field: "project_code_assign_id",
      headerClassName: "super-app-theme--header",
      headerName: "Project Code",
      width: 180,
      editable: true,
      align:"center"
    },
    {
      field: "project_part_id",
      headerName: "Part No",
      headerClassName: "super-app-theme--header",
      width: 120,
      editable: true,
      align:"center"
    },
    {
      field: "employee_name",
      headerName: "Employee Name",
      headerClassName: "super-app-theme--header",
      width: 150,
      editable: true,
      align:"center"
    },
    {
      field: "entry_description",
      headerName: "Entry Description",
      headerClassName: "super-app-theme--header",
      width: 200,
      editable: true,
      align:"center"
    },
    {
      field: "activity",
      headerName: "Activity",
      headerClassName: "super-app-theme--header",
      width: 150,
      editable: true,
      align:"center"
    },
    {
      field: "manager_entry_hour",
      headerName: "Entry Hours",
      headerClassName: "super-app-theme--header",
      width: 130,
      editable: true,
      align:"center"
    },
  ];

  React.useEffect(() => {
    getTimesheet();
  }, []);

  const getDay = (dt) => {
    let date = new Date(dt);
    let day = date.toLocaleString("en-us", { weekday: "long" });
    return day;
  };

  const [filterModel, setFilterModel] = React.useState({
    items: [
      {
        columnField: "entry_hour ",
        operatorValue: ">",
        value: " ",
      },
    ],
  });

  let rows = [];

  timeSheetData.forEach((d) => {
    d.timesheet_data.forEach((dayData) => {
      rows.push({
        id: dayData.id,
        project_id: d.project_id,
        project_name: d.project_id_name,
        employee_name: d.employee_name,
        project_code_assign_id: d.project_code_assign_id_name,
        entry_date: dayData.entry_date,
        entry_day: getDay(dayData.entry_date),
        entry_hour: dayData.entry_hour,
        manager_entry_hour: dayData.manager_entry_hour,
        activity: d.activity_name,
        project_part_id: d.project_part_id_name,
        entry_description: dayData.entry_description,
      });
    });
  });

  return (
    <Box
      sx={{
        height: 450,
        width: "100%",
        "& .super-app-theme--header": {
          backgroundColor: "#20ad96",
        },
      }}
    >
      {/* <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        disableSelectionOnClick
        experimentalFeatures={{ newEditingApi: true }}
        components={{ Toolbar: GridToolbar }}
      /> */}

      <DataGrid
        columns={columns}
        rows={rows}
        filterModel={filterModel}
        onFilterModelChange={(newFilterModel) => setFilterModel(newFilterModel)}
        components={{
          Toolbar: GridToolbar,
          Footer: CustomFooterTotalComponent,
        }}
        componentsProps={{
          footer: { total },
        }}
        getRowClassName={(params) =>
          params.indexRelativeToCurrentPage % 2 === 0 ? "even" : "odd"
        }
        onStateChange={(state) => {
          
          const visibleRows = state.filter.visibleRowsLookup;
          let visibleItems = [];
          for (const [id, value] of Object.entries(visibleRows)) {
            
             
            if (value === true) {
              visibleItems.push(Number(id));
            }
          }
        
          const res = Object.entries(visibleRows).length  > 0 ? rows.filter((item) => visibleItems.includes(item.id)) : rows
          
          const total = res
            .map((item) => item.entry_hour)
            .reduce((a, b) => a + b, 0);
            console.log(res, rows, total)

          setTotal(total);
          console.log(total, visibleItems)
        }}
      />
    </Box>
  );
}

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};
export default connect(mapStateToProps)(DataGridDemo);