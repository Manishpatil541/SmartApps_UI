import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import logo from "../../assets/smartenovations.png";
import { UserContext } from "../../providers/UserProvider";
import { logout } from "../../login/actions/auth";
import { connect } from "react-redux";
import PolicyService from "../../mt/policy/policyservice";
import logo1 from "../../assets/logo.png"

const payslipservice = new PolicyService();

const HeaderLMT = ({ logout, isAuthenticated, user, data }) => {
  const navigate = useNavigate();
  const users = useContext(UserContext);

  const [profileDetail, setProfileDetail] = useState({});
  const [color, setColor] = React.useState('orange');
  const [color1, setColor1] = React.useState('#f5f5f5 ');
  const [color2, setColor2] = React.useState('#f5f5f5 ');
  const [color3, setColor3] = React.useState('#f5f5f5 ');
  const [color4, setColor4] = React.useState('#f5f5f5 ');
  const [color5, setColor5] = React.useState('#f5f5f5 ');

  const getProfile = React.useCallback(() => {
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
          <li><img src={logo1} style={{ position: "relative", top: "16px" ,left:"20px"}} onClick={() => navigate("/")} height="40" alt="SE_logo" /></li>
        </ul>
        <ul style={{ position: "relative", left: "140px", top: "10px" }}>

          <li onClick={setColors} style={{ border: `2px solid ${color}` }}><a onClick={() => navigate("/lmt/createLeaves")} style={{ color: "black" }} className="dropbtn">Leaves</a></li>
          <li onClick={setColors1} style={{ border: `2px solid ${color1}` }}><a onClick={() => navigate("/lmt/compoff")} style={{ color: "black" }}>Compoff</a></li>
          <li onClick={setColors2} style={{ border: `2px solid ${color2}` }}><a onClick={() => navigate("/lmt/Swipe")} style={{ color: "black" }}>Forgot Swipe</a></li>
          <li onClick={setColors3} style={{ border: `2px solid ${color3}` }}><a onClick={() => navigate("/lmt/timesheet")} style={{ color: "black" }}>TimeSheet</a></li>
          <li onClick={setColors4} style={{ border: `2px solid ${color4}` }}><a onClick={() => navigate("/lmt/holiday")} style={{ color: "black" }}>Holidays</a></li>
          <li onClick={setColors5} style={{ border: `2px solid ${color5}` }}><a onClick={() => navigate("/lmt/empolyeeSearch")} style={{ color: "black" }}>Employee  Search</a></li>

          {
            userRole === "HR Admin" ||
              userRole === "Admin" ||
              userRole === "CEO" ||
              userRole === "Technical Manager" ? (


              <div class="dropdown" style={{ position: "relative", left: "30px", bottom: "10px" }}>
                <button class="dropbtn1">Employee Reports</button>
                <div class="dropdown-content">
                  <a onClick={() => navigate("/lmt/leaveapproval")}>Employee Leaves</a>
                  <a onClick={() => navigate("/lmt/ManagerCompoff")}> Employee compoff</a>
                  <a onClick={() => navigate("/lmt/Employeetimesheet")}>Employee Timesheet</a>
                  <a onClick={() => navigate("/lmt/ManagerForgotSwipe")}> Employee swipe data</a>

                </div>
              </div>

            ) : ""}

          <div class="dropdown" style={{ position: "fixed", left: "1700px", bottom: "880px" }}  >
            <img class="dropbtn1Image" src={userAvatar} style={{ position: "relative", left: "40px", cursor: "pointer", height: "80px", width:"90px",borderRadius: "50%" }} />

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

export default connect(mapStateToProps, { logout })(HeaderLMT);
