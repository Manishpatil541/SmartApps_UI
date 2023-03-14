import React, { useState, useEffect, useRef, useMemo } from "react";
import EmployeeSearchService from "./EmployeeSearchService";
import {
  Select,
  Typography,
  Box,
  TextField,
  IconButton,
  Autocomplete,
  Button,
  MenuItem,
  Card,
} from "@mui/material";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import classes from "./Employee.module.css";
import Grid from "@mui/material/Grid";
import BirthdayList from "./BirthdayList";

const EmployeeSearchservice = new EmployeeSearchService();
function EmpolyeeSearch() {
  const [searchField, setSearchField] = useState("");
  const [empolyeeSearch, setEmpolyeeSearch] = useState([]);

  useEffect(() => {
    getList();
  }, []);
  function getList() {
    EmployeeSearchservice.getEmplyeesearch()
      .then((res) => setEmpolyeeSearch(res))
      .catch((err) => console.error(err));
  }

  const names = empolyeeSearch.map((d) => {
    return d.username;
  });
  const result = empolyeeSearch.filter((user) => user.username === searchField);

  return (
    <>
      <Grid
        container
        direction="column"
        justifyContent="center"
        alignItems="center"
      >
        <Autocomplete
          disablePortal
          options={names}
          onChange={(event, value) => setSearchField(value)}
          sx={{ width: 300, position: "relative", top: "120px" }}
          renderInput={(params) => (
            <TextField
              autoFocus={true}
              {...params}
              label="Search "
              placeholder="Search"
            />
          )}
        />
        {searchField === "" ? (
          ""
        ) : (
          <div className={classes.cards}>
            {result.map((re) => {
              return (
                <>
                  {searchField === "" ? (
                    ""
                  ) : (
                    <>
                      <p style={{ display: "block", whiteSpace: "nowrap" }}>
                        Employee ID
                        <span
                          className={classes.content}
                          style={{ marginLeft: "200px", textAlign: "center" }}
                        >
                          {re.emp_id}
                        </span>{" "}
                      </p>
                      <p style={{ display: "block" }}>
                        Name{" "}
                        <span
                          className={classes.content}
                          style={{ marginLeft: "240px", textAlign: "center" }}
                        >
                          {re.username}
                        </span>{" "}
                      </p>
                      <p style={{ display: "block", whiteSpace: "nowrap" }}>
                        Blood Group
                        <span
                          className={classes.content}
                          style={{ marginLeft: "200px", textAlign: "center" }}
                        >
                          {re.blood_group}
                        </span>{" "}
                      </p>
                      <p style={{ display: "block", whiteSpace: "nowrap" }}>
                        {" "}
                        Reporting Manager
                        <span
                          className={classes.content}
                          style={{ marginLeft: "150px", textAlign: "center" }}
                        >
                          {re.reports_to_name}
                        </span>{" "}
                      </p>
                      <p style={{ display: "block", whiteSpace: "nowrap" }}>
                        Location
                        <span
                          className={classes.content}
                          style={{ marginLeft: "230px", textAlign: "center" }}
                        >
                          {"India"}
                        </span>{" "}
                      </p>
                      <p style={{ display: "block", whiteSpace: "nowrap" }}>
                        Employee Email
                        <span
                          className={classes.content}
                          style={{ marginLeft: "170px", textAlign: "center" }}
                        >
                          {re.email}
                        </span>{" "}
                      </p>
                      <p style={{ display: "block", whiteSpace: "nowrap" }}>
                        Contact No{" "}
                        <span
                          className={classes.content}
                          style={{ marginLeft: "200px", textAlign: "center" }}
                        >
                          {re.mobile_phone}
                        </span>{" "}
                      </p>{" "}
                    </>
                  )}
                  <img
                    className={classes.img}
                    src={re.avatar}
                    style={{
                      position: "relative",
                      left: "500px",
                      bottom: "260px",
                    }}
                    width="120"
                    height="120"
                  />
                </>
              );
            })}
          </div>
        )}
      </Grid>
      
    </>
  );
}
export default EmpolyeeSearch;
