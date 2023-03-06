import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import classes from "../../lmt/home/Home.module.css";

import HRDService from "./hrdservice";

const hrdservice = new HRDService();

function HRDiscussion() {
  const [hrdDetails, setHrddetails] = useState([]);

  const navigate = useNavigate();

  const getHRDList = () => {
    hrdservice
      .getHRDDetails()
      .then((res) => setHrddetails(res))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    getHRDList();
  }, []); //eslint-disable-line react-hooks/exhaustive-deps

  const handleView = (id) => {
    navigate(`/mt/details/` + id);
  };

  const style = {
    position: "relative",
    left: "1%",
    width: 200,
    bgcolor: "#20ad96",
    color: "white",
    border: "2px solid #000",
    boxShadow: 24,
  };

  const data = hrdDetails.map((values, index) => {
    return {
      ...values,
      SL_NO: index + 1,
    };
  });

  const columns = [
    {
      field: "SL_NO",
      width: 170,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: () => (
        <strong className={classes.tablehead}>{"Serial No"}</strong>
      ),
    },
    {
      field: "employee_name",
      width: 210,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: () => (
        <strong className={classes.tablehead}>{"Employee Name"}</strong>
      ),
    },
    {
      field: "employee_id",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: () => (
        <strong className={classes.tablehead}>{"Employee Id"}</strong>
      ),
    },
    {
      field: "discussion_topic",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: () => (
        <strong className={classes.tablehead}>{"Discussion Topic"}</strong>
      ),
    },
    {
      field: "created_on",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: () => (
        <strong className={classes.tablehead}>{"Created On"}</strong>
      ),
      renderCell: (parms) => {
        const moment = require("moment");
        let date = parms.row.created_on;
        let formateDate = moment(date).format("DD-MM-YYYY");
        if (parms) {
          return formateDate;
        }
      },
    },

    {
      field: "created_by_name",
      width: 210,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: () => (
        <strong className={classes.tablehead}>{"Created By"}</strong>
      ),
    },
    {
      field: "id",
      width: 170,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: () => (
        <strong className={classes.tablehead}>{"View"}</strong>
      ),
      renderCell: (cellvalues) => {
        const id = cellvalues.row.id;
        return (
          <Button
            onClick={() => handleView(id)}
            sx={style}
            variant="contained"
            color="success"
          >
            View
          </Button>
        );
      },
    },
  ];

  return (
    <>
      <Grid 
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
        paddingTop={5}
        paddingBottom={5}
      >
        <Button sx={{mt:8}}
          variant="contained"
          onClick={(_) => {
            navigate(`/mt/add-hrd`);
          }}
        >
          Add Discussions
        </Button>
      </Grid>
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <Box
          sx={{
            height: 667,
            width: "71%",

            top: "60px",
            "& .super-app-theme--header": {
              backgroundColor: "#20ad96",
            },
          }}
        >
          <DataGrid
            rows={data}
            columns={columns}
            pageSize={10}
            rowsPerPageOptions={[10]}
            components={{ Toolbar: GridToolbar }}
            disableColumnSelector
            disableDensitySelector
          />
        </Box>
      </Grid>
    </>
  );
}

export default HRDiscussion;
