// import React, { useContext, useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { Link } from "react-router-dom";
// import logo from "../../assets/smartenovations.png";
// import { UserContext } from "../../providers/UserProvider";
// import { logout } from "../../login/actions/auth";
// import { connect } from "react-redux";
// import PolicyService from "../../mt/policy/policyservice";
// import logo1 from "../../assets/logo.png"

// const payslipservice = new PolicyService();

// const HeaderLMT = ({ logout, isAuthenticated, user, data }) => {
//   const navigate = useNavigate();
//   const users = useContext(UserContext);

//   const [profileDetail, setProfileDetail] = useState({});
//   const [color, setColor] = React.useState('orange');
//   const [color1, setColor1] = React.useState('#f5f5f5 ');
//   const [color2, setColor2] = React.useState('#f5f5f5 ');
//   const [color3, setColor3] = React.useState('#f5f5f5 ');
//   const [color4, setColor4] = React.useState('#f5f5f5 ');
//   const [color5, setColor5] = React.useState('#f5f5f5 ');

//   const getProfile = React.useCallback(() => {
//     if (user) {
//       payslipservice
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

//   }
//   const setColors1 = () => {
//     setColor1("orange")
//     setColor("#f5f5f5")
//     setColor2(" #f5f5f5")
//     setColor3("#f5f5f5 ")
//     setColor4("#f5f5f5 ")
//     setColor5("#f5f5f5 ")

//   }
//   const setColors2 = () => {
//     setColor2("orange")
//     setColor("#f5f5f5")
//     setColor1(" #f5f5f5")
//     setColor3(" #f5f5f5")
//     setColor4("#f5f5f5 ")
//     setColor5("#f5f5f5 ")

//   }
//   const setColors3 = () => {
//     setColor3("orange")
//     setColor("#f5f5f5")
//     setColor1("#f5f5f5 ")
//     setColor2("#f5f5f5 ")
//     setColor4("#f5f5f5 ")
//     setColor5("#f5f5f5 ")

//   }
//   const setColors4 = () => {
//     setColor4("orange")
//     setColor("#f5f5f5")
//     setColor1("#f5f5f5 ")
//     setColor2("#f5f5f5 ")
//     setColor3("#f5f5f5 ")
//     setColor5(" #f5f5f5")

//   }
//   const setColors5 = () => {
//     setColor5("orange")
//     setColor("#f5f5f5")
//     setColor1("#f5f5f5 ")
//     setColor2("#f5f5f5 ")
//     setColor3("#f5f5f5 ")
//     setColor4("#f5f5f5 ")

//   }


//   return (
//     <div>
//       {/* <div className="main-navLMT">

//         <ul>
//           <li><img src={logo1} style={{ position: "relative", top: "10px ", left: "20px" }} onClick={() => navigate("/")} height="40" alt="SE_logo" /></li>
//         </ul>
//         <ul style={{ position: "relative", left: "140px", top: "10px" }}>

//           <li onClick={setColors} style={{ border: `2px solid ${color}` }}><a onClick={() => navigate("/lmt/createLeaves")} style={{ color: "black" }} className="dropbtn">Leaves</a></li>
//           <li onClick={setColors1} style={{ border: `2px solid ${color1}` }}><a onClick={() => navigate("/lmt/compoff")} style={{ color: "black" }}>Compoff</a></li>
//           <li onClick={setColors2} style={{ border: `2px solid ${color2}` }}><a onClick={() => navigate("/lmt/Swipe")} style={{ color: "black" }}>Forgot Swipe</a></li>
//           <li onClick={setColors3} style={{ border: `2px solid ${color3}` }}><a onClick={() => navigate("/lmt/timesheet")} style={{ color: "black" }}>TimeSheet</a></li>
//           <li onClick={setColors4} style={{ border: `2px solid ${color4}` }}><a onClick={() => navigate("/lmt/holiday")} style={{ color: "black" }}>Holidays</a></li>
//           <li onClick={setColors5} style={{ border: `2px solid ${color5}` }}><a onClick={() => navigate("/lmt/empolyeeSearch")} style={{ color: "black" }}>Employee  Search</a></li>


