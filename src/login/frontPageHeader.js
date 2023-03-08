import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import { logout } from "./actions/auth";
import "./frontPageHeader.css";
import PolicyService from "../mt/policy/policyservice";
import Grid from "@mui/material/Grid";
import FrontpageService from "./frontpageservice";
import logo1 from '../assets/logo.png'
import electronics from '../assets/electronics.png'
import SwipeableTextMobileStepper from "./FrontpageCarousel";
import Bonde_Sir from "../assets/Bonde_Sir.jpg";
import Ravi from "../assets/Ravi.jpg";
import Reddy from "../assets/reddy.jpg";
import silicon from "../assets/silicon_review.jpg";
import insight from "../assets/innsight.jpg";
import content from "../assets/contents(2).jpg";
import Typography from "@mui/material/Typography";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import SwipeableViews from "react-swipeable-views";
import { autoPlay } from "react-swipeable-views-utils";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import IconButton from "@mui/material/IconButton";
import SkipPreviousIcon from "@mui/icons-material/SkipPrevious";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import SkipNextIcon from "@mui/icons-material/SkipNext";
import Images from "./carousel";
import { Box, Card } from "@mui/material";
import Paper from '@mui/material/Paper';

const policyservice = new PolicyService();
const FrontpageServicess = new FrontpageService();
function Header({ logout, isAuthenticated, user }) {
  const navigate = useNavigate();
  const [birthdaydate, setBirthdayDate] = useState([]);
  const [anniversary, setAnniversary] = useState([]);
  const [isHovered, setIsHovered] = useState(false);
  const [newJoinee, setNewJoinee] = useState([]);
  const marqueeRef = useRef(null);
  const handleMouseOver = () => {
    setIsHovered(true);
    marqueeRef.current.stop();
  };

  const handleMouseOut = () => {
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

  let dates = new Date()
  dates = dates.getFullYear();

  let name, birday, anniv;
  name = newJoinee.length > 0;
  birday = birthdaydate.length > 0;
  anniv = anniversary.length > 0;

  let userRole = user ? user.role : "";
  let userAvatar = user ? user.avatar : "";


  return (
    <>
      <div className="main-nav">
        <ul>
          <li><img src={logo1} height="40" className="d-inline-block align-center" alt="SE_logo" /></li>
        </ul>

        <ul style={{ position: "fixed", left: "500px", top: "10px" }}>

          {userRole === "CEO" ||
            userRole === "BDE" ||
            userRole === "Admin" ||
            userRole === "HR Admin" ||
            userRole === "Finance" ||
            userRole === "Program Manager" ? (<> <li><a onClick={() => navigate("/crm/")} style={{ color: "black" }} className="dropbtn">Customer Realtionship Management System</a></li>
              <li><a onClick={() => navigate("/pmt/projecreate")} style={{ color: "black" }} >Project  Management System</a></li>
              <li><a onClick={() => navigate("/lmt/createLeaves")} style={{ color: "black" }}>Leave Management System</a></li>
              <li><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Miscellaneous Tools</a></li>
            </>) : ""}
          {userRole === "Technical Manager" ? (<>
            <li style={{ position: "relative", left: "140px" }}><a onClick={() => navigate("/pmt/projecreate")} style={{ color: "black" }} >Project  Management System</a></li>
            <li style={{ position: "relative", left: "140px" }}><a onClick={() => navigate("/lmt/createLeaves")} style={{ color: "black" }}>Leave Management System</a></li>
            <li style={{ position: "relative", left: "140px" }}><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Miscellaneous Tools</a></li>
          </>) : ""}
          {userRole === "Employee" && (<><li style={{ position: "relative", left: "240px" }} ><a onClick={() => navigate("/lmt/createLeaves")} style={{ color: "black" }}>Leave Management System</a></li>
            <li style={{ position: "relative", left: "240px" }}> <a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Miscellaneous Tools</a></li></>)}

        </ul>
        <div class="dropdown1" style={{ position: "fixed", left: "1640px", top: "10px" }}>
          <img class="dropbtn1Image" src={userAvatar} style={{ position: "relative", left: " 40px", bottom: "16px", cursor: "pointer", height: "80px", width:"90px", borderRadius: "50%" }} />

          <div class="dropdown1-content1">
            <a onClick={() => navigate("/user-profile/*")}>Profile</a>
            <a onClick={() => navigate("/change_password")}>Change Password</a>
            <a onClick={() => navigate(logout())}>Logout</a>

          </div>
        </div>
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
          marginLeft: "20px",
          marginRight: "20px"
        }}
      >
        Meet Our Team
      </h2>
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      // sx={{backgroundColor:"#e0f7fa"}}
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
          marginLeft: "20px",
          marginRight: "20px"
        }}
      >
        Our Success Stories
      </h2>
      <Grid
        container
        direction="row"
        justifyContent="space-evenly"
        alignItems="center"
      // sx={{backgroundColor:"#e0f7fa"}}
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

      </Grid>
      <br />

      <Grid
        container
        direction="row"
        justifyContent="space-evenly"
        alignItems="center"
      // sx={{backgroundColor:"#e0f7fa"}}
      >
        {" "}
        {name || birday || anniv ?
          <Box
            sx={{
              "& > :not(style)": {
                m: 2,
                width: 500,
                height: 300,
                // backgroundColor:'#F9F9F9',
                // boxShadow:'2px 2px 2px 2px'
              },
            }}
          >
            <Card component={Paper}>
              <h3 style={{ textAlign: 'center', backgroundColor: "rgb(242 81 22)", color: 'white' }}>Notifications</h3>
              <marquee
                direction="up"
                scrolldelay="200"
                // ref={marqueeRef}
                // onMouseEnter={handleMouseOver}
                // onMouseOut={handleMouseOut}
                height="100%"
                style={{ textAlign: "center" }}
              >
                {birthdaydate.map((res, i) => {
                  return (
                    <>
                      <Card sx={{ display: "flex", margin: "12px", backgroundColor: '#fafafa' }}>
                        <Box sx={{ display: "flex", flexDirection: "column" }}>
                          <CardContent sx={{ flex: "1 0 auto" }}>
                            <Typography component="div" variant="h5" sx={{ fontFamily: 'inherit',position:'relative',left:'55px' }}>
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
                          sx={{ width: 115, ml: 20 }}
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
                      <Card sx={{ display: "flex", margin: "12px", backgroundColor: '#fafafa' }}>
                        <Box sx={{ display: "flex", flexDirection: "column" }}>
                          <CardContent sx={{ flex: "1 0 auto" }}>
                            <Typography component="div" variant="h5" sx={{ fontFamily: 'inherit',position:'relative',left:'55px' }}>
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
                          sx={{ width: 115, ml: 20 }}
                          image={join.avatar}
                          alt="Live from space album cover"
                        />
                      </Card>
                    </>
                  );
                })}

                {anniversary.map((person, i) => {
                  return <>
                    <Card sx={{ display: "flex", margin: "12px", backgroundColor: '#fafafa' }}>
                      <Box sx={{ display: "flex", flexDirection: "column" }}>
                        <CardContent sx={{ flex: "1 0 auto" }}>
                          <Typography component="div" variant="h5" sx={{ fontFamily: 'inherit', fontSize: '21px',position:'relative',left:'45px' }}>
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
                        sx={{ width: 115, ml: 12 }}
                        image={person.avatar}
                        alt="Live from space album cover"
                      />
                    </Card></>;
                })}
              </marquee>
            </Card>
          </Box>
          : ''}

        <Images />
      </Grid>
            
      <div style={{ backgroundColor: "rgb(3,76,140)", marginTop: "8px", padding: "1px" }}>
        <p style={{ textAlign: "center" }}>Designed and Developed by  <span style={{ color: "orange" }}>Smart Enovations </span> | © {dates}</p>
      </div>
    </>
  );
}

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(Header);



