import React, { useEffect, useMemo, useState } from "react";
import { Box, Card, Typography, TextField, Button, Grid } from "@mui/material";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import HRService from "./consolidatedservice";
import classes from "../../lmt/home/Home.module.css";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import moment from "moment";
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

  console.log('sheet', sheet)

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
        .getHrDetails(`/api/timesheet/consolidated-timesheet/?from_date=${date}&to_date=${date1}`)
        .then((res) => setSheet(res))
        .catch((err) => console.error(err));
    }
  }, [formValues.fromdate, formValues.todate]);

  const dateList = getDaysArray(date, date1);
  const dateStrArr = dateList.map((v) => {
    return moment(v).format("YYYY-MM-DD");
  });

  let leaveEntryHour, type;
  const CUSTOM_COLUMNS = dateStrArr.map((item) => {
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ];
    const from_Day = new Date(item);
    const fromdateDay = days[from_Day.getDay()];
    // console.log('fromdateDay', fromdateDay)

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
        const leave_string_value = row[`${field}_leave_string`]
        const leave_type_string = row[`${field}_leave_type_string`]

        const isHalfDay = leave_string_value === "Halfday_Leave"

        // let value1 = [];
        // value1 = row["datewise_data"]


        // value1.map((d)=>{
        //   if(d.leave_string==="Halfday_Leave"&&value==="Earned leave" ){
        //     return <div className={styles.EL} >{d.entry_hours}</div>
        //   }
        // })

        if (leave_type_string === "Earned leave") {
          return <div className={styles.EL} >{isHalfDay ? value : "EL"}</div>
        }

        if (leave_type_string === "Casual leave") {
          return <div className={styles.CL}>{isHalfDay ? value : "CL"}</div>
        }
        if (leave_type_string === "Optional leave") {
          return <div className={styles.CL}>{isHalfDay ? value : "OL"}</div>
        }
        if (leave_type_string === "LOP") {
          return <div className={styles.LOP}>{isHalfDay ? value : "LOP"}</div>
        }
        if (value === "0") {
          return <div className={styles.weekends}>{value}</div>
        }
        if (!value && fromdateDay === "Saturday" || fromdateDay === "Sunday") {
          return <div className={styles.weekends}>{0}</div>
        }
        if (!value) {
          return <div>{0}</div>
        }
        return value
      }
    }
  })

  const columns = [
    {
      field: "id",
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
      renderCell: (d) => {
        // console.log('value',d.row) 
      }
    },
  ];


  const rows = useMemo(() => {
    return sheet.map(d => {

      let total_hour = 0
      let no_of_cl = 0
      let no_of_el = 0
      let no_of_ol = 0
      let no_of_lop = 0
      let total_no_of_leaves = 0
      let total_days_of_present = 0
      let day_data = {}
      let total = 0
    let no_of_el_halfday=0
      // holds half day or full day 
      // key: 12-12-2022_leave_string
      let leave_string_data = {}
      let leave_type_string_data = {}
      let entry_hour = {}

      d.datewise_data.forEach(date_data => {

        leave_string_data[`${date_data.entry_date}_leave_string`] = date_data.leave_string
 
        leave_type_string_data[`${date_data.entry_date}_leave_type_string`] = date_data.leave_type_string
     
        entry_hour[`${date_data.entry_date}_entry_hour`] = date_data.entry_hours
   


        if (date_data.leave_type_string === "Earned leave" && date_data.leave_string === "Fullday_Leave") {
          no_of_el += 1
        
        }
        if (date_data.leave_type_string === "Earned leave" && date_data.leave_string === "Halfday_Leave") {
          no_of_el+= 0.5
          total_hour += parseInt(date_data.entry_hours)
                 
        }
        else if (date_data.leave_type_string === "Casual leave" && date_data.leave_string === "Halfday_Leave") {
          no_of_cl += 0.5
          total_hour += parseInt(date_data.entry_hours)
        }
        else if (date_data.leave_type_string === "Casual leave" && date_data.leave_string === "Fullday_Leave") {
         no_of_cl += 1
      
        }
        else if (date_data.leave_type_string === "Optional leave" && date_data.leave_string === "Halfday_Leave") {
          no_of_ol += 0.5
          total_hour += parseInt(date_data.entry_hours)
         
        }
        else if (date_data.leave_type_string === "Optional leave" && date_data.leave_string === "Fullday_Leave") {
          no_of_ol += 1
          
          
        } else if (date_data.leave_type_string === "LOP") {
          no_of_lop += 1
         
        }
        
        else if (day_data[date_data.entry_date] = date_data.entry_hours) {
          total_hour += parseInt(date_data.entry_hours)
        }

        if (day_data[date_data.entry_date] = date_data.entry_hours ) {
          total += 1;
        }
      })

      total_no_of_leaves = no_of_cl + no_of_el + no_of_lop + no_of_ol;
  
      total_days_of_present =    total+no_of_el+no_of_cl+no_of_ol;
      
      total_days_of_present = Math.floor(total_days_of_present)

      return {
        id: d.employee_id,
        username: d.username,
        work_zone: d.work_zone,
        ...day_data,
        ...leave_string_data,
        ...leave_type_string_data,
        ...entry_hour,
        total_hour,
        no_of_cl,
        no_of_el,
        no_of_lop,
        no_of_ol,
        total_no_of_leaves,
        total_days_of_present,
        leaveEntryHour,
      }
    })
  }, [sheet])

  return (
    <>
      <Grid sx={{ mt: 2 }}
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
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
        </LocalizationProvider>&nbsp;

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

      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <Box
          sx={{
            height: 750,
            width: "90%",
            mt: 3,
          }}
        >
          <DataGrid
            rows={rows}
            columns={columns}
            headerHeight={90}
            pageSize={100}
            rowsPerPageOptions={[10]}
            minHeight={500}
            components={{ Toolbar: GridToolbar }}
            disableDensitySelector
          />
        </Box>
      </Grid>
    </>
  );
}
export default Consolidated;
