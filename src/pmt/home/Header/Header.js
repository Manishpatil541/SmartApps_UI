import React, { useState, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Menubar } from "primereact/menubar";
import { InputText } from "primereact/inputtext";
import { Link } from "react-router-dom";
import { logout } from "../../../login/actions/auth";
import { connect } from "react-redux";
import "./Header.css";
import logo1 from "../../../assets/logo.png"
import PolicyService from "../../../mt/policy/policyservice";

const payslipservice = new PolicyService();
const Header = ({ logout, user }) => {
  const navigate = useNavigate();
  const [profileDetail, setProfileDetail] = useState({});
  const [color, setColor] = useState('orange');
  const [color1, setColor1] = useState('#f5f5f5 ');
  const [color2, setColor2] = useState('#f5f5f5 ');
  const [color3, setColor3] = useState('#f5f5f5 ');
  const [color4, setColor4] = useState('#f5f5f5 ');
  const [color5, setColor5] = useState('#f5f5f5 ');

  const getProfile = useCallback(() => {
    if (user) {
      payslipservice
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  useEffect(() => {
    getProfile();
  }, [getProfile]);
  let userRole = profileDetail.role;
  let userAvatar = user ? user.avatar : "";

  const setColors = () => {
    setColor("orange")
    setColor1("#f5f5f5 ")
    setColor2("#f5f5f5 ")
    setColor3("#f5f5f5 ")
    setColor4("#f5f5f5 ")
    setColor5("#f5f5f5 ")

  }
  const setColors1 = () => {
    setColor1("orange")
    setColor("#f5f5f5")
    setColor2(" #f5f5f5")
    setColor3("#f5f5f5 ")
    setColor4("#f5f5f5 ")
    setColor5("#f5f5f5 ")

  }
  const setColors2 = () => {
    setColor2("orange")
    setColor("#f5f5f5")
    setColor1(" #f5f5f5")
    setColor3(" #f5f5f5")
    setColor4("#f5f5f5 ")
    setColor5("#f5f5f5 ")

  }
  const setColors3 = () => {
    setColor3("orange")
    setColor("#f5f5f5")
    setColor1("#f5f5f5 ")
    setColor2("#f5f5f5 ")
    setColor4("#f5f5f5 ")
    setColor5("#f5f5f5 ")

  }
  const setColors4 = () => {
    setColor4("orange")
    setColor("#f5f5f5")
    setColor1("#f5f5f5 ")
    setColor2("#f5f5f5 ")
    setColor3("#f5f5f5 ")
    setColor5(" #f5f5f5")

  }
  const setColors5 = () => {
    setColor5("orange")
    setColor("#f5f5f5")
    setColor1("#f5f5f5 ")
    setColor2("#f5f5f5 ")
    setColor3("#f5f5f5 ")
    setColor4("#f5f5f5 ")

  }


  return (
    <div>

      <div className="main-navLMT">

        <ul>
          <li><img src={logo1} style={{ position: "relative", top: "10px",left:"20px" }} onClick={() => navigate("/")} height="40" alt="SE_logo" /></li>
        </ul>
        <ul style={{ position: "relative", left: "120px", top: "10px" }}>

          <li onClick={setColors} style={{ border: `2px solid ${color}` }}><a onClick={() => navigate("/pmt/projecreate")} style={{ color: "black" }} className="dropbtn">Project Create</a></li>
          <li onClick={setColors1} style={{ border: `2px solid ${color1}` }}><a onClick={() => navigate("/pmt/asignroles")} style={{ color: "black" }}>Assign Roles</a></li>
          <li onClick={setColors4} style={{ border: `2px solid ${color4}` }}><a onClick={() => navigate("/pmt/projectreport")} style={{ color: "black" }}>Project Report</a></li>
          <li onClick={setColors5} style={{ border: `2px solid ${color5}` }}><a onClick={() => navigate("/pmt/timesheetactivity")} style={{ color: "black" }}> TimeSheet Activities</a></li>

          <div class="dropdown" style={{ position: "relative", bottom: "10px" }}>
            <button class="dropbtn1"> Project Code</button>
            <div class="dropdown-content">
              <li onClick={setColors2} style={{ border: `2px solid ${color2}` }}><a onClick={() => navigate("/pmt/createprojectcode")} style={{ color: "black" }}>Create Project Code</a></li>
              <li onClick={setColors3} style={{ border: `2px solid ${color3}` }}><a onClick={() => navigate("/pmt/assignprojectcode")} style={{ color: "black" }}>Assign Project Code</a></li>

            </div>
          </div>

          <div class="dropdown" style={{ position: "relative", bottom: "10px" }}>
            <button class="dropbtn1">Employee Confirmation</button>
            <div class="dropdown-content">
              <a onClick={() => navigate("/pmt/employeeconfirmation")}>Employee Confirmation</a>
              <a onClick={() => navigate("/pmt/employeeconfirmationdetails")}>Employee Confirmation Details</a>
            </div>
          </div>



          <div class="dropdown" style={{ position: "relative", right: "23px", bottom: "10px" }}  >
            <img class="dropbtn1Image" src={userAvatar} style={{ position: "relative", left: "40px", cursor: "pointer", height: "80px", borderRadius: "60%" }} />

            <div class="dropdown-content">
              <a onClick={() => navigate("/user-profile/*")}>Profile</a>
              <a onClick={() => navigate("/change_password")}>Change Password</a>
              <a onClick={() => navigate(logout())}>Logout</a>

            </div>
          </div>

        </ul>

      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(Header);
