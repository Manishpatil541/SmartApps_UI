import React, { useEffect, useMemo, useState } from "react";
import { Box, Card, Typography, TextField, Button, Grid } from "@mui/material";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import HRService from "./consolidatedservice";
import { CSVLink } from "react-csv";
import classes from "../../lmt/home/Home.module.css";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { bottom } from "@popperjs/core";
import moment from "moment";
import { data } from './sandbox'
import styled from "styled-components";
import styles from "../Consolidated.module.css";

const hrservice = new HRService();

const getDaysArray = (start, end) => {
  let arr = []
  for (
    let dt = new Date(start);
    dt <= new Date(end);
    dt.setDate(dt.getDate() + 1)
  ) {
    arr.push(new Date(dt));
  }

  return arr;
};



const initial_values = {
  fromdate: null,
  todate: null,
};
function Consolidated() {
  const [formValues, setFormvalues] = useState(initial_values);
  const [sheet, setSheet] = useState([]);

  const date = moment(formValues.fromdate).format("YYYY-MM-DD");
  const date1 = moment(formValues.todate).format("YYYY-MM-DD");


  const handleFormValues = (e) => {
    setFormvalues({
      ...formValues,
      [e.target.name]: e.target.value,
    });
  };


  useEffect(() => {
    if (formValues.fromdate === null && formValues.todate === null) {
      setSheet([])
    }
    else {
      hrservice
        .getHrDetails()
        .then((res) => setSheet(res))
        .catch((err) => console.error(err));
    }
  }, [formValues.todate]);




  console.log(sheet)
  const dateList = getDaysArray(date, date1);
  const dateStrArr = dateList.map((v) => {
    return moment(v).format("YYYY-MM-DD");
  });



  const CUSTOM_COLUMNS = dateStrArr.map((item) => {

    return {
      width: 100,
      field: item,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: () => {
        return (
          <strong className={`${classes.tablehead} ${classes.rotate}`} >
            {item}
          </strong>
        );
      },
      renderCell: ({ field, row }) => {
        const value = row[field]

        if (value === "Earned leave") {
          return <div className={styles.EL} >{"EL"}</div>
        }
        if (value === "Casual leave") {
          return <div className={styles.CL}>{"CL"}</div>
        }
        if (value === "LOP") {
          return <div className={styles.LOP}>{value}</div>
        }
        if (value === "0") {
          return <div className={styles.weekends}>{value}</div>
        }
        return value
      }
    }
  })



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
      field: "username",
      width: 180,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Employee Name"}</strong>
      ),

    },
    {
      field: "work_zone",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Employee Branch"}</strong>
      ),
    },
    ...CUSTOM_COLUMNS,

    {
      field: "total_days_of_present",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Total of days present"}</strong>
      ),
    },

    {
      field: "no_of_el",
      width: 150,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Earned Leave"}</strong>
      ),
    },
    {
      field: "no_of_cl",
      width: 150,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Casual Leave"}</strong>
      ),
    },
    {
      field: "no_of_lop",
      width: 120,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"LOP"}</strong>
      ),
    },
    {
      field: "total_no_of_leaves",
      width: 160,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Total no of leaves"}</strong>
      ),
    },

    {
      field: "total_hour",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Total hours"}</strong>
      ),
    },

  ];


  const rows = useMemo(() => {
    return sheet.map(d => {


      // if( sg){

      // }

      let total_hour = 0
      let no_of_cl = 0
      let no_of_el = 0
      let no_of_lop = 0
      let total_no_of_leaves = 0
      let total_days_of_present = 0
      let day_data = {}
      let total = 0

      d.datewise_data.forEach(date_data => {
        const days = [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ];
        const from_Day = new Date(date_data.entry_date);
        const fromdateDay = days[from_Day.getDay()];
        console.log('fromdateDay', fromdateDay)

        // if (fromdateDay === "Sunday" || fromdateDay === "Saturday") {

        //   date_data.entry_hours=0;
        // }
        if (date_data.leave_type_string === "Earned leave") {
          no_of_el += 1
          day_data[date_data.entry_date] = 'Earned leave'
        } else if (date_data.leave_type_string === "Casual leave") {
          no_of_cl += 1
          day_data[date_data.entry_date] = 'Casual leave'
        } else if (date_data.leave_type_string === "LOP") {
          no_of_lop += 1
          day_data[date_data.entry_date] = 'LOP'
        }


        else if (day_data[date_data.entry_date] = date_data.entry_hours) {
          total_hour += parseInt(date_data.entry_hours)

          if (day_data[date_data.entry_date] = date_data.entry_hours) {
            total += 1;
            // total = total + total_no_of_leaves
            // console.log('total',total)
          }
        }

      })

      total_no_of_leaves = no_of_cl + no_of_el + no_of_lop;
      total_days_of_present = total_no_of_leaves + total;


      // console.log(total_hour)

      return {
        id: d.employee_id,
        ...d,
        ...day_data,
        total_hour,
        no_of_cl,
        no_of_el,
        no_of_lop,
        total_no_of_leaves,
        total_days_of_present
      }
    })
  }, [sheet])

  return (
    <>
      <Box
        component="form"
        sx={{
          "& > :not(style)": {
            m: 0,
            width: "46%",
            marginLeft: "1ch",
            marginTop: "3ch",
          },
        }}
      >
        <Grid sx={{ position: "relative", left: "36px", }}>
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

      </Box>

      <DataGrid
        sx={{ height: 550, width: '95%', marginLeft: '40px' }}
        rows={rows}
        columns={columns}
        headerHeight={90}
        pageSize={100}
        rowsPerPageOptions={[10]}
        minHeight={500}
        components={{ Toolbar: GridToolbar }}
      />

    </>
  );
}

export default Consolidated;
