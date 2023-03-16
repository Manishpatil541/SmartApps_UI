// import React, { useCallback, useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { logout } from "../../login/actions/auth";
// import { connect } from "react-redux";
// import PolicyService from "../policy/policyservice";
// import logo1 from "../../assets/logo.png"
// const policyservice = new PolicyService();

// const HeaderMT = ({ logout, user }) => {
//   const navigate = useNavigate();
//   const [profileDetail, setProfileDetail] = useState({});
//   const [color, setColor] = useState('orange');
//   const [color1, setColor1] = useState('#f5f5f5 ');
//   const [color2, setColor2] = useState('#f5f5f5 ');
//   const [color3, setColor3] = useState('#f5f5f5 ');
//   const [color4, setColor4] = useState('#f5f5f5 ');
//   const [color5, setColor5] = useState('#f5f5f5 ');
//   const [color6, setColor6] = useState('#f5f5f5 ');
//   const [color7, setColor7] = useState('#f5f5f5 ');
//   const [color8, setColor8] = useState('#f5f5f5 ');

//   const getProfile = useCallback(() => {
//     if (user) {
//       policyservice
//         .getProfileDetails(user)
//         .then((response) => setProfileDetail(response))
//         .catch((err) => console.error(err));
//     }
//   }, [user]);

//   useEffect(() => {
//     getProfile();
//   }, [getProfile]);

//   let userRole = profileDetail.role;
//   let userAvatar = user ? user.avatar : "";

//   const setColors = () => {
//     setColor("orange")
//     setColor1("#f5f5f5 ")
//     setColor2("#f5f5f5 ")
//     setColor3("#f5f5f5 ")
//     setColor4("#f5f5f5 ")
//     setColor5("#f5f5f5 ")
//     setColor6("#f5f5f5 ")
//     setColor7("#f5f5f5 ")
//     setColor8("#f5f5f5 ")
//   }

//   const setColors1 = () => {
//     setColor1("orange")
//     setColor("#f5f5f5")
//     setColor2(" #f5f5f5")
//     setColor3("#f5f5f5 ")
//     setColor4("#f5f5f5 ")
//     setColor5("#f5f5f5 ")
//     setColor6("#f5f5f5 ")
//     setColor7("#f5f5f5 ")
//     setColor8("#f5f5f5 ")
//   }

//   const setColors2 = () => {
//     setColor2("orange")
//     setColor("#f5f5f5")
//     setColor1(" #f5f5f5")
//     setColor3(" #f5f5f5")
//     setColor4("#f5f5f5 ")
//     setColor5("#f5f5f5 ")
//     setColor6("#f5f5f5 ")
//     setColor7("#f5f5f5 ")
//     setColor8("#f5f5f5 ")
//   }

//   const setColors3 = () => {
//     setColor3("orange")
//     setColor("#f5f5f5")
//     setColor1("#f5f5f5 ")
//     setColor2("#f5f5f5 ")
//     setColor4("#f5f5f5 ")
//     setColor5("#f5f5f5 ")
//     setColor6("#f5f5f5 ")
//     setColor7("#f5f5f5 ")
//     setColor8("#f5f5f5 ")
//   }

//   const setColors4 = () => {
//     setColor4("orange")
//     setColor("#f5f5f5")
//     setColor1("#f5f5f5 ")
//     setColor2("#f5f5f5 ")
//     setColor3("#f5f5f5 ")
//     setColor5(" #f5f5f5")
//     setColor6("#f5f5f5 ")
//     setColor7("#f5f5f5 ")
//     setColor8("#f5f5f5 ")
//   }

//   const setColors5 = () => {
//     setColor5("orange")
//     setColor("#f5f5f5")
//     setColor1("#f5f5f5 ")
//     setColor2("#f5f5f5 ")
//     setColor3("#f5f5f5 ")
//     setColor4("#f5f5f5 ")
//     setColor6("#f5f5f5 ")
//     setColor7("#f5f5f5 ")
//     setColor8("#f5f5f5 ")
//   }

