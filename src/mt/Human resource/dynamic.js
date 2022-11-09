import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import React, { useEffect, useState } from "react";
import { Box, Card, Typography, TextField, Button, Grid } from "@mui/material";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import HRService from "./hrservice";
import classes from "../../lmt/home/Home.module.css";
import moment from "moment";

const hrservice = new HRService();

const initial_values = {
  fromdate: null,
  todate: null,
};

export default function Dynamic() {
  const [formValues, setFormvalues] = useState(initial_values);
  const [sheets, setSheet] = useState([]);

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

  let new_data = new Map();

  for (let obj of sheets) {
    new_data.set(obj.employee_id, obj);
  }
  let out = [...new_data.values()];

  let hours;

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

  let uniqueID = [...new Set(sheets.map((id) => id.employee_id))];

  uniqueID = uniqueID.sort((a, b) => a - b);
  console.log(sheets);
  let hourss;
  const getName = (data) => {
    let found = sheets.find((d) => d.employee_id === data);
    if (found) {
      return found["employee_name"];
    }

    return "";
  };
 
  const getBranch = (data) => {
    let found = sheets.find((d) => d.employee_id === data);
    if (found) {
      sheets.map((d) => {
        if (d.entry_date === date &&  d.entry_date===date1 || d.employee_id === data) {
       
          hourss= d.entry_hour;
        }
      });
      return found["employee_branch"];
    }
    return "";
  };
  console.log("hourss",hourss );
  return (
    <div>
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
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: "#20ad96" }}>
            <TableRow>
              <TableCell align="center" className={classes.tableheads}>
                Employee Id
              </TableCell>
              <TableCell align="center" className={classes.tableheads}>
                Employee Name
              </TableCell>
              <TableCell align="center" className={classes.tableheads}>
                Employee Branch
              </TableCell>
              {b.map((k) => {
                return (
                  <TableCell align="center" sx={{ whiteSpace: "nowrap" }}>
                    {k}
                  </TableCell>
                );
              })}
              <TableCell align="center"></TableCell>
            </TableRow>
          </TableHead>
          <TableBody sx={{ direction: "desc" }}>
            {uniqueID.map((sheet) => {
              // let hours;
              // if (sheet.entry_date === b && sheet.employee_id) {
              //   hours = sheet.entry_hour;
              //   console.log( "hours",hours)
              // }
              return (
                <TableRow>
                  <TableCell align="center">{sheet}</TableCell>
                  <TableCell align="center">{getName(sheet)}</TableCell>
                  <TableCell align="center">{getBranch(sheet)}</TableCell>
                  <TableCell align="center">{hourss}</TableCell>
                  {/* <TableCell align="right">{sheet.protein}</TableCell> */}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
