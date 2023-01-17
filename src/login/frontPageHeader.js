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
import Newjoinees from './newjoinees'
import imgs from '../assets/7.JPG'
import imgs1 from '../assets/8.JPG'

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
  useEffect(() => {
    change();
  }, [])
  let index = 0;
  function change() {

    let x = document.getElementsByClassName("slides");
    for (let i = 0; i < x.length; i++) {
      x[i].style.display = "none";
    }
    index++;
    if (index > x.length) {
      index = 1;
    }
    x[index - 1].style.display = "block";
    setTimeout(change, 4000);
  }
  return (
    <div style={{ width: "100%" }} className="nav-bar"   >
      <Menubar model={items} start={start} />
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
      <div className="page">

        <img className="slides" src={imgs1} width='1500px' height='500px'  />
        <img className="slides" src={imgs} width='1500px' height='500px' />
      </div>
      </Grid>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          '& > :not(style)': {
            m: 2,
            width: 758,
            height: 268,
          },
        }}
      >
        <Paper elevation={3} sx={{ overflowY: 'scroll',backgroundColor:'#eeeeee' }}>
        <h3 style={{ textAlign: 'center',backgroundColor:'#64B7E9' }}>Birthday</h3>
          <div>
            {birthdaydate.length === 0 && <p>no birthday dates</p>}
            {birthdaydate.map((birday) => {
              return (
                <>

                  <div class="flip-card">
                    <div class="flip-card-inner">
                      <div class="flip-card-front">
                        <img src={birday.avatar} alt=""  width="100px" height="100px"/>
                        <p>{birday.username}</p>
                      </div>
                      <div class="flip-card-back">
                        <p>I hope your special day will bring you lots of happiness, love, and fun. You deserve them a lot. Enjoy!</p>
                      

                      </div>
                    </div>
                    
                  </div>
                 

                  <hr />
                </>
              )
            })}
          </div>
        </Paper>
        <Paper sx={{ overflowY: 'scroll',backgroundColor:'#eeeeee' }} elevation={3} >
          <h3 style={{ textAlign: 'center',backgroundColor:'#64B7E9' }}>New Joinees </h3>
          <Newjoinees />
        </Paper>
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
