import React, { useState, useEffect, useCallback, useRef } from "react";
import { Menubar } from "primereact/menubar";
import { Avatar } from "primereact/avatar";
import { Button } from "primereact/button";

import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { connect } from "react-redux";

import { logout } from "./actions/auth";
import "./frontPageHeader.css";

import axios from "../axiosInstance";
import logo from "../assets/smartenovations.png";
import PolicyService from "../mt/policy/policyservice";
import { styled } from "@mui/material/styles";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Newjoinees from "./newjoinees";
import imgs from "../assets/7.JPG";
import people from './data'
import { Chip, Tooltip } from "@mui/material";
import FrontpageService from "./frontpageservice";
import Carousel, { CarouselItem } from "./carousel";
import logo1 from '../assets/logo.png'
import electronics from '../assets/electronics.png'
import SwipeableTextMobileStepper from "./FrontpageCarousel";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const policyservice = new PolicyService();
const FrontpageServicess = new FrontpageService();
function Header({ logout, isAuthenticated, user }) {
  const navigate = useNavigate();
  const [birthdaydate, setBirthdayDate] = useState([]);
  const [index1, setIndex] = React.useState(0);
  const [anniversary, setAnniversary] = useState([]);
  const [isHovered, setIsHovered] = useState(false);
  const marqueeRef = useRef(null);
  const handleMouseEnter = () => {
    setIsHovered(true);
    marqueeRef.current.stop();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    marqueeRef.current.start();
  };

  useEffect(() => {
    FrontpageServicess.getAnniversary("/api/anniversary/")
      .then((res) => setAnniversary(res))
      .catch((err) => console.log(err));
  }, []);

  function getList() {
    policyservice
      .getbirthday(`/api/birthday/`)
      .then((res) => setBirthdayDate(res))
      .catch((err) => console.log(err));
  }
  useEffect(() => {
    getList();
  }, []);

  let userRole = user ? user.role : "";
  let userAvatar = user ? user.avatar : "";
  let items;
  if (
    userRole === "CEO" ||
    userRole === "BDE" ||
    userRole === "Admin" ||
    userRole === "HR Admin" ||
    userRole === "Finance" ||
    userRole === "Program Manager"
  ) {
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
        label: user ? (
          <Avatar image={user ? user.avatar : ""} shape="circle" />
        ) : (
          <Avatar
            icon="pi pi-user"
            style={{ backgroundColor: "#9c27b0", color: "#ffffff" }}
            shape="circle"
          />
        ),
        items: [

          {
            label: "Log Out",
            icon: "pi pi-power-off",
            command: () => logout(),
          },
        ],
      },
    ];
  } else if (
    userRole === "CEO" ||
    userRole === "Admin" ||
    userRole === "HR Admin" ||
    userRole === "Technical Manager" ||
    userRole === "Program Manager"
  ) {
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
        label: user ? (
          <Avatar image={user ? user.avatar : ""} shape="circle" />
        ) : (
          <Avatar
            icon="pi pi-user"
            style={{ backgroundColor: "#9c27b0", color: "#ffffff" }}
            shape="circle"
          />
        ),
        items: [

          {
            label: "Log Out",
            icon: "pi pi-power-off",
            command: () => logout(),
          },
        ],
      },
    ];
  } else {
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
        label: user ? (
          <Avatar image={user ? user.avatar : ""} shape="circle" />
        ) : (
          <Avatar
            icon="pi pi-user"
            style={{ backgroundColor: "#9c27b0", color: "#ffffff" }}
            shape="circle"
          />
        ),
        items: [

          {
            label: "Log Out",
            icon: "pi pi-power-off",
            command: () => logout(),
          },
        ],
      },
    ];
  }

  const start = (
    <>
      <div style={{ width: 400 }}>
        <img
          alt="logo"
          src={logo}
          height="40"
          width="70"
          id="header-logo"
          className="mr-2"
        ></img>
        <Link
          className="nav-bar-link"
          style={{ textDecoration: "none" }}
          to="/"
        >
          Smart Enovations
        </Link>
      </div>
    </>
  );

  return (
    <div style={{ width: "100%" }} >
      {/* <Menubar model={items} start={start} /> */}
      <div className="main-nav">
        <ul>
          <li><img src={logo1} height="40" className="d-inline-block align-center" alt="SE_logo" /></li>
        </ul>
        <ul style={{ position: "relative", left: "140px" }}>

          <li><a onClick={() => navigate("/crm/")} style={{ color: "black" }} className="dropbtn">Customer Realtionship Management System</a></li>
          <li><a onClick={() => navigate("/pmt/projecreate")} style={{ color: "black" }} >Project  Management System</a></li>
          <li><a onClick={() => navigate("/lmt/createLeaves")} style={{ color: "black" }}>Leave Management System</a></li>
          <li><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Miscellaneous Tools</a></li>

        </ul>
        <Tooltip title="Logout">
          <img src={userAvatar} onClick={() => logout()} style={{ position: "relative", left: "200px", bottom: "10px", cursor: "pointer", height:"50px" ,width:"120px"  }} />
        </Tooltip>
      </div>
      <SwipeableTextMobileStepper />

      <div class="containers" style={{ position: "relative", left: "360px", top: "20px", opacity: 1 }}>
        <div class="box box2" style={{ backgroundImage: `url(${electronics})` }}>
          <p style={{ color: "white", position: "relative", top: "60px", left: "60px", fontSize: "20px" }}><b> Welcome to Smart Enovations</b></p>
            <p style={{ color: "white", position: "relative", top: "60px", left: "60px", fontSize: "20px" }}><b> Smart Enovations is an ISO 9001:2015 certified engineering solutions and services organisation working in the <br />
            field of product design and validation and information technology. The organisation is founded by the  <br />
            technocrats having considerable experience in design and development of components and systems for various  <br />
            high tech applications. </b></p>

        </div>
      </div>
    </div>
  );
}

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(Header);