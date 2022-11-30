import React, { useState } from "react";
import { Button } from "primereact/button";
import { Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Card } from "primereact/card";
import Layout from "./hocs/Layout";
import FrontPageHeader from "./frontPageHeader";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Birthday from "../lmt/EmployeeSearch/Birthday";

const FrontPage = () => {
  const navigate = useNavigate();
  return (
    <div>
      <FrontPageHeader />
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          textAlign: "center",
          placeContent:"space-around",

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
        <Paper elevation={6} onClick={(_) => navigate("/crm")} sx={{ bgcolor: "primary.dark",color:"white", borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', }}>
          <Typography variant="h5">
            Customer Relationship Managment System
          </Typography>
        </Paper>
        <Paper elevation={6} onClick={() => navigate("/pmt/projecreate")} sx={{ bgcolor: "primary.dark",color:"white", borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', }}>
          <Typography variant="h5">Project Managment System</Typography>
        </Paper>
        <Paper elevation={6} onClick={() => navigate("/lmt/createLeaves")} sx={{ bgcolor: "primary.dark" ,color:"white", display: 'flex', borderRadius: 5, alignItems: 'center', justifyContent: 'center', }}>
          <Typography variant="h5">Leave Managment System</Typography>
        </Paper>
        <Paper
          elevation={9}
          onClick={() => navigate("/mt/consolidated")}
          sx={{ bgcolor: "primary.dark" ,color:"white", display: 'flex', borderRadius: 5, alignItems: 'center', justifyContent: 'center', }}
        >
          <Typography variant="h5">Miscellaneous Tools</Typography>
        </Paper>
      </Box>
      
    </div>
  );
};
export default FrontPage;
