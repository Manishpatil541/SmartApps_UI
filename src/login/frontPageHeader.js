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
import { Chip, Tooltip, Card } from "@mui/material";
import FrontpageService from "./frontpageservice";
import Carousel, { CarouselItem } from "./carousel";
import logo1 from '../assets/logo.png'
import electronics from '../assets/electronics.png'
import SwipeableTextMobileStepper from "./FrontpageCarousel";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Bonde_Sir from "../assets/Bonde_Sir.jpg";
import Ravi from "../assets/Ravi.jpg";
import Reddy from "../assets/reddy.jpg";
import silicon from "../assets/silicon_review.jpg";
import insight from "../assets/innsight.jpg";
import content from "../assets/contents(2).jpg";
import { DateRangeSharp } from "@mui/icons-material";


const policyservice = new PolicyService();
const FrontpageServicess = new FrontpageService();
function Header({ logout, isAuthenticated, user }) {
  const navigate = useNavigate();
  const [birthdaydate, setBirthdayDate] = useState([]);
  const [index1, setIndex] = React.useState(0);
  const [anniversary, setAnniversary] = useState([]);
  const [isHovered, setIsHovered] = useState(false);
  const [newJoinee, setNewJoinee] = useState([])

  let dates = new Date()
  dates = dates.getFullYear();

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

  let names = birthdaydate.map((data) => {
    return data.username;
  })


  return (
    <>
 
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
          <img src={userAvatar} onClick={() => logout()} style={{ position: "relative", left: "200px", bottom: "10px", cursor: "pointer", height: "50px", width: "120px" }} />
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
      <br /><br />
      <h2
        style={{
          textAlign: "center",
          backgroundColor: "rgb(242 81 22)",
          color: "white",
          marginLeft:"20px",
          marginRight:"20px"
        }}
      >
        Meet Our Team
      </h2>
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <div>
          <div class="flip-card">
            <div class="flip-card-inner">
              <div class="flip-card-front">
                <img
                  style={{ borderRadius: "50%" }}
                  src={Bonde_Sir}
                  alt="Not Found"
                  width="200px"
                  height="200px"
                />
                <h3>DR DILIP.H BONDE</h3>
                <p>DIRECTOR</p>
              </div>
              <div class="flip-card-back">
                <p>
                  Former Project Director at ISRO. Has over 35 years of
                  experience in Dept of Space with specialization in the areas
                  of Aero Structural Design. Co-Founder of Plexion Technologies
                  and Head of Engineering division of DSQ Software Ltd. He is a
                  visionary who attributes his success to the teamwork,
                  entrepreneurial skills and the aptitude to leverage the
                  opportunities in the industry. Is passionate about innovations
                  in Engineering.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div class="flip-card">
            <div class="flip-card-inner">
              <div class="flip-card-front">
                <img
                  style={{ borderRadius: "50%" }}
                  src={Ravi}
                  alt="Not Found"
                  width="200px"
                  height="200px"
                />
                <h3>MR.RAVI VENU GOPAL</h3>
                <p>CEO</p>
              </div>
              <div class="flip-card-back">
                <p>
                  Former Project Director at ISRO. Has over 35 years of
                  experience in Dept of Space with specialization in the areas
                  of Aero Structural Design. Co-Founder of Plexion Technologies
                  and Head of Engineering division of DSQ Software Ltd. He is a
                  visionary who attributes his success to the teamwork,
                  entrepreneurial skills and the aptitude to leverage the
                  opportunities in the industry. Is passionate about innovations
                  in Engineering.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div class="flip-card">
            <div class="flip-card-inner">
              <div class="flip-card-front">
                <img
                  style={{ borderRadius: "50%" }}
                  src={Reddy}
                  alt="Not Found"
                  width="200px"
                  height="200px"
                />
                <h3>DR. C. V. R. REDDY</h3>
                <p>DIRECTOR</p>
              </div>
              <div class="flip-card-back">
                <p>
                  Former Project Director at ISRO. Has over 35 years of
                  experience in Dept of Space with specialization in the areas
                  of Aero Structural Design. Co-Founder of Plexion Technologies
                  and Head of Engineering division of DSQ Software Ltd. He is a
                  visionary who attributes his success to the teamwork,
                  entrepreneurial skills and the aptitude to leverage the
                  opportunities in the industry. Is passionate about innovations
                  in Engineering.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Grid>
      <h2
        style={{
          textAlign: "center",
          backgroundColor: "rgb(242 81 22)",
          color: "white",
          marginLeft:"20px",
          marginRight:"20px"
        }}
      >
        Our Success Stories
      </h2>
      <Grid
        container
        direction="row"
        justifyContent="space-evenly"
        alignItems="center"
      >

        <a href="https://thesiliconreview.net/2019/profile/harnessing-cutting-edge-innovation-to-deliver-market">
          <img src={silicon} alt="silicon" height="300px" width="300px" />
        </a>

        <a href="https://www.insightssuccess.in/ravi-venugopal-gunti-passionate-technocrat/">
          <img src={insight} alt="innsight" height="300px" width="300px" />
        </a>

        <a href="http://magazines.insightssuccess.in/The-10-Most-Creative-ceos-To-Watch-in-2019-February2019/#page=33">
          <img src={content} alt="content" height="300px" width="300px" />
        </a>

      </Grid>

      {/* {names.map((name, i) => {
        return (<>




          <marquee direction="right"     >

            
            <span style={{ color: "black" }}>{` Happy Birthday ${name} `} </span>
          </marquee>




        </>


        )
      })} */}
      <marquee direction="up">
        {names.length > 0 && <span style={{ color: "black" }}>{` Happy Birthday  To ${names[0]} `} </span>}<br />
        {names.length > 0 && <span style={{ color: "black" }}>{` Happy Birthday  To ${names[1]} `} </span>}<br />
        {names.length > 0 && <span style={{ color: "black" }}>{` Happy Birthday  To ${names[2]} `} </span>}
      </marquee>

      <div style={{ border: "1px solid black", backgroundColor: "rgb(3,76,140)", marginTop: "20px" }}>
        <p style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>Designed and Developed by<span style={{color:"rgb(242, 81, 22)" ,position:"relative",left:"8px"}}>Smart Enovations</span> <span style={{ position:"relative",left:"14px"}}>| ©  {dates}</span>     </p>
      </div>

    </ >
  );
}

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(Header);
