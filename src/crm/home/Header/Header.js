import React, { useState, useEffect } from "react";
import { Menubar } from "primereact/menubar";
// import { Avatar } from "primereact/avatar";
// import { Button } from "primereact/button";

import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { connect } from "react-redux";

import "./Header.css";
import NotificationPanel from "../Notification/NotificationPanel";
import { logout } from "../../../login/actions/auth";

import EventNotes from "../../event/notes";
import axios from "../../../axiosInstance";
import logo from "../../../assets/smartenovations.png";
import { InputText } from "primereact/inputtext";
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
import logo1 from "../../../assets/logo.png";
import SpeakerNotesIcon from '@mui/icons-material/SpeakerNotes';
import NotificationsIcon from '@mui/icons-material/Notifications';
function Header({ logout, isAuthenticated, user }) {

  const navigate = useNavigate();
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [anchorEl1, setAnchorEl1] = useState(null);
  const [anchorElPO, setAnchorElPO] = useState(null);
  const [anchorElReport, setAnchorElReport] = useState(null);


  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };


  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleClose1 = () => {
    setAnchorEl1(null);
  };

  const handleClose2 = () => {
    setAnchorElPO(null);
  };
  const handleClose3 = () => {
    setAnchorElReport(null);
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
  const handleClick1 = event => {
    setAnchorEl1(event.currentTarget);
  };

  const handleClick2 = event => {
    setAnchorElPO(event.currentTarget);
  };

  const handleClick3 = event => {
    setAnchorElReport(event.currentTarget);
  };

  let userRole = user ? user.role : "";
  let userAvatar = user ? user.avatar : "";

  let pages = [];
  let responsive = [];
  let pages1 = [

    { id: 1, name: "Customers", link: "/crm/customer" },
    { id: 2, name: "Additional Contact", link: "/crm/customer/contacts" },

  ]
  let Events = [
    { id: 1, name: "Events", link: "/crm/event" },
    { id: 2, name: "Plan Ahead", link: "/crm/event/plan-ahead" },
    { id: 2, name: "Calendar View", link: "/crm/event/calendar" },

  ]

  let CustomerPo = [
    { id: 1, name: "PO", link: "/crm/customerpo" },
    { id: 2, name: "Invoice", link: "/crm/invoice" },

  ]
  let Report = [
    { id: 1, name: "Reports", link: "/crm/report" },
    { id: 2, name: "Export", link: "/crm/report/generate" },
  ]

  if (userRole === "HR Admin" || userRole === "Admin" || userRole === "CEO" || userRole === "Program Manager") {
    pages = [
      { id: 1, name: "Inquiries", link: "/crm/inquiry" },
      { id: 2, name: "Planning", link: "/crm/planning" },
    ];
  }
  if (userRole === "HR Admin" || userRole === "Admin" || userRole === "CEO" || userRole === "Program Manager") {

    responsive = [
      { id: 1, name: "Inquiries", link: "/crm/inquiry" },
      { id: 2, name: "Planning", link: "/crm/planning" },
      { id: 3, name: "PO", link: "/crm/customerpo" },
      { id: 4, name: "Invoice", link: "/crm/invoice" },
      { id: 5, name: "Reports", link: "/crm/report" },
      { id: 6, name: "Export", link: "/crm/report/generate" },
      { id: 7, name: "Events", link: "/crm/event" },
      { id: 8, name: "Plan Ahead", link: "/crm/event/plan-ahead" },
      { id: 9, name: "Calendar View", link: "/crm/event/calendar" },
      { id: 10, name: "Customers", link: "/crm/customer" },
      { id: 11, name: "Additional Contact", link: "/crm/customer/contacts" },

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
  // const navigate = useNavigate();
  const [showNotification, setShowNotification] = useState(false);
  const [showEventNotes, setShowEventNotes] = useState(false);
  // const [profileImage, setProfileImage] = useState(null);
  // const [term, setTerm] = useState("");

  // useEffect(() => {
  //   if (user) {
  //     axios
  //       .get(`/api/profile/${user.id}/`)
  //       .then((res) => setProfileImage(res.data.avatar))
  //       .catch((err) => console.error(err));
  //   }
  // }, [user]);

  // const items = isAuthenticated
  //   ? [
  //       {
  //         // label: "Home",
  //         icon: "pi pi-th-large",
  //         items: [
  //           {
  //             label: "Smart_PMT",
  //             command: () => navigate("/pmt/projecreate"),
  //           },
  //           {
  //             label: "Smart_LMT",
  //             command: () => navigate("/lmt/createLeaves"),
  //           },
  //           {
  //             label: "Miscellaneous Tools",
  //             command: () => navigate("/mt/addholiday"),
  //           },
  //         ],
  //       },

  //       {
  //         label: "Customer",
  //         items: [
  //           {
  //             label: "Customers",
  //             icon: "pi pi-fw pi-user",
  //             command: () => navigate("/crm/customer"),
  //           },
  //           {
  //             label: "Additional Contact",
  //             icon: "pi pi-fw pi-id-card",
  //             command: () => navigate("/crm/customer/contacts"),
  //           },
  //         ],
  //       },
  //       {
  //         label: "Event",
  //         items: [
  //           {
  //             label: "Events",
  //             icon: "pi pi-fw pi-calendar",
  //             command: () => navigate("/crm/event"),
  //           },
  //           {
  //             label: "Plan Ahead",
  //             icon: "pi pi-fw pi-calendar-plus",
  //             command: () => navigate("/crm/event/plan-ahead"),
  //           },
  //           {
  //             label: "Calendar View",
  //             icon: "pi pi-fw pi-calendar-times",
  //             command: () => navigate("/crm/event/calendar"),
  //           },
  //         ],
  //       },
  //       {
  //         label: "Inquiries",
  //         command: () => navigate("/crm/inquiry"),
  //       },
  //       {
  //         label: "Customer PO",
  //         items: [
  //           {
  //             label: "PO",
  //             icon: "pi pi-pencil",
  //             command: () => navigate("/crm/customerpo"),
  //           },
  //           {
  //             label: "Invoice",
  //             icon: "pi pi-pencil",
  //             command: () => navigate("/crm/invoice"),
  //           },
  //         ],
  //       },

  //       {
  //         label: "Planning",
  //         command: () => navigate("/crm/planning"),
  //       },

  //       {
  //         label: "Report",
  //         items: [
  //           {
  //             label: "Reports",
  //             icon: "pi pi-fw pi-chart-line",
  //             command: () => navigate("/crm/report"),
  //           },
  //           {
  //             label: "Export",
  //             icon: "pi pi-fw pi-file-excel",
  //             command: () => navigate("/crm/report/generate"),
  //           },
  //         ],
  //       },
  //       {
  //         template: (item, options) => {
  //           return (
  //             <Button
  //               type="button"
  //               onClick={() => setShowEventNotes(true)}
  //               icon="pi pi-fw pi-book"
  //               className="p-button-rounded p-button-text"
  //               style={{ color: "white" }}
  //               tooltipOptions={{ position: "bottom" }}
  //               tooltip="Notes & Reminders"
  //             />
  //           );
  //         },
  //       },
  //       {
  //         template: (item, options) => {
  //           return (
  //             <Button
  //               type="button"
  //               onClick={() => setShowNotification((s) => !s)}
  //               icon="pi pi-fw pi-bell"
  //               className="p-button-rounded p-button-text"
  //               style={{ color: "white" }}
  //               tooltipOptions={{ position: "bottom" }}
  //               tooltip="Notifications"
  //             />
  //           );
  //         },
  //       },
  //       {
  //         label: "Profile",

  //         items: [
  //           {
  //             label: "Profile",
  //             icon: "pi pi-user",
  //             command: () => navigate("/user-profile/*"),
  //           },
  //           {
  //             label: "Change Password",
  //             icon: "pi pi-unlock",
  //             command: () => navigate("/change_password"),
  //           },
  //           {
  //             label: "Log Out",
  //             icon: "pi pi-power-off",
  //             command: () => logout("/login"),
  //           },
  //         ],
  //       },
  //     ]
  //   : [
  //       {
  //         label: "Forgot Password",
  //         command: () => navigate("/reset-password"),
  //       },
  //     ];

  // const start = (
  //   <>
  //     <img
  //       alt="logo"
  //       src={logo}
  //       height="40"
  //       id="header-logo"
  //       className="mr-2"
  //     ></img>
  //     <Link className="nav-bar-link" style={{ textDecoration: "none" }} to="/">
  //       SMART CRM
  //     </Link>
  //   </>
  // );

  // const tempMethod = async (e) => {
  //   if (e.key === "Enter") {
  //     navigate(`/search?q=${term}`);
  //     setTerm("");
  //   }
  // };

  // const end = (
  //   <InputText
  //     placeholder="search"
  //     onKeyDown={(e) => tempMethod(e)}
  //     value={term}
  //     onChange={(e) => setTerm(e.target.value)}
  //     className="search-box"
  //   />
  // );

  return (
    // <div className="nav-bar">
    //   {/* <Menubar model={items} start={start} end={isAuthenticated && end} /> */}
    //   <Menubar model={items} start={start} />
    //   <NotificationPanel
    //     show={showNotification}
    //     onClose={() => setShowNotification(false)}
    //   />



    <AppBar position="static" sx={{ backgroundColor: '#f5f5f5' }}>
      <Toolbar disableGutters>
        <Typography
          sx={{
            position: "fixed",
            left: "1px",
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
        <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }} className="box">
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
          {userRole === "HR Admin" || userRole === "Admin" || userRole === "CEO" ? (<>
            <Button
              // key={page}
              onClick={handleCloseNavMenu}
              sx={{ my: 2, display: "block" }}
            >
              <a variant="h6" onClick={handleClick} style={{ color: 'black', position: "relative", right: "180px" }}>
                Customer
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
            </Button>
            <Button
              // key={page}
              onClick={handleCloseNavMenu}
              sx={{ my: 2, display: "block" }}
            >
              <a variant="h6" onClick={handleClick1} style={{ color: 'black', position: "relative", right: "180px" }}>
                Events
              </a>
              <Menu
                anchorEl={anchorEl1}
                keepMounted
                open={Boolean(anchorEl1)}
                onClose={handleClose1}
              >
                {Events.map((detail) => (
                  <MenuItem onClick={handleClose1}><a onClick={() => navigate(`${detail.link}`)}>{detail.name}</a></MenuItem>
                ))}

              </Menu>
            </Button>

            <Button
              // key={page}
              onClick={handleCloseNavMenu}
              sx={{ my: 2, display: "block" }}
            >
              <a variant="h6" onClick={handleClick2} style={{ color: 'black', position: "relative", right: "180px" }}>
                Customer Po
              </a>
              <Menu
                anchorEl={anchorElPO}
                keepMounted
                open={Boolean(anchorElPO)}
                onClose={handleClose2}
              >
                {CustomerPo.map((detail) => (
                  <MenuItem onClick={handleClose2}><a onClick={() => navigate(`${detail.link}`)}>{detail.name}</a></MenuItem>
                ))}

              </Menu>
            </Button>

            <Button
              // key={page}
              onClick={handleCloseNavMenu}
              sx={{ my: 2, display: "block" }}
            >
              <a variant="h6" onClick={handleClick3} style={{ color: 'black', position: "relative", right: "180px" }}>
                Reports
              </a>
              <Menu
                anchorEl={anchorElReport}
                keepMounted
                open={Boolean(anchorElReport)}
                onClose={handleClose3}
              >
                {Report.map((detail) => (
                  <MenuItem onClick={handleClose3}><a onClick={() => navigate(`${detail.link}`)}>{detail.name}</a></MenuItem>
                ))}

              </Menu>
            </Button>
            {pages.map((page) => (
              <Button onClick={handleCloseNavMenu} sx={{ color: "white", display: "block" }} >
                <a className="lmtheader" style={{ color: "black", textDecoration: "none", position: "relative", right: "170px" }} onClick={() => navigate(`${page.link}`)}>  {page.name}</a>
              </Button>

            ))}
            <EventNotes
              visible={showEventNotes}
              onHide={() => setShowEventNotes(false)}
            />
            <Tooltip title="Notes & Reminders">
              <SpeakerNotesIcon
                onClick={() => setShowEventNotes(true)}
                style={{ color: " black", cursor: "pointer", position: "relative", right: "150px" }}
              />
            </Tooltip>
            <NotificationPanel
              show={showNotification}
              onClose={() => setShowNotification(false)}
            />
            <Tooltip title="Notifications">
              <NotificationsIcon
                onClick={() => setShowNotification((s) => !s)}
                style={{ color: "black", cursor: "pointer", position: "relative", right: "120px" }}
              />
            </Tooltip>
          </>) : ''}
        </Box>
        <Typography
          variant="h5"
          noWrap
          component="a"
          href=""
          sx={{
            mr: 10,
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
            <IconButton className="box" onClick={handleOpenUserMenu} sx={{
              paddingRight: 4, position: "fixed",
              right: "1px",
            }}>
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
                </a>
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
    </AppBar >
  );
}

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(Header);
