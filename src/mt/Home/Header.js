import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Menubar } from "primereact/menubar";
import { Link } from "react-router-dom";
import { logout } from "../../login/actions/auth";
import { connect } from "react-redux";
import logo from "../../assets/smartenovations.png";
import PolicyService from "../policy/policyservice";
import logo1 from "../../assets/logo.png"
const policyservice = new PolicyService();

const HeaderMT = ({ logout, user }) => {
  const navigate = useNavigate();
  const [profileDetail, setProfileDetail] = React.useState({});

  const getProfile = React.useCallback(() => {
    if (user) {
      policyservice
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  React.useEffect(() => {
    getProfile();
  }, [getProfile]);

  let userRole = profileDetail.role;
  let userAvatar = user ? user.avatar : "";




  return (
    <div>


      <div className="main-navMT">

        <ul>
          <li><img src={logo1} style={{ position: "relative", top: "10px ",left:"20px" }} onClick={() => navigate("/")} height="40" alt="SE_logo" /></li>
        </ul>
        <ul style={{ position: "relative", left: "140px", top: "10px" }}>

          {
            userRole === "Employee" || userRole === "BDE Manager" || userRole === "BDE" || userRole === "Finance" ? (<>


              <li  ><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Holidays</a></li>
              <li ><a onClick={() => navigate("/mt/payslip")} style={{ color: "black" }}>Pay Slip</a></li>
              <li  ><a onClick={() => navigate("/mt/policy")} style={{ color: "black" }}>Policy</a></li>


            </>) : ""}

          {
            userRole === "HR" ? (<>

              <li  ><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Holidays</a></li>
              <li ><a onClick={() => navigate("/mt/payslip")} style={{ color: "black" }}>Pay Slip</a></li>
              <li  ><a onClick={() => navigate("/mt/policy")} style={{ color: "black" }}>Policy</a></li>
              <li  ><a onClick={() => navigate("/mt/users")} style={{ color: "black" }}>AddUser</a></li>



            </>) : ""}

          {
            userRole === "HR Admin" || userRole === "CEO" || userRole === "Admin" || userRole === "Program Manager" ? (<>

              <div class="dropdown" style={{ position: "relative", bottom: "10px" }}>
                <button class="dropbtn1">Time Sheet</button>
                <div class="dropdown-content">
                  <a onClick={() => navigate("/mt/consolidated")}>Consolidated Timesheet </a>
                  <a onClick={() => navigate("/mt/timesheetsettings")}> TimeSheet Settings </a>


                </div>
              </div>
              <div class="dropdown" style={{ position: "relative", bottom: "10px" }}>
                <button class="dropbtn1">Leaves Details</button>
                <div class="dropdown-content">
                  <a onClick={() => navigate("/mt/leavebalancereport")}>LeaveBalanceDetails </a>
                  <a onClick={() => navigate("/mt/assignleave")}> Assignleave</a>


                </div>
              </div>

              <li  ><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Holidays</a></li>
              <li ><a onClick={() => navigate("/mt/payslip")} style={{ color: "black" }}>Pay Slip</a></li>
              <li  ><a onClick={() => navigate("/mt/policy")} style={{ color: "black" }}>Policy</a></li>
              <li  ><a onClick={() => navigate("/mt/users")} style={{ color: "black" }}>AddUser</a></li>
              <li  ><a onClick={() => navigate("/mt/convetEmployee/")} style={{ color: "black" }}>ConvertEmployee</a></li>
              <li  ><a onClick={() => navigate("/mt/confirmTrainee")} style={{ color: "black" }}>ConfirmTrainee</a></li>
              <li  ><a onClick={() => navigate("/mt/users")} style={{ color: "black" }}>AddUser</a></li>
              <li ><a onClick={() => navigate("/mt/hrd")} style={{ color: "black" }}>Discussions</a></li>


            </>) : ""}


          {userRole === "Technical Manager" ? (<>
            <li  ><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Holidays</a></li>
            <li ><a onClick={() => navigate("/mt/payslip")} style={{ color: "black" }}>Pay Slip</a></li>
            <li  ><a onClick={() => navigate("/mt/policy")} style={{ color: "black" }}>Policy</a></li>
            <li  ><a onClick={() => navigate("/mt/confirmTrainee")} style={{ color: "black" }}>ConfirmTrainee</a></li>

          </>) : ""}
          <div class="dropdown" style={{ position: "relative", left: "30px", bottom: "10px" }}  >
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

export default connect(mapStateToProps, { logout })(HeaderMT);