//   const setColors6 = () => {
//     setColor6("orange")
//     setColor("#f5f5f5")
//     setColor1("#f5f5f5 ")
//     setColor2("#f5f5f5 ")
//     setColor3("#f5f5f5 ")
//     setColor4("#f5f5f5 ")
//     setColor5(" #f5f5f5")
//     setColor7("#f5f5f5")
//     setColor8("#f5f5f5 ")
//   }

//   const setColors7 = () => {
//     setColor7("orange")
//     setColor("#f5f5f5")
//     setColor1("#f5f5f5 ")
//     setColor2("#f5f5f5 ")
//     setColor3("#f5f5f5 ")
//     setColor4("#f5f5f5 ")
//     setColor5(" #f5f5f5")
//     setColor6(" #f5f5f5")
//     setColor8(" #f5f5f5")
//   }

//   const setColors8 = () => {
//     setColor8("orange")
//     setColor("#f5f5f5")
//     setColor1("#f5f5f5 ")
//     setColor2("#f5f5f5 ")
//     setColor3("#f5f5f5 ")
//     setColor4("#f5f5f5 ")
//     setColor5(" #f5f5f5")
//     setColor6(" #f5f5f5")
//     setColor7(" #f5f5f5")
//   }

//   return (
//     <div>

//       <div className="main-navMT">

//         <ul>
//           <li><img src={logo1} style={{ position: "relative", top: "  ", left: "20px" }} onClick={() => navigate("/")} height="40" alt="SE_logo" /></li>
//         </ul>
//         <ul style={{ position: "relative", left: "140px", top: "10px" }}>

//           {
//             userRole === "Employee" || userRole === "BDE Manager" || userRole === "BDE" || userRole === "Finance" ? (<>

//               <li onClick={setColors} style={{ border: `2px solid ${color}`,position: "relative", left: "320px"}}  ><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Holidays</a></li>
//               <li onClick={setColors1} style={{ border: `2px solid ${color1}`,position: "relative", left: "320px"}}><a onClick={() => navigate("/mt/payslip")} style={{ color: "black" }}>Pay Slip</a></li>
//               <li onClick={setColors2} style={{ border: `2px solid ${color2}`,position: "relative", left: "320px"}}><a onClick={() => navigate("/mt/policy")} style={{ color: "black" }}>Policy</a></li>

//             </>) : ""}

//           {
//             userRole === "HR" ? (<>

//               <li onClick={setColors} style={{ border: `2px solid ${color}` }}  ><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Holidays</a></li>
//               <li onClick={setColors1} style={{ border: `2px solid ${color1}` }}><a onClick={() => navigate("/mt/payslip")} style={{ color: "black" }}>Pay Slip</a></li>
//               <li onClick={setColors2} style={{ border: `2px solid ${color2}` }} ><a onClick={() => navigate("/mt/policy")} style={{ color: "black" }}>Policy</a></li>
//               <li onClick={setColors5} style={{ border: `2px solid ${color5}` }} ><a onClick={() => navigate("/mt/users")} style={{ color: "black" }}>AddUser</a></li>
//             </>) : ""}

//           {
//             userRole === "HR Admin" || userRole === "CEO" || userRole === "Admin" || userRole === "Program Manager" ? (<>

//               <div class="dropdown" style={{ position: "relative", bottom: "14px" }}>
//                 <button class="dropbtn1"  style={{ border: `2px solid ${color7}` }}>Time Sheet</button>
//                 <div class="dropdown-content" onClick={setColors7}>
//                   <a onClick={() => navigate("/mt/consolidated")}>Consolidated Timesheet </a>
//                   <a onClick={() => navigate("/mt/timesheetsettings")}> TimeSheet Settings </a>

//                 </div>
//               </div>
//               <div class="dropdown" style={{ position: "relative", bottom: "14px" }}>
//                 <button class="dropbtn1" style={{ border: `2px solid ${color8}` }}>Leaves Details</button>
//                 <div class="dropdown-content"  onClick={setColors8}>
//                   <a onClick={() => navigate("/mt/leavebalancereport")}>LeaveBalanceDetails </a>
//                   <a onClick={() => navigate("/mt/assignleave")}> Assignleave</a>
//                 </div>
//               </div>

