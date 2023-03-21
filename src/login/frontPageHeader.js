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
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Images from "./carousel";
import { Alert, Box, Card } from "@mui/material";
import Paper from '@mui/material/Paper';
import Avatar from '@mui/material/Avatar';
import NewHeader from "./NewHeader";
import Navbar from "./NewHeader";
import LeaveService from "../lmt/leaves/leaveservice";

const policyservice = new PolicyService();
const FrontpageServicess = new FrontpageService();
const leaveService = new LeaveService();
function Header({ logout, isAuthenticated, user }) {
  const navigate = useNavigate();
  const [birthdaydate, setBirthdayDate] = useState([]);
  const [anniversary, setAnniversary] = useState([]);
  const [newJoinee, setNewJoinee] = useState([]);
  const [mleavedetails, setMLeavedetails] = useState([]);
  const [profileDetails, setProfileDetails] = useState([]);

  useEffect(() => {
    FrontpageServicess.getAnniversary("/api/anniversary/")
      .then((res) => setAnniversary(res))
      .catch((err) => console.log(err));
  }, []);


  useEffect(() => {
    user &&
      leaveService
        .getProfileDetails(`api/profile/`)
        .then((res) => setProfileDetails(res))
        .catch((err) => console.error(err));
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

  const a = profileDetails.filter((d) => d.username);
  const id = a.map((d) => {
    return d.id;
  });
  function getList() {
    user &&
      leaveService
        .getmanagerleaves(
          `api/leave_application/leave-history/?&employee_name=${id}`
        )
        .then((res) => setMLeavedetails(res))
        .catch((err) => console.error(err));


  }
  useEffect(() => {
    getList();
  }, []);

  let dates = new Date()
  dates = dates.getFullYear();

  let name, birday, anniv;
  name = newJoinee.length > 0;
  birday = birthdaydate.length > 0;
  anniv = anniversary.length > 0;

  let userRole = user ? user.role : "";
  let userAvatar = user ? user.avatar : "";
  let count = 0;
  // const total = mleavedetails.map((d) => {
  //   if (d.leave_status === "Requested") {
  //     count++;
  //   }
  // })

 
  

//  useEffect(()=>{
//   mleavedetails.map((d) => {
//     if (d.leave_status === "Requested") {
//       count++;
//     }
//   })
//  },[ ])
  console.log(count, 'adfd')
  return (
    <>
      <Navbar />
      <SwipeableTextMobileStepper />

      {/* <div className="div1">
        <div class="containers" style={{ position: "relative", left: "360px", top: "20px", opacity: 1 }}>
          <div class="box box2" style={{ backgroundImage: `url(${electronics})` }}>
            <p style={{ color: "white", position: "relative", top: "60px", left: "60px", fontSize: "20px" }}><b> Welcome to Smart Enovations</b></p>
            <p style={{ color: "white", position: "relative", top: "60px", left: "60px", fontSize: "20px" }}><b> Smart Enovations is an ISO 9001:2015 certified engineering solutions and services organisation working in the <br />
              field of product design and validation and information technology. The organisation is founded by the  <br />
              technocrats having considerable experience in design and development of components and systems for various  <br />
              high tech applications. </b></p>

          </div>
        </div>
      </div> */}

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

        <a href="http://magazines.insightssuccess.in/The-10-Most-Creative-ceos-To-Watch-in-2019-February2019/#page=33" className="Stories">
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
                            <Typography component="div" variant="h5" sx={{ fontFamily: 'inherit', position: 'relative', left: '55px' }}>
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
                            <Typography component="div" variant="h5" sx={{ fontFamily: 'inherit', position: 'relative', left: '55px' }}>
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
                          <Typography component="div" variant="h5" sx={{ fontFamily: 'inherit', fontSize: '21px', position: 'relative', left: '45px' }}>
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

      {/* {userRole === "HR Admin" || userRole === "Admin" || userRole === "CEO"  ||userRole === "Program Manager" || userRole === "Technical Manager" ?
         count >= 1 && <Alert severity="error" sx={{ width: "400px", fontSize: "18px" }}>{` Number of Leaves requested pending ${count}`}
        </Alert>
       :""} */}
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



