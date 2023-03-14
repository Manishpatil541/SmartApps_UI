import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../../login/actions/auth";
import { connect } from "react-redux";
import PolicyService from "../policy/policyservice";
import logo1 from "../../assets/logo.png"
const policyservice = new PolicyService();

const HeaderMT = ({ logout, user }) => {
  const navigate = useNavigate();
  const [profileDetail, setProfileDetail] = useState({});
  const [color, setColor] = useState('orange');
  const [color1, setColor1] = useState('#f5f5f5 ');
  const [color2, setColor2] = useState('#f5f5f5 ');
  const [color3, setColor3] = useState('#f5f5f5 ');
  const [color4, setColor4] = useState('#f5f5f5 ');
  const [color5, setColor5] = useState('#f5f5f5 ');
  const [color6, setColor6] = useState('#f5f5f5 ');
  const [color7, setColor7] = useState('#f5f5f5 ');
  const [color8, setColor8] = useState('#f5f5f5 ');

  const getProfile = useCallback(() => {
    if (user) {
      policyservice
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
    setColor6("#f5f5f5 ")
    setColor7("#f5f5f5 ")
    setColor8("#f5f5f5 ")
  }

  const setColors1 = () => {
    setColor1("orange")
    setColor("#f5f5f5")
    setColor2(" #f5f5f5")
    setColor3("#f5f5f5 ")
    setColor4("#f5f5f5 ")
    setColor5("#f5f5f5 ")
    setColor6("#f5f5f5 ")
    setColor7("#f5f5f5 ")
    setColor8("#f5f5f5 ")
  }

  const setColors2 = () => {
    setColor2("orange")
    setColor("#f5f5f5")
    setColor1(" #f5f5f5")
    setColor3(" #f5f5f5")
    setColor4("#f5f5f5 ")
    setColor5("#f5f5f5 ")
    setColor6("#f5f5f5 ")
    setColor7("#f5f5f5 ")
    setColor8("#f5f5f5 ")
  }

  const setColors3 = () => {
    setColor3("orange")
    setColor("#f5f5f5")
    setColor1("#f5f5f5 ")
    setColor2("#f5f5f5 ")
    setColor4("#f5f5f5 ")
    setColor5("#f5f5f5 ")
    setColor6("#f5f5f5 ")
    setColor7("#f5f5f5 ")
    setColor8("#f5f5f5 ")
  }

  const setColors4 = () => {
    setColor4("orange")
    setColor("#f5f5f5")
    setColor1("#f5f5f5 ")
    setColor2("#f5f5f5 ")
    setColor3("#f5f5f5 ")
    setColor5(" #f5f5f5")
    setColor6("#f5f5f5 ")
    setColor7("#f5f5f5 ")
    setColor8("#f5f5f5 ")
  }

  const setColors5 = () => {
    setColor5("orange")
    setColor("#f5f5f5")
    setColor1("#f5f5f5 ")
    setColor2("#f5f5f5 ")
    setColor3("#f5f5f5 ")
    setColor4("#f5f5f5 ")
    setColor6("#f5f5f5 ")
    setColor7("#f5f5f5 ")
    setColor8("#f5f5f5 ")
  }

  const setColors6 = () => {
    setColor6("orange")
    setColor("#f5f5f5")
    setColor1("#f5f5f5 ")
    setColor2("#f5f5f5 ")
    setColor3("#f5f5f5 ")
    setColor4("#f5f5f5 ")
    setColor5(" #f5f5f5")
    setColor7("#f5f5f5")
    setColor8("#f5f5f5 ")
  }

  const setColors7 = () => {
    setColor7("orange")
    setColor("#f5f5f5")
    setColor1("#f5f5f5 ")
    setColor2("#f5f5f5 ")
    setColor3("#f5f5f5 ")
    setColor4("#f5f5f5 ")
    setColor5(" #f5f5f5")
    setColor6(" #f5f5f5")
    setColor8(" #f5f5f5")
  }

  const setColors8 = () => {
    setColor8("orange")
    setColor("#f5f5f5")
    setColor1("#f5f5f5 ")
    setColor2("#f5f5f5 ")
    setColor3("#f5f5f5 ")
    setColor4("#f5f5f5 ")
    setColor5(" #f5f5f5")
    setColor6(" #f5f5f5")
    setColor7(" #f5f5f5")
  }

  return (
    <div>


      <div className="main-navMT">

        <ul>
          <li><img src={logo1} style={{ position: "relative", top: " 10px ", left: "20px" }} onClick={() => navigate("/")} height="40" alt="SE_logo" /></li>
        </ul>
        <ul style={{ position: "relative", left: "140px", top: "10px" }}>

          {
            userRole === "Employee" || userRole === "BDE Manager" || userRole === "BDE" || userRole === "Finance" ? (<>

              <li onClick={setColors} style={{ border: `2px solid ${color}`, position: "relative", left: "240px" }}  ><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Holidays</a></li>
              <li onClick={setColors1} style={{ border: `2px solid ${color1}`, position: "relative", left: "240px" }}><a onClick={() => navigate("/mt/payslip")} style={{ color: "black" }}>Pay Slip</a></li>
              <li onClick={setColors2} style={{ border: `2px solid ${color2}`, position: "relative", left: "240px" }}><a onClick={() => navigate("/mt/policy")} style={{ color: "black" }}>Policy</a></li>

              <div class="dropdown" style={{ position: "relative", left: " 900px", bottom: "10px " }} >
                <img class="dropbtn1Image" src={userAvatar} style={{ position: "relative", left: "40px", cursor: "pointer", height: "80px", width: "90px", borderRadius: "50%" }} />

                <div class="dropdown-content">
                  <a onClick={() => navigate("/user-profile/*")}>Profile</a>
                  <a onClick={() => navigate("/change_password")}>Change Password</a>
                  <a onClick={() => navigate(logout())}>Logout</a>

                </div>
              </div>
            </>) : ""}

          {
            userRole === "HR" ? (<>

              <li onClick={setColors} style={{ border: `2px solid ${color}` }}  ><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Holidays</a></li>
              <li onClick={setColors1} style={{ border: `2px solid ${color1}` }}><a onClick={() => navigate("/mt/payslip")} style={{ color: "black" }}>Pay Slip</a></li>
              <li onClick={setColors2} style={{ border: `2px solid ${color2}` }} ><a onClick={() => navigate("/mt/policy")} style={{ color: "black" }}>Policy</a></li>
              <li onClick={setColors5} style={{ border: `2px solid ${color5}` }} ><a onClick={() => navigate("/mt/users")} style={{ color: "black" }}>AddUser</a></li>
            
              <div class="dropdown" style={{ position: "relative", left: " 800px", bottom: "20px " }} >
              <img class="dropbtn1Image" src={userAvatar} style={{ position: "relative", left: "40px", cursor: "pointer", height: "80px", width: "90px", borderRadius: "50%" }} />

              <div class="dropdown-content">
                <a onClick={() => navigate("/user-profile/*")}>Profile</a>
                <a onClick={() => navigate("/change_password")}>Change Password</a>
                <a onClick={() => navigate(logout())}>Logout</a>

              </div>
            </div>
            </>) : ""}

          {
            userRole === "HR Admin" || userRole === "CEO" || userRole === "Admin" || userRole === "Program Manager" ? (<>

              <div class="dropdown" style={{ position: "relative", bottom: "14px" }}>
                <button class="dropbtn1" onClick={setColors7} style={{ border: `2px solid ${color7}` }}>Time Sheet</button>
                <div class="dropdown-content">
                  <a onClick={() => navigate("/mt/consolidated")}>Consolidated Timesheet </a>
                  <a onClick={() => navigate("/mt/timesheetsettings")}> TimeSheet Settings </a>


                </div>
              </div>
              <div class="dropdown" style={{ position: "relative", bottom: "14px" }}>
                <button class="dropbtn1" onClick={setColors8} style={{ border: `2px solid ${color8}` }}>Leaves Details</button>
                <div class="dropdown-content">
                  <a onClick={() => navigate("/mt/leavebalancereport")}>LeaveBalanceDetails </a>
                  <a onClick={() => navigate("/mt/assignleave")}> Assignleave</a>
                </div>
              </div>

              <li onClick={setColors} style={{ border: `2px solid ${color}` }} ><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Holidays</a></li>
              <li onClick={setColors1} style={{ border: `2px solid ${color1}` }}><a onClick={() => navigate("/mt/payslip")} style={{ color: "black" }}>Pay Slip</a></li>
              <li onClick={setColors2} style={{ border: `2px solid ${color2}` }} ><a onClick={() => navigate("/mt/policy")} style={{ color: "black" }}>Policy</a></li>
              <li onClick={setColors3} style={{ border: `2px solid ${color3}` }} ><a onClick={() => navigate("/mt/convetEmployee/")} style={{ color: "black" }}>ConvertEmployee</a></li>
              <li onClick={setColors4} style={{ border: `2px solid ${color4}` }}><a onClick={() => navigate("/mt/confirmTrainee")} style={{ color: "black" }}>ConfirmTrainee</a></li>
              <li onClick={setColors5} style={{ border: `2px solid ${color5}` }}> <a onClick={() => navigate("/mt/users")} style={{ color: "black" }}>AddUser</a></li>
              <li onClick={setColors6} style={{ border: `2px solid ${color6}` }}><a onClick={() => navigate("/mt/hrd")} style={{ color: "black" }}>Discussions</a></li>


              <div class="dropdown" style={{ position: "relative", left: "20px", bottom: "10px " }} >
                <img class="dropbtn1Image" src={userAvatar} style={{ position: "relative", left: "40px", cursor: "pointer", height: "80px", width: "90px", borderRadius: "50%" }} />

                <div class="dropdown-content">
                  <a onClick={() => navigate("/user-profile/*")}>Profile</a>
                  <a onClick={() => navigate("/change_password")}>Change Password</a>
                  <a onClick={() => navigate(logout())}>Logout</a>

                </div>
              </div>

            </>) : ""}

          {userRole === "Technical Manager" ? (<>
            <li onClick={setColors} style={{ border: `2px solid ${color}`, position: "relative", left: "240px" }} ><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Holidays</a></li>
            <li ><a onClick={() => navigate("/mt/payslip")} style={{ color: "black", position: "relative", left: "240px" }}>Pay Slip</a></li>
            <li  ><a onClick={() => navigate("/mt/policy")} style={{ color: "black", position: "relative", left: "240px" }}>Policy</a></li>
            <li  ><a onClick={() => navigate("/mt/confirmTrainee")} style={{ color: "black", position: "relative", left: "240px" }}>ConfirmTrainee</a></li>


            <div class="dropdown" style={{ position: "relative", left: " 800px", bottom: "10px " }} >
              <img class="dropbtn1Image" src={userAvatar} style={{ position: "relative", left: "40px", cursor: "pointer", height: "80px", width: "90px", borderRadius: "50%" }} />

              <div class="dropdown-content">
                <a onClick={() => navigate("/user-profile/*")}>Profile</a>
                <a onClick={() => navigate("/change_password")}>Change Password</a>
                <a onClick={() => navigate(logout())}>Logout</a>

              </div>
            </div>
          </>) : ""}


        </ul>

      </div>
    </div>
  );
};


const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(HeaderMT);
