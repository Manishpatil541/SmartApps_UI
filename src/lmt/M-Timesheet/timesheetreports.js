import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import LeaveService from "./ManagerServicePage";
import { alpha } from "@mui/material/styles";
import { gridClasses } from "@mui/x-data-grid";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";

const leaveService = new LeaveService();

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

export default function Timesheetreports() {
  
  const [timeSheetData, setTimeSheetData] = React.useState([]);
  

  const getTimesheet = () => {
    leaveService.getTimesheet().then((data) => setTimeSheetData(data));
  };

  React.useEffect(() => {
    getTimesheet();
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
      field: "entryDate",

      headerName: "Date",

      width: 150,

      editable: true,
    }
  ];

  let rows = [];
  timeSheetData.forEach((d) => {
    d.timesheet_data.forEach((dayData) => {
      rows.push({
        entryHour: dayData.entry_hour,
        projectId: d.project_id,
        employeeName: d.employee_name,
        entryDate: dayData.entry_date,
        entryDay: dayData.entry_date,
        entryDescription: dayData.entry_description,
        partNumber: d.project_part_id,
        projectName: d.project_id,
        projectCode: d.project_code_assign_id,
        activity: d.activity,
      });
    });
  });

  return (
    <div style={{ position: "relative", top: "80px" }}>
      <>
      
      </>
    </div>
  );
}
