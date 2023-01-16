import React, { useState, useEffect, useCallback } from "react";
import { Menubar } from "primereact/menubar";
import { Avatar } from "primereact/avatar";
import { Button } from "primereact/button";

import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { connect } from "react-redux";

import { logout } from "./actions/auth";
import "./frontPageHeader.css"

import axios from "../axiosInstance";
import logo from "../assets/smartenovations.png";
import PolicyService from "../mt/policy/policyservice";
import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
// import { InputText } from "primereact/inputtext";

const policyservice = new PolicyService();
function Header({ logout, isAuthenticated, user }) {
  const navigate = useNavigate();
  const [profileImage, setProfileImage] = useState(null);
  const [profileDetail, setProfileDetail] = useState({});
  const [birthdaydate, setBirthdayDate] = useState([]);

  useEffect(() => {
    if (user) {
      axios
        .get(`/api/profile/${user.id}/`)
        .then((res) => setProfileImage(res.data.avatar))
        .catch((err) => console.error(err));
    }
  }, [user]);

  const getProfile = useCallback(() => {
    if (user) {
      policyservice
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  function getList() {
    policyservice
      .getbirthday(`/api/birthday/`)
      .then(res => setBirthdayDate(res))
      .catch(err => console.log(err))
  }
  useEffect(() => {
    getList();
  }, [])

  useEffect(() => {
    getProfile();
  }, [getProfile]);

  console.log('birthdaydate', birthdaydate)

  let userRole = profileDetail.role;

  let items;
  if (userRole === "CEO" ||
    userRole === "BDE" ||
    userRole === "Admin" ||
    userRole === "HR Admin" ||
    userRole === "Finance" ||
    userRole === "Program Manager") {
    items = [
      {
        label: "Customer Relationship Management System",
        command: () => navigate("/crm/"),
      },
      {
        label: "Project Management System",
        command: () => navigate("/pmt/projecreate"),
      },
      {
        label: "Leave Management System",
        command: () => navigate("/lmt/createLeaves"),
      },
      {
        label: "Miscellaneous Tools",
        command: () => navigate("/mt/addholiday"),
      },

      {
        label: profileImage ? (
          <Avatar image={profileImage} shape="circle" />
        ) : (
          <Avatar
            icon="pi pi-user"
            style={{ backgroundColor: "#9c27b0", color: "#ffffff" }}
            shape="circle"
          />
        ),
        items: [

          {
            label: "Profile",
            icon: "pi pi-user",
            command: () => navigate("/user-profile/*"),
          },
          {
            label: "Change Password",
            icon: "pi pi-key",
            command: () => navigate("/change_password"),
          },
          {
            label: "Log Out",
            icon: "pi pi-power-off",
            command: () => logout(),
          },

        ],
      },

    ]
  }
  else if (userRole === "CEO" ||
    userRole === "Admin" ||
    userRole === "HR Admin" ||
    userRole === "Technical Manager" ||
    userRole === "Program Manager") {
    items = [
      {
        label: "Project Management System",
        command: () => navigate("/pmt/projecreate"),
      },
      {
        label: "Leave Management System",
        command: () => navigate("/lmt/createLeaves"),
      },
      {
        label: "Miscellaneous Tools",
        command: () => navigate("/mt/addholiday"),
      },
      {
        label: profileImage ? (
          <Avatar image={profileImage} shape="circle" />
        ) : (
          <Avatar
            icon="pi pi-user"
            style={{ backgroundColor: "#9c27b0", color: "#ffffff" }}
            shape="circle"
          />
        ),
        items: [

          {
            label: "Profile",
            icon: "pi pi-user",
            command: () => navigate("/user-profile/*"),
          },
          {
            label: "Change Password",
            icon: "pi pi-key",
            command: () => navigate("/change_password"),
          },
          {
            label: "Log Out",
            icon: "pi pi-power-off",
            command: () => logout(),
          },

        ],
      },
    ]
  }

  else {
    items = [
      {
        label: "Leave Management System",
        command: () => navigate("/lmt/createLeaves"),
      },
      {
        label: "Miscellaneous Tools",
        command: () => navigate("/mt/addholiday"),
      },

      {
        label: profileImage ? (
          <Avatar image={profileImage} shape="circle" />
        ) : (
          <Avatar
            icon="pi pi-user"
            style={{ backgroundColor: "#9c27b0", color: "#ffffff" }}
            shape="circle"
          />
        ),
        items: [

          {
            label: "Profile",
            icon: "pi pi-user",
            command: () => navigate("/user-profile/*"),
          },
          {
            label: "Change Password",
            icon: "pi pi-key",
            command: () => navigate("/change_password"),
          },
          {
            label: "Log Out",
            icon: "pi pi-power-off",
            command: () => logout(),
          },

        ],
      },
    ]
  }

  const start = (
    <>
      <div style={{ width: 400, }}>
        <img
          alt="logo"
          src={logo}
          height="40"
          width="70"
          id="header-logo"
          className="mr-2"
        ></img>
        <Link
          className="nav-bar-link" style={{ textDecoration: 'none' }} to="/">
          Smart Enovations
        </Link>

      </div>
    </>
  );


  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
  }));
 
  return (
    <div style={{ width: "100%" }} className="nav-bar"   >
      <Menubar model={items} start={start} />

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            width: 768,
            height: 458,
          },
        }}
      >
        <Paper elevation={3} sx={{ textAlign: 'center', overflowY: 'scroll', }}>
        
          <marquee direction="right">
          <h3>Today Birthday's</h3> 
            </marquee>
          <hr />
          <div>
            {birthdaydate.length === 0 && <p>no birthday dates</p>}
            {birthdaydate.map((birday) => {
              return (
                <>
                  <img src={birday.avatar} alt="" style={{}} />
                  <p style={{color:"green",fontSize:"20px"}}>{birday.username}</p>
                  <p>I hope your special day will bring you lots of happiness, love, and fun. You deserve them a lot. Enjoy!</p>
                  <p id="demo"></p>
                  <hr/>

                </>
              )
            })}
          </div>
        </Paper>
        <Paper elevation={3}>New Joinees</Paper>

        <Paper elevation={3}>Announcements</Paper>

        <Paper elevation={3}>Events</Paper>
      </Box>
    </div>
  );
}

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(Header);
