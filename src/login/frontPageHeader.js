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
// import { InputText } from "primereact/inputtext";
import Newjoinees from "./newjoinees";
import imgs from "../assets/7.JPG";
import imgs1 from "../assets/8.JPG";
import people from "../lmt/EmployeeSearch/data";
import { Chip } from "@mui/material";
import FrontpageService from "./frontpageservice";

const policyservice = new PolicyService();
const FrontpageServicess = new FrontpageService();
function Header({ logout, isAuthenticated, user }) {
  const navigate = useNavigate();
  const [profileImage, setProfileImage] = useState(null);
  const [profileDetail, setProfileDetail] = useState({});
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
    if (user) {
      axios
        .get(`/api/profile/${user.id}/`)
        .then((res) => setProfileImage(res.data.avatar))
        .catch((err) => console.error(err));
    }
  }, [user]);

  useEffect(() => {
    FrontpageServicess.getAnniversary("/api/anniversary/")
      .then((res) => setAnniversary(res))
      .catch((err) => console.log(err));
  }, []);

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
      .then((res) => setBirthdayDate(res))
      .catch((err) => console.log(err));
  }
  useEffect(() => {
    getList();
  }, []);

  useEffect(() => {
    getProfile();
  }, [getProfile]);

  let userRole = profileDetail.role;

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

  useEffect(() => {
    change();
  }, []);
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
  const delay = 1500;

  useEffect(() => {
    setTimeout(
      () =>
        setIndex((prevIndex) =>
          prevIndex === people.length - 1 ? 0 : prevIndex + 1
        ),
      delay
    );

    return () => {};
  }, [index1]);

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
          <img className="slides" src={imgs1} width="1500px" height="500px" />
          <img className="slides" src={imgs} width="1500px" height="500px" />
        </div>
      </Grid>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          "& > :not(style)": {
            m: 2,
            width: 400,
            height: 268,
          },
        }}
      >
        <Paper sx={{ overflowY: "scroll", backgroundColor: "" }}>
          <h3 style={{ textAlign: "center", backgroundColor: "#64B7E9" }}>
            Birthday
          </h3>
          <div>
            {birthdaydate.length === 0 && (
              <p
                style={{
                  textAlign: "center",
                  color: "red",
                  fontSize: "20px",
                  marginTop: "30px",
                }}
              >
                No Birthday Dates For Today
              </p>
            )}
            {birthdaydate.map((birday) => {
              return (
                <>
                  <div class="flip-card">
                    <div class="flip-card-inner">
                      <div class="flip-card-front">
                        <img
                          src={birday.avatar}
                          alt=""
                          width="100px"
                          height="100px"
                        />
                        <p>{birday.username}</p>
                      </div>
                      <div class="flip-card-back">
                        <p>
                          I hope your special day will bring you lots of
                          happiness, love, and fun. You deserve them a lot.
                          Enjoy!
                        </p>
                      </div>
                    </div>
                  </div>
                  <hr />
                </>
              );
            })}
          </div>
        </Paper>
        <Paper sx={{ overflowY: "scroll", backgroundColor: "" }}>
          <h3 style={{ textAlign: "center", backgroundColor: "#64B7E9" }}>
            New Joinees{" "}
          </h3>
          <Newjoinees />
        </Paper>
        <Paper sx={{ overflowY: "scroll", backgroundColor: "#eeeeee" }}>
          <h3 style={{ textAlign: "center", backgroundColor: "#64B7E9" }}>
            Work Anniversary Wishes{" "}
          </h3>
          <Grid
            containerdirection="row"
            justifyContent="center"
            alignItems="center"
          >
            {anniversary.map((person, index) => (
              <>
                <marquee
                  direction="up"
                  ref={marqueeRef}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  scrollamount="2"
                >
                  <p style={{ textAlign: "center" }}>
                    {" "}
                    <b>{person.username} </b> have made this year an absolute
                    success with your hard work and dedication. Thank you!
                    &#127775;{" "}
                  </p>
                  <p style={{ textAlign: "center" }}>___________________</p>
                </marquee>
              </>
            ))}
          </Grid>
        </Paper>
      </Box>
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <Chip
          sx={{
            fontSize: "20px",
            width: "340px",
            fontWeight: "600",
            backgroundColor: "#64B7E9",
            color: "black",
          }}
          label="Company Events"
          variant="outlined"
        />
      </Grid>

      <div className="slideshow">
        <div
          className="slideshowSlider"
          style={{ transform: `translate3d(${-index1 * 100}%, 0, 0)` }}
        >
          {people.map((backgroundColor, index) => (
            <div
              className="slide"
              key={index}
              // style={{ backgroundColor }}
            >
              <img src={backgroundColor.image} width="400px" height="300px" />
            </div>
          ))}
        </div>

        <div className="slideshowDots">
          {people.map((_, idx) => (
            <div
              key={idx}
              className={`slideshowDot${index1 === idx ? " active" : ""}`}
              onClick={() => {
                setIndex(idx);
              }}
            ></div>
          ))}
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
