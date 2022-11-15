import * as React from "react";
import { alpha, styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import LeaveService from "../ManagerServicePage";
import { DataGrid, GridToolbar, gridClasses } from "@mui/x-data-grid";
import { CustomFooterTotalComponent } from "./customFooter.js";

const leaveService = new LeaveService();
const ODD_OPACITY = 0.2;
const columns = [
  {
    field: "entry_date",
    headerName: "Date",
    headerClassName: "super-app-theme--header",
    width: 140,
    editable: true,
  },
  {
    field: "entry_day",
    headerName: "Day",
    headerClassName: "super-app-theme--header",
    width: 140,
    editable: true,
  },
  {
    field: "project_id",
    headerName: "Project ID",
    headerClassName: "super-app-theme--header",
    width: 130,
    editable: true,
  },
  {
    field: "project_name",
    headerName: "Project Name",
    headerClassName: "super-app-theme--header",
    width: 170,
    editable: true,
  },

  {
    field: "project_code_assign_id",
    headerClassName: "super-app-theme--header",
    headerName: "Project Code",
    width: 180,
    editable: true,
  },
  {
    field: "project_part_id",
    headerName: "Part No",
    headerClassName: "super-app-theme--header",
    width: 120,
    editable: true,
  },
  {
    field: "employee_name",
    headerName: "Employee Name",
    headerClassName: "super-app-theme--header",
    width: 150,
    editable: true,
  },
  {
    field: "entry_description",
    headerName: "Entry Description",
    headerClassName: "super-app-theme--header",
    width: 200,
    editable: true,
  },
  {
    field: "activity",
    headerName: "Activity",
    headerClassName: "super-app-theme--header",
    width: 150,
    editable: true,
  },

  {
    field: "entry_hour",
    headerName: "Entry Hours",
    headerClassName: "super-app-theme--header",
    width: 130,
    editable: true,
  },
];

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

export default function DataGridDemo() {
  const [timeSheetData, setTimeSheetData] = React.useState([]);
  const [total, setTotal] = React.useState(0);
  const getTimesheet = () => {
    leaveService.getTimesheet().then((data) => setTimeSheetData(data));
  };

  React.useEffect(() => {
    getTimesheet();
  }, []);

  const getDay = (dt) => {
    let date = new Date(dt);
    let day = date.toLocaleString("en-us", { weekday: "long" });
    return day;
  };
  // console.log(getDay("01/05/2020"));

  const [filterModel, setFilterModel] = React.useState({
    items: [
      {
        columnField: " ",
        operatorValue: ">",
        value: "200",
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

      <StripedDataGrid
        // rows={rows}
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
          params.indexRelativeToCurrentPage % 2 === 0 ? 'even' : 'odd'
        }
      />
    </Box>
  );
}
