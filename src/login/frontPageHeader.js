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
import people from "./data";
import { Card, Chip } from "@mui/material";
import FrontpageService from "./frontpageservice";
import Carousel, { CarouselItem } from "./carousel";
import Bonde_Sir from "../assets/Bonde_Sir.jpg";
import Ravi from "../assets/Ravi.jpg";
import Reddy from "../assets/reddy.jpg";
import silicon from "../assets/silicon_review.jpg";
import insight from "../assets/innsight.jpg";
import content from "../assets/contents(2).jpg";
import { useTheme } from "@mui/material/styles";
import MobileStepper from "@mui/material/MobileStepper";
import Typography from "@mui/material/Typography";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import SwipeableViews from "react-swipeable-views";
import { autoPlay } from "react-swipeable-views-utils";
import SwipeableTextMobileStepper from "./carousel";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import IconButton from "@mui/material/IconButton";
import SkipPreviousIcon from "@mui/icons-material/SkipPrevious";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import SkipNextIcon from "@mui/icons-material/SkipNext";

const policyservice = new PolicyService();
const FrontpageServicess = new FrontpageService();
function Header({ logout, isAuthenticated, user }) {
  const navigate = useNavigate();
  const [birthdaydate, setBirthdayDate] = useState([]);
  const [index1, setIndex] = React.useState(0);
  const [anniversary, setAnniversary] = useState([]);
  const [isHovered, setIsHovered] = useState(false);
  const [newJoinee, setNewJoinee] = useState([]);
  const marqueeRef = useRef(null);
  const handleMouseEnter = () => {
    setIsHovered(true);
    marqueeRef.current.stop();
  };

  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: "center",
    color: theme.palette.text.secondary,
  }));
  const theme = useTheme();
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

  const getNewJoinee = () => {
    policyservice
      .getNewEmployees(`/api/new_hires/`)
      .then((res) => setNewJoinee(res))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getNewJoinee();
  }, []);

  let userRole = user ? user.role : "";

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

  let joinees, birday, result;
  joinees = newJoinee.map((value) => {
    return {
      ...value,
    };
  });

  birday = birthdaydate.map((d) => {
    return {
      ...d,
      name: d.username,
    };
  });

  result = [...joinees, ...birday];
  console.log("result", result);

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
    <div style={{ width: "100%" }} className="nav-bar">
      <Menubar model={items} start={start} />
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <div className="page">
          {/* <img className="slides" src={imgs1} width="1500px" height="500px" /> */}
          <img className="slides" src={imgs} width="1500px" height="500px" />
        </div>
      </Grid>
      <br />

      <h2
        style={{
          textAlign: "center",
          backgroundColor: "rgb(242 81 22)",
          color: "white",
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
        {/* <div style={{margin:'25px'}}>  */}
        <a href="https://thesiliconreview.net/2019/profile/harnessing-cutting-edge-innovation-to-deliver-market">
          <img src={silicon} alt="silicon" height="300px" width="300px" />
        </a>

        <a href="https://www.insightssuccess.in/ravi-venugopal-gunti-passionate-technocrat/">
          <img src={insight} alt="innsight" height="300px" width="300px" />
        </a>

        <a href="http://magazines.insightssuccess.in/The-10-Most-Creative-ceos-To-Watch-in-2019-February2019/#page=33">
          <img src={content} alt="content" height="300px" width="300px" />
        </a>
        {/* </div> */}
      </Grid>
      <br />

      {/* <Grid container spacing={2}> */}
      {/* <Grid item xs={8}> */}

      <Grid
        container
        direction="row"
        justifyContent="space-evenly"
        alignItems="center"
      >
        {" "}
        {birthdaydate.length > 0 && (
          <Box
            sx={{
              "& > :not(style)": {
                m: 2,
                width: 400,
                height: 300,
              },
            }}
          >
            <Card sx={{}} >
              <marquee
                direction="up"
                scrolldelay="200"
                onmouseover="this.stop()" 
                onmouseout="this.start()"
                height="100%"
                style={{ textAlign: "center" }}
              >
                {birthdaydate.map((res, i) => {
                  return (
                    <>
                      <Card sx={{ display: "flex", margin:"12px",backgroundColor:'#fafafa'  }}>
                        <Box sx={{ display: "flex", flexDirection: "column" }}>
                          <CardContent sx={{ flex: "1 0 auto" }}>
                            <Typography component="div" variant="h5" sx={{fontFamily:'inherit'}}>
                              Happy birthday <br />
                              {res.username} 🎂
                            </Typography>
                          </CardContent>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              pl: 1,
                              pb: 1,
                            }}
                          ></Box>
                        </Box>
                        <CardMedia
                          component="img"
                          sx={{ width: 115 }}
                          image={res.avatar}
                          alt="Live from space album cover"
                        />
                      </Card>
                    </>
                  );
                })}

                {newJoinee.map((join, i) => {
                  return (
                    <>
                      <Card sx={{ display: "flex", margin:"12px",backgroundColor:'#fafafa'   }}>
                        <Box sx={{ display: "flex", flexDirection: "column" }}>
                          <CardContent sx={{ flex: "1 0 auto" }}>
                            <Typography component="div" variant="h5" sx={{fontFamily:'inherit'}}>
                              Welcome to SE <br />
                              {join.username} 
                            </Typography>
                          </CardContent>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              pl: 1,
                              pb: 1,
                            }}
                          ></Box>
                        </Box>
                        <CardMedia
                          component="img"
                          sx={{ width: 115 }}
                          image={join.avatar}
                          alt="Live from space album cover"
                        />
                      </Card>
                    </>
                  );
                })}

                {anniversary.map((person, i) => {
                  return <>
                  <Card sx={{ display: "flex", margin:"12px",backgroundColor:'#fafafa'   }}>
                        <Box sx={{ display: "flex", flexDirection: "column" }}>
                          <CardContent sx={{ flex: "1 0 auto" }}>
                            <Typography component="div" variant="h5" sx={{fontFamily:'inherit',fontSize:'20px'}}>
                              Happy Work Anniversary <br />
                              {person.username} 
                            </Typography>
                          </CardContent>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              pl: 1,
                              pb: 1,
                            }}
                          ></Box>
                        </Box>
                        <CardMedia
                          component="img"
                          sx={{ width: 115 }}
                          image={person.avatar}
                          alt="Live from space album cover"
                        />
                      </Card></>;
                })}
              </marquee>
            </Card>
          </Box>
        )}
        {/* </Grid> */}
        {/* </Grid> */}
        <SwipeableTextMobileStepper />
      </Grid>
    </div>
  );
}

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(Header);
