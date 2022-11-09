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
import dayjs from "dayjs";

const hrservice = new HRService();

const initial_values = {
  fromdate: null,
  todate: null,
};
function Consolidated() {
  const [formValues, setFormvalues] = useState(initial_values);
  const [sheet, setSheet] = useState([]);

  const handleFormValues = (e) => {
    setFormvalues({
      ...formValues,
      [e.target.name]: e.target.value,
    });
  };

  function getList() {
    hrservice
      .getHrDetails()
      .then((res) => setSheet(res))
      .catch((err) => console.error(err));
  }
  
  useEffect(() => {
    getList();
  }, []);

  const date = moment(formValues.fromdate).format("YYYY-MM-DD");
  const date1 = moment(formValues.todate).format("YYYY-MM-DD");

  console.log('sheet',sheet)
  let uniqueID = [...new Set(sheet.map((id) => id.employee_id))];

   uniqueID= uniqueID.sort((a,b)=>a-b)

  // console.log('uniqueID',uniqueID)
  
  let new_data = new Map();

  for (let obj of sheet) {
    new_data.set(obj.employee_id, obj);
  }
  let out = [...new_data.values()];

  let hours;
  const data = out.map((person) => {

    if (person.entry_date === date || person.entry_date === date1  ||  person.employee_id) {
      hours = person.entry_hour;
      console.log( "hours",hours)
    }
 
    return {
      ...person,
      [person.entry_date]: hours,
    };
  });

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

  const CUSTOM_COLUMNS = b.map((item) => {
    return {
      width: 180,
      field: item,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: () => {
        return <strong className={classes.tablehead}>{item}</strong>;
      },
    };
  });

  const columns = [
    {
      field: "employee_id",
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
    ...CUSTOM_COLUMNS,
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
        {/* <Button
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
        sx={{ height: 350 }}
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
