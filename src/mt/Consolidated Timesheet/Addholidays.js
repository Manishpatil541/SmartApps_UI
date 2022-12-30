import React, { useCallback, useEffect } from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import { Card, Select, TextField, Typography } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useState } from "react";
import Button from "@mui/material/Button";
import HRService from "./consolidatedservice";
import moment from "moment";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { connect } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import Grid from "@mui/material/Grid";

const addholidayservice = new HRService();
function Addholiday({ user }) {
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [profileDetail, setProfileDetail] = useState({});

  const getProfile = useCallback(() => {
    if (user) {
      addholidayservice
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  let userRole = profileDetail.role;

  useEffect(() => {
    getProfile();
  }, [getProfile]);

  function getList() {
    addholidayservice
      .getHolidayDetails("api/holiday/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }
  React.useEffect(() => {
    getList();
  }, []);

  const formik = useFormik({
    initialValues: {
      fromDate: null,
      location: "",
      holiday: "",
    },
    onSubmit: (values) => {
      console.log(values);
    },
    validationSchema: Yup.object({
      fromDate: Yup.string().required("From Date is required").nullable(true),
      location: Yup.string().required("Location is required"),
      holiday: Yup.string()
        .max(15, "must be 15 characters")
        .required("holiday is required"),
    }),
  });
  let newDate = moment(formik.values.fromDate).format("YYYY-MM-DD");

  const [options, setOptions] = useState({
    location: { choices: [] },
  });

  const onSubmitHandle = () => {
    formik.handleSubmit();
    console.log(formik.touched);
    const data = {
      date: newDate,
      holiday: formik.values.holiday,
      location: formik.values.location ? formik.values.location : 0,
      // comment: comment,
    };

    addholidayservice
      .postHolidayDetails(data)
      .then((_) => {
        getList();
        formik.resetForm();
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const getOptions = () => {
    addholidayservice
      .getHolidayOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  const deleteHoliday = (id) => {
    addholidayservice
      .deleteHolidays(id)
      .then(() => getList())
      .catch((err) => console.error(err));
  };

  React.useEffect(() => {
    getOptions();
    deleteHoliday();
  }, []);

  return (
    <div>
      {userRole === "CEO" || userRole === "HR Admin" || userRole === "Admin" ? (
        <Card
          sx={{
            boxShadow: "5px 10px 18px #888888",
            width: "40%",
            my: 1,
            mx: "auto",
            p: 2,
            mt: 2,
          }}
        >
          <Box
            component="form"
            sx={{
              "& > :not(style)": {
                m: 0,
                width: "96%",
                marginLeft: "1ch",
                marginTop: "1ch",
              },
            }}
          >
            <Grid
              container
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              <Chip
                label="Add holidays"
                variant="outlined"
                style={{
                  width: "340px",
                  fontSize: "20px",
                  fontWeight: "600",
                }}
              />
            </Grid>

            <Typography>From Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="fromDate"
                label="Form Date"
                value={formik.values.fromDate}
                onChange={(value) =>
                  formik.handleChange({
                    target: { name: "fromDate", value: value },
                  })
                }
                onBlur={formik.handleBlur}
                renderInput={(params) => <TextField size="small" {...params} />}
                required
              />
            </LocalizationProvider>
            {formik.touched.fromDate && formik.errors.fromDate ? (
              <p style={{ color: "red" }}>{formik.errors.fromDate}</p>
            ) : null}

            <TextField
              label="holiday"
              name="holiday"
              value={formik.values.holiday}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.holiday && formik.errors.holiday ? (
              <p style={{ color: "red" }}>{formik.errors.holiday}</p>
            ) : null}

            <Typography>Location</Typography>
            <Select
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              name="location"
              label="Location"
              value={formik.values.location}
              onChange={formik.handleChange}
              required
            >
              {options.location.choices.map((name) => (
                <MenuItem key={name.value} value={name.value}>
                  {name.display_name}
                </MenuItem>
              ))}
            </Select>
            {formik.touched.location && formik.errors.location ? (
              <p style={{ color: "red" }}>{formik.errors.location}</p>
            ) : null}

            <div>
              <Grid
                container
                direction="row"
                justifyContent="center"
                alignItems="center"
              >
                <Button
                  variant="outlined"
                  onClick={onSubmitHandle}
                  sx={{
                    backgroundColor: "#20ad96",
                    color: "white",
                    mt: 1,
                  }}
                >
                  Add Holiday
                </Button>
              </Grid>
            </div>
          </Box>
        </Card>
      ) : (
        ""
      )}
      <Grid
        sx={{ my: 1, mx: "auto", mt: 4, boxShadow: "5px 10px 18px #888888" }}
        maxWidth={1000}
      >
        <TableContainer
          component={Paper}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Table sx={{ minWidth: 550 }} aria-label="simple table">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#eceff1" }}>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  S.NO
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Holiday Name
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Date
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Location
                </TableCell>
                {userRole === "CEO" ||
                userRole === "HR Admin" ||
                userRole === "Admin" ? (
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                  >
                    Select
                  </TableCell>
                ) : (
                  ""
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {Leavedetails.map((Leavedetail, index) => {
                return (
                  <TableRow>
                    <TableCell align="center">{index + 1}</TableCell>
                    <TableCell align="center">{Leavedetail.holiday}</TableCell>
                    <TableCell align="center">{Leavedetail.date}</TableCell>
                    <TableCell align="center">{Leavedetail.location}</TableCell>
                    {userRole === "CEO" ||
                    userRole === "HR Admin" ||
                    userRole === "Admin" ? (
                      <TableCell align="center">
                        <Button
                          variant="outlined"
                          color="error"
                          onClick={() => deleteHoliday(Leavedetail.id)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    ) : (
                      ""
                    )}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </div>
  );
}
const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};
export default connect(mapStateToProps)(Addholiday);