//               <li onClick={setColors} style={{ border: `2px solid ${color}` ,bottom:'8px',position:'relative'}} ><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black"}}>Holidays</a></li>
//               <li onClick={setColors1} style={{ border: `2px solid ${color1}`,bottom:'8px',position:'relative' }}><a onClick={() => navigate("/mt/payslip")} style={{ color: "black", }}>Pay Slip</a></li>
//               <li onClick={setColors2} style={{ border: `2px solid ${color2}`,bottom:'8px',position:'relative' }} ><a onClick={() => navigate("/mt/policy")} style={{ color: "black"}}>Policy</a></li>
//               <li onClick={setColors3} style={{ border: `2px solid ${color3}`,bottom:'8px',position:'relative' }} ><a onClick={() => navigate("/mt/convetEmployee/")} style={{ color: "black"}}>ConvertEmployee</a></li>
//               <li onClick={setColors4} style={{ border: `2px solid ${color4}`,bottom:'8px',position:'relative' }}><a onClick={() => navigate("/mt/confirmTrainee")} style={{ color: "black"}}>ConfirmTrainee</a></li>
//               <li onClick={setColors5} style={{ border: `2px solid ${color5}` ,bottom:'8px',position:'relative'}}> <a onClick={() => navigate("/mt/users")} style={{ color: "black" }}>AddUser</a></li>
//               <li onClick={setColors6} style={{ border: `2px solid ${color6}` ,bottom:'8px',position:'relative'}}><a onClick={() => navigate("/mt/hrd")} style={{ color: "black" }}>Discussions</a></li>

//             </>) : ""}

//           {userRole === "Technical Manager" ? (<>
//             <li onClick={setColors} style={{ border: `2px solid ${color}` ,position: "relative", left: "240px" }} ><a onClick={() => navigate("/mt/addholiday")} style={{ color: "black" }}>Holidays</a></li>
//             <li ><a onClick={() => navigate("/mt/payslip")} style={{ color: "black",position: "relative", left: "240px"  }}>Pay Slip</a></li>
//             <li  ><a onClick={() => navigate("/mt/policy")} style={{ color: "black",position: "relative", left: "240px"  }}>Policy</a></li>
//             <li  ><a onClick={() => navigate("/mt/confirmTrainee")} style={{ color: "black",position: "relative", left: "240px"  }}>ConfirmTrainee</a></li>

//           </>) : ""}
//           <div class="dropdown" style={{ position: "fixed", left: "1700px", bottom: "894px" }} >
//             <img class="dropbtn1Image" src={userAvatar} style={{ position: "relative", left: "40px", cursor: "pointer", height: "80px",width:"90px", borderRadius: "50%" }} />

//             <div class="dropdown-content">
//               <a onClick={() => navigate("/user-profile/*")}>Profile</a>
//               <a onClick={() => navigate("/change_password")}>Change Password</a>
//               <a onClick={() => navigate(logout())}>Logout</a>

//             </div>
//           </div>

//         </ul>

//       </div>
//     </div>
//   );
// };

// const mapStateToProps = (state) => ({
//   isAuthenticated: state.isAuthenticated,
//   user: state.user,
// });

// export default connect(mapStateToProps, { logout })(HeaderMT);
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import AdbIcon from "@mui/icons-material/Adb";
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../../login/actions/auth";
import { connect } from "react-redux";
import PolicyService from "../policy/policyservice";
import logo1 from "../../assets/logo.png";
const policyservice = new PolicyService();