//           <div class="dropdown" style={{ position: "relative", left: " 470px ", bottom: " 10px" }}  >
//             <img class="dropbtn1Image" src={userAvatar} style={{ position: "relative", left: "40px", cursor: "pointer", height: "80px", width: "90px", borderRadius: "50%" }} />

//             <div class="dropdown-content">
//               <a onClick={() => navigate("/user-profile/*")}>Profile</a>
//               <a onClick={() => navigate("/change_password")}>Change Password</a>
//               <a onClick={() => navigate(logout())}>Logout</a>

//             </div>
//           </div>
//           {
//             userRole === "HR Admin" ||
//               userRole === "Admin" ||
//               userRole === "CEO" ||
//               userRole === "Technical Manager" ? (


//               <div class="dropdown" style={{ position: "relative", right: "80px", bottom: "10px" }}>
//                 <button class="dropbtn1">Employee Reports</button>
//                 <div class="dropdown-content">
//                   <a onClick={() => navigate("/lmt/leaveapproval")}>Employee Leaves</a>
//                   <a onClick={() => navigate("/lmt/ManagerCompoff")}> Employee compoff</a>
//                   <a onClick={() => navigate("/lmt/Employeetimesheet")}>Employee Timesheet</a>
//                   <a onClick={() => navigate("/lmt/ManagerForgotSwipe")}> Employee swipe data</a>

//                 </div>
//               </div>

//             ) : ""}



//         </ul>

//       </div> */}

//     </div>
//   );
// };

// const mapStateToProps = (state) => ({
//   isAuthenticated: state.isAuthenticated,
//   user: state.user,
// });

// export default connect(mapStateToProps, { logout })(HeaderLMT);
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import logo1 from "../../assets/logo.png";
import { logout } from "../../login/actions/auth";


