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
import {data} from './sandbox'

const hrservice = new HRService();

const initial_values = {
  fromdate: null,
  todate: null,
};
function Consolidated() {
  const [formValues, setFormvalues] = useState(initial_values);
  const [sheet, setSheet] = useState([]);
  const [json, setJson] = useState(data);

  let totalleaves;
  const date = moment(formValues.fromdate).format("YYYY-MM-DD");
  const date1 = moment(formValues.todate).format("YYYY-MM-DD");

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


  let sum;

  let uniqueEmployeeId = [...new Set(sheet.map((d) => d.employee_id))];

  uniqueEmployeeId = uniqueEmployeeId.sort((a,b)=>a-b)
  const rows = uniqueEmployeeId.map((id) => {
    const employee_data = sheet.find((d) => d.employee_id === id);
    const datewise_data_list = sheet.filter((d) =>d.employee_id === id);
     const datewise_data = Object.assign(
      {},
      ...datewise_data_list.map((d) => {
 
        sum = datewise_data_list
          .filter((b) => b.entry_date === d.entry_date )
          .reduce((accumulator, object) => {
            return accumulator + object.entry_hour;
          }, 0);
         

        return {
          [d.entry_date]: sum,
        };
      })
    );

    return {
      id: id,

      employee_id: id,

      employee_name: employee_data.employee_name,

      employee_branch: employee_data.employee_branch,

      ...datewise_data,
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
  const dates = daylist.map((v) => {
    return moment(v).format("YYYY-MM-DD");
  });

  const CUSTOM_COLUMNS = dates.map((item) => {
    return {
      width: 100,
      field: item,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: () => {
        return (
          <strong className={`${classes.tablehead} ${classes.rotate}`}>
            {item}
          </strong>
        );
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
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Employee Branch"}</strong>
      ),
    },
    ...CUSTOM_COLUMNS,

    // {
    //   field: "totalleaves",
    //   width: 180,
    //   headerAlign: "center",
    //   align: "center",
    //   headerClassName: "super-app-theme--header",
    //   renderHeader: (params) => (
    //     <strong className={classes.tablehead}>{"Total of days present"}</strong>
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
            marginTop: "3ch",
          },
        }}
      >
        <Grid sx={{position: "relative", left: "36px",}}>
          {/* <Typography>*From Date</Typography> */}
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

        <Grid sx={{ position: "relative", left: "320px", bottom: "66px" }}>
          {/* <Typography>*To Date</Typography> */}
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
        sx={{ height: 450 ,width:'95%',marginLeft:'40px'}}
        rows={rows}
        columns={columns}
        headerHeight={90}
        pageSize={10}
        rowsPerPageOptions={[10]}
        minHeight={500}
        components={{ Toolbar: GridToolbar }}
      />
    </>
  );
}

export default Consolidated;
