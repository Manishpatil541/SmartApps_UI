import * as React from "react";
import { connect } from "react-redux";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import CssBaseline from "@mui/material/CssBaseline";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import { useNavigate, Outlet } from "react-router-dom";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { useState, useEffect } from "react";
import Tooltip from "@mui/material/Tooltip";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import Collapse from "@mui/material/Collapse";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import ArrowDropDownCircleIcon from "@mui/icons-material/ArrowDropDownCircle";
import Grid from "@mui/material/Grid";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import LeaveService from "../lmtservices";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import GridViewIcon from "@mui/icons-material/GridView";
import Select from "@mui/material/Select";
 
const drawerWidth = 300;
const top = 66;
const Main = styled("main", { shouldForwardProp: prop => prop !== "open" })(
  ({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen
    }),
    marginLeft: `-${drawerWidth}px`,
    marginTop: `-${top}px`,
    ...(open && {
      transition: theme.transitions.create("margin", {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen
      }),
      marginLeft: 0
    })
  })
);

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: prop => prop !== "open"
})(({ theme, open }) => ({
  transition: theme.transitions.create(["margin", "width"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  ...(open && {
    // width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: `${drawerWidth}px`,
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen
    })
  })
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: "flex-end"
}));

const userTypes = new LeaveService();
const ButtonAppBar = ({ user }) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [open3, setOpen3] = useState(false);
  const navigate = useNavigate();

  const handleDrawerOpen = () => {
    setOpen(!open);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };
  const handleClick = () => {
    setOpen1(!open1);
  };
  const handleClick1 = () => {
    setOpen2(!open2);
  };
  const handleClick2 = () => {
    setOpen3(!open3);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            // sx={{ mr: 2, ...(open && { display: ' ' }) }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            Smart LMT
          </Typography>
          <IconButton
            sx={{ marginLeft: "10px" }}
            component="div"
            color="inherit"
            aria-label="open drawer"
            edge="start"
            // sx={{ mr: 2, ...(open && { display: ' ' }) }}
          >
            <Select
              labelId="demo-simple-select-standard-label"
              id="demo-simple-select-standard"
              label=" "
              IconComponent ={() => (
                <GridViewIcon sx={{marginRight:"20px"}}/>
              )}
            >
                <MenuItem value={10} onClick={() => navigate("/")}>
                  HOME PAGE
                </MenuItem>
                <MenuItem value={10} onClick={() => navigate("/crm")}>
                  CRM
                </MenuItem>
                <MenuItem value={10} onClick={() => navigate("/pmt")}>
                  PMT
                </MenuItem>
                <MenuItem value={10} onClick={() => navigate("/mt")}>
                  MT
                </MenuItem>
            </Select>
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        sx={{
          width: drawerWidth,
          top: top,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            top: top
          }
        }}
        variant="persistent"
        anchor="left"
        open={open}
      >
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose}>
            {theme.direction === "ltr" ? (
              <ChevronLeftIcon />
            ) : (
              <ChevronRightIcon />
            )}
          </IconButton>
        </DrawerHeader>
        <List>
          <ListItem disablePadding>
            <ListItemButton onClick={handleClick}>
              <AccountBoxIcon />
              <b
                style={{
                  textAlign: "center",
                  position: "relative",
                  left: "20px"
                }}
              >
                Profile
              </b>
              <ListItemText
                style={{
                  textAlign: "center",
                  position: "relative",
                  right: "50px",
                  fontFamily: 600
                }}
              />

              {open1 ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
          </ListItem>
          <Collapse in={open1} timeout="auto" unmountOnExit>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/lmt/createLeaves")}>
                <ListItemIcon></ListItemIcon>
                <ListItemText
                  primary="Leaves"
                  style={{ position: "relative", left: "20px" }}
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/lmt/compoff")}>
                <ListItemIcon></ListItemIcon>
                <ListItemText
                  primary="Compoff"
                  style={{ position: "relative", left: "20px" }}
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/lmt/Swipe")}>
                <ListItemIcon></ListItemIcon>
                <ListItemText
                  primary="Forgot Swipe"
                  style={{ position: "relative", left: "20px" }}
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/lmt/timesheet")}>
                <ListItemIcon></ListItemIcon>
                <ListItemText
                  primary="TimeSheet"
                  style={{ position: "relative", left: "20px" }}
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/lmt/india")}>
                <ListItemIcon></ListItemIcon>
                <ListItemText
                  primary="Holidays"
                  style={{ position: "relative", left: "20px" }}
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/lmt/empolyeeSearch")}>
                <ListItemIcon></ListItemIcon>
                <ListItemText
                  primary="Employee  Search"
                  style={{ position: "relative", left: "20px" }}
                />
              </ListItemButton>
            </ListItem>
          </Collapse>
        </List>

        {user === "Manager" ? (
          <List style={{ position: "relative", bottom: "20px" }}>
            <ListItem disablePadding>
              <ListItemButton onClick={handleClick1}>
                <ManageAccountsIcon />
                <b
                  style={{
                    textAlign: "center",
                    position: "relative",
                    left: "20px"
                  }}
                >
                  Manager
                </b>
                <ListItemText
                  style={{
                    textAlign: "center",
                    position: "relative",
                    right: "50px"
                  }}
                />
                {open2 ? <ExpandLess /> : <ExpandMore />}
              </ListItemButton>
            </ListItem>
            <Collapse in={open2} timeout="auto" unmountOnExit>
              <ListItem disablePadding>
                <ListItemButton onClick={() => navigate("/lmt/leaveapproval")}>
                  <ListItemIcon></ListItemIcon>
                  <ListItemText
                    primary="Employee Leaves"
                    style={{ position: "relative", left: "20px" }}
                  />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton onClick={() => navigate("/lmt/ManagerCompoff")}>
                  <ListItemIcon></ListItemIcon>
                  <ListItemText
                    primary="Employee compoff"
                    style={{ position: "relative", left: "20px" }}
                  />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => navigate("/lmt/Employeetimesheet")}
                  style={{
                    whiteSpace: "nowrap",
                    position: "relative",
                    left: "20px"
                  }}
                >
                  <ListItemIcon></ListItemIcon>
                  <ListItemText primary="Employee Timesheet" />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton onClick={() => navigate("/lmt/MforgotSwipe")}>
                  <ListItemIcon></ListItemIcon>
                  <ListItemText
                    primary="Employee swipe data"
                    style={{
                      whiteSpace: "nowrap",
                      position: "relative",
                      left: "20px"
                    }}
                  />
                </ListItemButton>
              </ListItem>
            </Collapse>
            {/* <ListItem disablePadding>
            <ListItemButton onClick={handleClick2}>
              <ListItemText
                primary="CEO"
                style={{
                  textAlign: "center",
            
                }}
              />
              {open3 ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
          </ListItem>
          <Collapse in={open3} timeout="auto" unmountOnExit>
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => navigate("/lmt/compoffLeaveapprovals")}
              >
                <ListItemIcon></ListItemIcon>
                <ListItemText primary="Employee compoff Levae Approvals" />
              </ListItemButton>
            </ListItem>
          </Collapse> */}
          </List>
        ) : (
          ""
        )}

        <Divider />
      </Drawer>
      <Main open={open}>
        <DrawerHeader />

        <Outlet />
      </Main>
    </Box>
  );
};

const mapStateToProps = state => {
  return {
    user: state.user.group
  };
};

export default connect(mapStateToProps)(ButtonAppBar);
