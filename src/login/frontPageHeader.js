import React, { useState, useEffect } from "react";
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
// import { InputText } from "primereact/inputtext";

function Header({ logout, isAuthenticated, user }) {
  const navigate = useNavigate();
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    if (user) {
      axios
        .get(`/api/profile/${user.id}`)
        .then((res) => setProfileImage(res.data.avatar))
        .catch((err) => console.error(err));
    }
  }, [user]);

  const items = isAuthenticated
    ? [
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
              command: () => navigate("/crm/profile"),
            },
            {
              label: "Change Password",
              icon: "pi pi-key",
              command: () => navigate("/crm/change_password"),
            },
            {
              label: "Log Out",
              icon: "pi pi-power-off",
              command: () => logout(),
            },
            
          ],
        
        },
      ]
    : // not authenticated show only forgot password link
      [
        {
          label: "Forgot Password",
          command: () => navigate("/reset-password"),
        },
      ];

  const start = (
    <>
    <div style={{ width: 400 , }}>
      <img
        alt="logo"
        src={logo}
        height="40"
        width="70"
        id="header-logo"
        className="mr-2"
        ></img>
      <Link
        className="nav-bar-link" to="/">
        SMART ENOVATIONS
      </Link>
      </div>
    </>
  );


  return (
    <div  className="nav-bar"  >
      <Menubar   model={items} start={start} />
    </div>
  );
}

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(Header);