function ResponsiveAppBar({ user, logout }) {
  const navigate = useNavigate();
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [anchorEc, setAnchorEc] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleClick1 = (event) => {
    setAnchorEc(event.currentTarget);
  };

  const handleClose1 = () => {
    setAnchorEc(null);
  };

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  let pages = [];
  let responsive = [];
  let userRole = user ? user.role : "";
  let userAvatar = user ? user.avatar : "";

  const pages1 = [
    { id: 2, name: "Consolidated Timesheet", link: "/mt/consolidated" },
    { id: 3, name: "Timesheet Settings", link: "/mt/timesheetsettings" },
  ];

  const pages2 = [
    { id: 8, name: "Leave Balance Details", link: "/mt/leavebalancereport" },
    { id: 9, name: "Assign Leave", link: "/mt/assignleave" },
  ];
  if (userRole === "HR Admin" || userRole === "Admin" || userRole === "CEO") {
    pages = [
      { id: 1, name: "Holidays", link: "/mt/addholiday" },
      { id: 4, name: "Confirm Trainee", link: "/mt/confirmTrainee" },
      { id: 5, name: "Covert Employee", link: "/mt/convetEmployee/" },
      { id: 6, name: "Payslip", link: "/mt/payslip" },
      { id: 7, name: "Policy", link: "/mt/policy" },
      { id: 10, name: "User", link: "/mt/users" },
      { id: 11, name: "Discussion", link: "/mt/hrd" },
    ];
  }

  if (userRole === "HR Admin" || userRole === "Admin" || userRole === "CEO") {
    responsive = [
      { id: 1, name: "Holidays", link: "/mt/addholiday" },
      { id: 4, name: "Confirm Trainee", link: "/mt/confirmTrainee" },
      { id: 5, name: "Covert Employee", link: "/mt/convetEmployee/" },
      { id: 6, name: "Payslip", link: "/mt/payslip" },
      { id: 7, name: "Policy", link: "/mt/policy" },
      { id: 10, name: "User", link: "/mt/users" },
      { id: 11, name: "Discussion", link: "/mt/hrd" },
      { id: 2, name: "Consolidated Timesheet", link: "/mt/consolidated" },
      { id: 3, name: "Timesheet Settings", link: "/mt/timesheetsettings" },
      { id: 8, name: "Leave Balance Details", link: "/mt/leavebalancereport" },
      { id: 9, name: "Assign Leave", link: "/mt/assignleave" },
    ];
  }
  if (userRole === "Employee") {
    pages = [
      { id: 1, name: "Holidays", link: "/mt/addholiday" },
      { id: 6, name: "Payslip", link: "/mt/payslip" },
      { id: 7, name: "Policy", link: "/mt/policy" },
    ];
  }
  if (userRole === "Program Manager" || userRole === "Technical Manager") {
    pages = [
      { id: 1, name: "Holidays", link: "/mt/addholiday" },
      { id: 6, name: "Payslip", link: "/mt/payslip" },
      { id: 7, name: "Policy", link: "/mt/policy" },
      { id: 4, name: "Confirm Trainee", link: "/mt/confirmTrainee" },
    ];
  }

  const settings = [
    { id: 1, name: "Profile", link: "/user-profile/*" },
    { id: 2, name: "Change password", link: "/change_password" },
    { id: 3, name: "Logout", link: "Logout" },
  ];

  let lg = settings.filter((d) => d.name !== "Logout");
  const log = () => {
    logout();
  };
  return (
    <AppBar position="static" sx={{ backgroundColor: "white" }}>
      <Toolbar disableGutters>
        <Typography
          variant="h6"
          noWrap
          component="a"
          sx={{
            mr: 7,
            ml: 1,
            display: { xs: "none", md: "flex" },
            fontFamily: "monospace",
            fontWeight: 700,
            letterSpacing: ".3rem",
            color: "inherit",
            textDecoration: "none",
          }}
        >
          <img
            src={logo1}
            onClick={() => navigate("/")}
            height="30"
            alt="SE_logo"
            width="260px"
          />
        </Typography>

        <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
          <IconButton
            sx={{ color: "#197FE6 " }}
            size="large"
            aria-label="account of current user"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            onClick={handleOpenNavMenu}
            color="inherit"
          >
            <MenuIcon />
          </IconButton>
          <Menu
            id="menu-appbar"
            anchorEl={anchorElNav}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
            keepMounted
            transformOrigin={{
              vertical: "top",
              horizontal: "left",
            }}
            open={Boolean(anchorElNav)}
            onClose={handleCloseNavMenu}
            sx={{ display: { xs: "block", md: "none" } }}
          >
            {responsive.map((page) => (
              <MenuItem onClick={handleCloseNavMenu}>
                <Typography textAlign="center">
                  <a
                    style={{ textDecoration: "none", color: "black" }}
                    onClick={() => navigate(`${page.link}`)}
                  >
                    {page.name}
                  </a>
                </Typography>
              </MenuItem>
            ))}
          </Menu>
        </Box>

        <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
          {pages.map((page) => (
            <Button
              // key={page}
              onClick={handleCloseNavMenu}
              sx={{ my: 2, color: "white", display: "block" }}
            >
              <a
                style={{
                  color: "black",
                  textDecoration: "none",
                  cursor: "pointer",
                  fontSize: "15px",
                }}
                onClick={() => navigate(`${page.link}`)}
              >
                {page.name}
              </a>
            </Button>
          ))}

          {userRole === "HR Admin" ||
          userRole === "Admin" ||
          userRole === "CEO" ? (
            <Button
              // key={page}
              onClick={handleCloseNavMenu}
              sx={{ my: 2, display: "block" }}
            >
              <a
                variant="h6"
                onClick={handleClick}
                style={{ color: "black", fontSize: "15px" }}
              >
                Timesheets
              </a>
              <Menu
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                {pages1.map((detail) => (
                  <MenuItem onClick={handleClose}>
                    <a
                      onClick={() => navigate(`${detail.link}`)}
                      style={{ cursor: "pointer" }}
                    >
                      {detail.name}
                    </a>
                  </MenuItem>
                ))}
              </Menu>
            </Button>
          ) : (
            ""
          )}

          {userRole === "HR Admin" ||
          userRole === "Admin" ||
          userRole === "CEO" ? (
            <Button
              // key={page}
              onClick={handleCloseNavMenu}
              sx={{ my: 2, display: "block" }}
            >
              <a
                variant="h6"
                onClick={handleClick1}
                style={{ color: "black", fontSize: "15px" }}
              >
                Leave Details
              </a>
              <Menu
                anchorEl={anchorEc}
                keepMounted
                open={Boolean(anchorEc)}
                onClose={handleClose1}
              >
                {pages2.map((detail) => (
                  <MenuItem onClick={handleClose1}>
                    <a onClick={() => navigate(`${detail.link}`)}>
                      {detail.name}
                    </a>
                  </MenuItem>
                ))}
              </Menu>
            </Button>
          ) : (
            ""
          )}
        </Box>

        <Typography
          variant="h5"
          noWrap
          component="a"
          href=""
          sx={{
            mr: 2,
            display: { xs: "flex", md: "none" },
            flexGrow: 1,
            fontFamily: "monospace",
            fontWeight: 700,
            letterSpacing: ".3rem",
            color: "inherit",
            textDecoration: "none",
          }}
        >
          <img
            src={logo1}
            onClick={() => navigate("/")}
            height="30"
            alt="SE_logo"
            width="230px"
          />
        </Typography>
        <Box sx={{ flexGrow: 0 }}>
          <Tooltip title="Open settings">
            <IconButton onClick={handleOpenUserMenu} sx={{ paddingRight: 4 }}>
              <Avatar alt="Remy Sharp" src={userAvatar} />
            </IconButton>
          </Tooltip>
          <Menu
            sx={{ mt: "45px" }}
            id="menu-appbar"
            anchorEl={anchorElUser}
            anchorOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            keepMounted
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            open={Boolean(anchorElUser)}
            onClose={handleCloseUserMenu}
          >
            {lg.map((setting) => (
              <MenuItem key={setting} onClick={handleCloseUserMenu}>
                <a
                  style={{ textDecoration: "none", color: "black" }}
                  onClick={() => navigate(`${setting.link}`)}
                >
                  <Typography textAlign="center">{setting.name}</Typography>
                </a>{" "}
                <br />
              </MenuItem>
            ))}
            <a
              style={{ position: "relative", left: "20px", cursor: "pointer" }}
              onClick={log}
            >
              <Typography>Logout</Typography>
            </a>
          </Menu>
        </Box>
      </Toolbar>
      {/* </Container> */}
    </AppBar>
  );
}

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};
export default connect(mapStateToProps, { logout })(ResponsiveAppBar);
