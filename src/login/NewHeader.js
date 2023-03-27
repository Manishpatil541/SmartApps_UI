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
import logo1 from "../assets/logo.png";
import { logout } from "../login/actions/auth";

function Navbar({ user, logout }) {

    const navigate = useNavigate();
    const [anchorElNav, setAnchorElNav] = React.useState(null);
    const [anchorElUser, setAnchorElUser] = React.useState(null);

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


    let userRole = user ? user.role : "";

    let userAvatar = user ? user.avatar : "";

    if (userRole === "HR Admin" || userRole === "Admin" || userRole === "CEO") {
        pages = [
            { id: 1, name: "Customer Realtionship Management System", link: "/crm/" },
            { id: 2, name: "Project  Management System", link: "/pmt/projecreate" },
            { id: 3, name: "Leave Management System", link: "/lmt/createLeaves" },
            { id: 4, name: "Miscellaneous Tools", link: "/mt/confirmTrainee" },

        ];
    }


    if (userRole === "Employee" || userRole === "HR") {

        pages = [
            { id: 1, name: "Leave Management System", link: "/lmt/createLeaves" },
            { id: 2, name: "Miscellaneous Tools", link: "/mt/addholiday" },

        ];
    }


    if (userRole === "Program Manager" || userRole === "Technical Manager") {

        pages = [
            { id: 1, name: "Project  Management System", link: "/pmt/projecreate" },
            { id: 2, name: "Leave Management System", link: "/lmt/createLeaves" },
            { id: 3, name: "Miscellaneous Tools", link: "/mt/addholiday" },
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
                    />


                </Typography>

                <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }} className="box">

                    <IconButton size="large" aria-label="account of current user" aria-controls="menu-appbar" aria-haspopup="true" onClick={handleOpenNavMenu} color="black">
                        <MenuIcon />
                    </IconButton>
                    <Menu id="menu-appbar" anchorEl={anchorElNav} anchorOrigin={{ vertical: "bottom", horizontal: "left", }}
                        keepMounted
                        transformOrigin={{ vertical: "top", horizontal: "left", }}
                        open={Boolean(anchorElNav)}
                        onClose={handleCloseNavMenu}
                        sx={{ display: { xs: "block", md: "none" }, }}
                    >
                        {pages.map((page) => (
                            <MenuItem onClick={handleCloseNavMenu}>
                                <Typography textAlign="center">
                                    <a style={{ textDecoration: "none", color: "black" }} onClick={() => navigate(`${page.link}`)} > {page.name} </a>
                                </Typography>

                            </MenuItem>

                        ))}

                    </Menu>
                </Box>
                <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }} >

                    {pages.map((page) => (
                        <Button onClick={handleCloseNavMenu} sx={{ my: 2, color: "white", display: "block" }}   >

                            <a style={{ color: "black", textDecoration: "none",position:"relative",left:"80px" }} onClick={() => navigate(`${page.link}`)}>{page.name} </a>

                        </Button>
                    ))}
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
                        <IconButton onClick={handleOpenUserMenu} sx={{ paddingRight: 4, position: "fixed", right: "1px", }} >
                            <Avatar alt="Remy Sharp" src={userAvatar} />
                        </IconButton>
                    </Tooltip>
                    <Menu sx={{ mt: "45px" }} id="menu-appbar" anchorEl={anchorElUser}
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
                                <a style={{ textDecoration: "none", color: "black" }} onClick={() => navigate(`${setting.link}`)}>
                                    <Typography textAlign="center">{setting.name}</Typography>
                                </a>
                            </MenuItem>
                        ))}

                        <a style={{ position: "relative", left: "20px", cursor: "pointer" }} onClick={log}><Typography>Logout</Typography></a>

                    </Menu>
                </Box>
            </Toolbar>
        </AppBar>
    );
}


const mapStateToProps = (state) => {
    return {
        user: state.user,
    };
};

export default connect(mapStateToProps, { logout })(Navbar);