function HeaderLMT({ user, logout }) {

  const navigate = useNavigate();
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [anchorEl, setAnchorEl] = useState(null);


  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };


  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);

  };


  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleClick = event => {
    setAnchorEl(event.currentTarget);
  };



  let userRole = user ? user.role : "";

  let userAvatar = user ? user.avatar : "";


  let pages = [];
  let responsive = [];
 
  let pages1 = [

    { id: 1, name: "Employee Leaves", link: "/lmt/leaveapproval" },
    { id: 2, name: "Employee compoff", link: "/lmt/ManagerCompoff" },
    { id: 3, name: "Employee Timesheet", link: "/lmt/Employeetimesheet" },
    { id: 4, name: "Employee swipe data", link: "/lmt/ManagerForgotSwipe" }
  ]


  if (userRole === "HR Admin" || userRole === "Admin" || userRole === "CEO" || userRole === "Employee" || userRole === "HR" || userRole === "Program Manager" || userRole === "Technical Manager") {
    pages = [
      { id: 1, name: "Leaves", link: "/lmt/createLeaves" },
      { id: 2, name: "Compoff", link: "/lmt/compoff" },
      { id: 3, name: "Forgot Swipe", link: "/lmt/Swipe" },
      { id: 4, name: "Timesheet", link: "/lmt/timesheet" },
      { id: 5, name: "Holidays", link: "/lmt/holiday" },
      { id: 6, name: "Employee Search", link: "/lmt/empolyeeSearch" },
    ];
  }
  if (userRole === "HR Admin" || userRole === "Admin" || userRole === "CEO" || userRole === "HR" || userRole === "Employee" || userRole === "Program Manager" || userRole === "Technical Manager") {

    responsive = [
      { id: 1, name: "Leaves", link: "/lmt/createLeaves" },
      { id: 2, name: "Compoff", link: "/lmt/compoff" },
      { id: 3, name: "Forgot Swipe", link: "/lmt/Swipe" },
      { id: 4, name: "Timesheet", link: "/lmt/timesheet" },
      { id: 5, name: "Holidays", link: "/lmt/holiday" },
      { id: 6, name: "Employee Search", link: "/lmt/empolyeeSearch" },
      { id: 7, name: "Employee Leaves", link: "/lmt/leaveapproval" },
      { id: 8, name: "Employee compoff", link: "/lmt/ManagerCompoff" },
      { id: 9, name: "Employee Timesheet", link: "/lmt/Employeetimesheet" },
      { id: 10, name: " Employee swipe data", link: "/lmt/ManagerForgotSwipe" },
      

    ];
  }

  if (userRole === "Employee") {

    responsive = [
      { id: 1, name: "Leaves", link: "/lmt/createLeaves" },
      { id: 2, name: "Compoff", link: "/lmt/compoff" },
      { id: 3, name: "Forgot Swipe", link: "/lmt/Swipe" },
      { id: 4, name: "Timesheet", link: "/lmt/timesheet" },
      { id: 5, name: "Holidays", link: "/lmt/holiday" },
      { id: 6, name: "Employee Search", link: "/lmt/empolyeeSearch" },

    ];
  }

  const settings = [

    { id: 1, name: "Profile", link: "/user-profile/*" },
    { id: 2, name: "Change password", link: "/change_password" },
    { id: 3, name: "Logout", link: 'Logout' },


  ];
  const lg = settings.filter((d) => d.name !== "Logout")

  const log = () => {
    logout()
  }
  return (

    <AppBar position="fixed" sx={{ backgroundColor: '#f5f5f5' }}>
      <Toolbar disableGutters>

        <Typography

          sx={{
            position: "relative",
            right: "400px",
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
            style={{ cursor: "pointer" }}
          />

        </Typography>
        <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
          <IconButton sx={{ color: '#197FE6 ' }}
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
            sx={{ display: { xs: "block", md: "none" }, }}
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
            <Button onClick={handleCloseNavMenu} sx={{ color: "white", display: "block", }} >
              <a  style={{ color: "black", textDecoration: "none", position: "relative", right: "200px" }} onClick={() => navigate(`${page.link}`)}>  {page.name}</a>
            </Button>

          ))}
          {userRole === "HR Admin" || userRole === "Admin" || userRole === "CEO" || userRole === "Technical Manager" ?
            <Button
              // key={page}
              onClick={handleCloseNavMenu}
              sx={{ my: 2, display: "block" }}
            >
              <a variant="h6" onClick={handleClick} style={{ color: 'black', position: "relative", right: "180px" }}>
                Employee Reports
              </a>
              <Menu
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                {pages1.map((detail) => (
                  <MenuItem onClick={handleClose}><a onClick={() => navigate(`${detail.link}`)}>{detail.name}</a></MenuItem>
                ))}

              </Menu>
            </Button> : ''}

        </Box>
        <Typography variant="h5" noWrap component="a" href="" sx={{ mr: 2, display: { xs: "flex", md: "none" }, flexGrow: 1, fontFamily: "monospace", fontWeight: 700, letterSpacing: ".3rem", color: "inherit", textDecoration: "none" }}>

          <img src={logo1} onClick={() => navigate("/")} height="30" alt="SE_logo" width="260px" />

        </Typography>

        <Box sx={{ flexGrow: 0 }}>
          <Tooltip title="Open settings">
            <IconButton onClick={handleOpenUserMenu} >
              <Avatar alt="Remy Sharp" src={userAvatar} sx={{ width: 54, height: 54, }} />
            </IconButton>
          </Tooltip>
          <Menu sx={{ mt: "45px" }} id="menu-appbar" anchorEl={anchorElUser} anchorOrigin={{ vertical: "top", horizontal: "right", }}
            keepMounted
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            open={Boolean(anchorElUser)}
            onClose={handleCloseUserMenu}>

            {lg.map((setting) => (

              <MenuItem key={setting} onClick={handleCloseUserMenu}>
                <a style={{ textDecoration: "none", color: "black" }}
                  onClick={() => navigate(`${setting.link}`)}>

                  <Typography textAlign="center">{setting.name}</Typography>

                </a>
              </MenuItem>

            ))}
            <a style={{ position: "relative", left: "20px", cursor: "pointer" }} onClick={log}><Typography>Logout</Typography></a>

          </Menu>
        </Box>
      </Toolbar>
    </AppBar >


  );


}



const mapStateToProps = (state) => {
  return {
    user: state.user,
  };

};

export default connect(mapStateToProps, { logout })(HeaderLMT);

