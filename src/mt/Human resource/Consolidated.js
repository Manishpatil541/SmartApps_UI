import React, { useEffect, useState } from "react";
import { Box, Card, Typography, TextField, Button, Grid } from "@mui/material";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import HRService from "./hrservice";
import { CSVLink } from "react-csv";
import classes from "../../lmt/home/Home.module.css";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { bottom } from "@popperjs/core";
import moment from "moment";

let totaldays;
const hrservice = new HRService();

const initial_values = {
  fromdate: null,
  todate: null,
  name: "",
};
function Consolidated() {
  const [formValues, setFormvalues] = useState(initial_values);
  const [sheet, setSheet] = useState([]);

  console.log(formValues);
  const handleFormValues = (e) => {
    setFormvalues({
      ...formValues,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    getList();
  }, []);
  function getList() {
    hrservice
      .getHrDetails()
      .then((res) => setSheet(res))
      .catch((err) => console.error(err));
  }

  const headers = [
    { label: "id", key: "id" },
    { label: "employee_id", key: "employee_id" },
  ];

  const csvreport = {
    data: sheet,
    headers: headers,
    filename: "Clue_Mediator_Report.csv",
  };

  const students = [1,"employee_name", "Subject", "Marks", "sd", "df", "t"];

   

  const data = sheet.map((person) => {
    if (person.entry_hour > 0) {
      totaldays = 1
    }
    else {
      totaldays = 0
    }

    return {
      ...person,
      totaldays,
    };
  });
  const date = moment(formValues.fromdate).format("YYYY-MM-DD");
  const date1 = moment(formValues.todate).format("YYYY-MM-DD");

  var getDaysArray = function (start, end) {
    for (
      var arr = [], dt = new Date(start);
      dt <= new Date(end);
      dt.setDate(dt.getDate() + 1)
    ) {
      arr.push(new Date(dt));
    }
    return arr;
  };
  var daylist = getDaysArray(new Date(date), new Date(date1));
  const b = daylist.map((v) => {
    return moment(v).format("YYYY-MM-DD");
  });

  const columns = [
    {
      field: "id",
      width: 180,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"ID"}</strong>
      ),
    },
    {
      field:"employee_id",
      width: 180,
      headerAlign: "center",
      align: "center",
     headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Employee ID"}</strong>
      ),
    },
    {
      field: "employee_name",
      width: 180,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Employee Name"}</strong>
      ),
    },
    {
      field: "employee_branch",
      width: 180,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Employee Branch"}</strong>
      ),
    },

    {
      field: "entry_hour",
      width: 400,
      headerAlign: "center",
      align: "center",

      renderHeader: (params) => (
         <strong className={classes.tablehead}>{b}</strong>
      ),
    },
    // {
    //   field: "entry_date",
    //   width: 180,
    //   headerAlign: "center",
    //   align: "center",
    //   headerClassName: "super-app-theme--header",
    //   renderHeader: (params) => (
    //     <strong className={classes.tablehead}>{"Entry date"}</strong>
    //   ),
    // },
    // {
    //   field: "totaldays",
    //   width: 280,
    //   headerAlign: "center",
    //   align: "center",
    //   headerClassName: "super-app-theme--header",
    //   renderHeader: (params) => (
    //     <strong className={classes.tablehead}>{"Total days of present"}</strong>
    //   ),
    // },
  ];

  return (
    <>
      <Box
        component="form" //#f3e5f5
        sx={{
          "& > :not(style)": {
            m: 0,
            width: "46%",
            marginLeft: "1ch",
            marginTop: "1ch",
          },
        }}
      >
        <Grid>
          <Typography>*From Date</Typography>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DesktopDatePicker
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              label="From Date"
              value={formValues.fromdate}
              onChange={(value) =>
                handleFormValues({ target: { name: "fromdate", value: value } })
              }
              renderInput={(params) => <TextField size="small" {...params} />}
            />
          </LocalizationProvider>
        </Grid>

        <Grid sx={{ position: "relative", left: "290px", bottom: "74px" }}>
          <Typography>*To Date</Typography>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DesktopDatePicker
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              label="To Date"
              value={formValues.todate}
              onChange={(value) =>
                handleFormValues({ target: { name: "todate", value: value } })
              }
              renderInput={(params) => <TextField size="small" {...params} />}
            />
          </LocalizationProvider>
        </Grid>

        {/* <CSVLink {...csvreport}> */}
        <Button
          variant="outlined"
          // onClick={addColumn}
          sx={{
            color: "white",
            backgroundColor: "#20ad96",
            maxWidth: "10%",
            position: "relative",
            left: "600px",
            bottom: "120px",
          }}
        >
          Download
        </Button>
        {/* </CSVLink> */}
      </Box>

      <DataGrid
        sx={{}}
        rows={data}
        columns={columns}
        pageSize={10}
        rowsPerPageOptions={[5]}
        components={{ Toolbar: GridToolbar }}
      />
    </>
  );
}

export default Consolidated;
