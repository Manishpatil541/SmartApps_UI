import React, { useState, useEffect, useCallback } from "react";
import { Button } from "primereact/button";
import { Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Card } from "primereact/card";
import Layout from "./hocs/Layout";
import FrontPageHeader from "./frontPageHeader";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Birthday from "../lmt/EmployeeSearch/Birthday";
import PolicyService from "../mt/policy/policyservice.js";
import { connect } from "react-redux";

const policyservice = new PolicyService();

const FrontPage = ({ user }) => {
  const [profileDetail, setProfileDetail] = useState({});
  const navigate = useNavigate();

  const getProfile = useCallback(() => {
    if (user) {
      policyservice
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  useEffect(() => {
    getProfile();
  }, [getProfile]);

  let userRole = profileDetail.role;
  let userGroup = profileDetail.group

  return (
    <div>
      <FrontPageHeader />
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          textAlign: "center",
          placeContent: "space-around",

          "& > :not(style)": {
            m: 1,
            width: 200,
            height: 200,
            margin: 7,
          },
          customBorder: {
            border: `3px solid red`,
          },
        }}
      >
        {userRole === "CEO" || userRole === "BDE" || userRole === "Admin" || userRole === "HR Admin"
          || userRole === "Finance" || userRole === "Program Manager" ? (

          <Paper
            elevation={6}
            onClick={(_) => navigate("/crm/")}
            sx={{
              bgcolor: "primary.dark",
              color: "white",
              borderRadius: 5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography variant="h5">
              Customer Relationship Managment System
            </Typography>
          </Paper>
        ) : null}
        {userRole === "CEO" || userRole === "Admin" || userRole === "HR Admin"
          || userRole === "Technical Manager" || userRole === "Program Manager" ? (
          <Paper
            elevation={6}
            onClick={() => navigate("/pmt/projecreate")}
            sx={{
              bgcolor: "primary.dark",
              color: "white",
              borderRadius: 5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography variant="h5">Project Managment System</Typography>
          </Paper>
        ) : null}
        <Paper
          elevation={6}
          onClick={() => navigate("/lmt/createLeaves")}
          sx={{
            bgcolor: "primary.dark",
            color: "white",
            display: "flex",
            borderRadius: 5,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography variant="h5">Leave Managment System</Typography>
        </Paper>
        <Paper
          elevation={9}
          onClick={() => navigate("/mt")}
          sx={{
            bgcolor: "primary.dark",
            color: "white",
            display: "flex",
            borderRadius: 5,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography variant="h5">Miscellaneous Tools</Typography>
        </Paper>
      </Box>

    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};
export default connect(mapStateToProps)(FrontPage);
