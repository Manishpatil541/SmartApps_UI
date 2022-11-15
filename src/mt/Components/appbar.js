import * as React from "react";
import { connect } from "react-redux";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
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
import { useNavigate, Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import Collapse from "@mui/material/Collapse";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import SendIcon from "@mui/icons-material/Send";
import GridViewIcon from "@mui/icons-material/GridView";
import Select from "@mui/material/Select";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import Header from "../../login/frontPageHeader";
const drawerWidth = 300;
const top = 84;
const backgroundColor = "#fafafa";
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

const ExcelAppBar = ({ user }) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [open3, setOpen3] = useState(false);
  const [color, SetColorcompoff] = useState(true);
  const [colorleaves, SetColorleaves] = useState(false);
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
    <>
      <Header />
      <IconButton
            style={{position:"relative",bottom:"80px",left:"280px"}}
              component="div"
              color="inherit"
              aria-label="open drawer"
              edge="start"
            >
              <Select
                labelId="demo-simple-select-standard-label"
                id="demo-simple-select-standard"
                label=" "
                IconComponent={() => (
                  <GridViewIcon
                    sx={{ marginRight: "20px", backgroundColor: "white" }}
                  />
                )}
              >
                <MenuItem value={10} onClick={() => navigate("/")}>
                  HOME PAGE
                </MenuItem>
                <MenuItem value={20} onClick={() => navigate("/crm")}>
                  CRM
                </MenuItem>
                <MenuItem value={30} onClick={() => navigate("/pmt")}>
                  PMT
                </MenuItem>
                <MenuItem value={40} onClick={() => navigate("/lmt")}>
                  LMT
                </MenuItem>
              </Select>
            </IconButton>
      <Box sx={{ display: "flex" }}>
        <CssBaseline />
        
        <Button
          style={{
            height: "50px",
            boxShadow: "6px 6px #f5f5f5",
            position:"relative",
            bottom:"72px"
          }}
          onClick={handleDrawerOpen}
          variant="contained"
          href="#contained-buttons"
        >
          {" "}
          <KeyboardDoubleArrowRightIcon
            style={{
              fontSize: "30px"
            }}
          />
        </Button>
        <Drawer
          sx={{
            width: drawerWidth,
            top: top,
            flexShrink: 0,

            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              top: top,
              backgroundColor: backgroundColor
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
                  Human Resources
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
                <ListItemButton onClick={() => navigate("/mt/consolidated")}>
                  <ListItemIcon></ListItemIcon>
                  <ListItemText
                    primary="Consolidated timesheet"
                    style={{ position: "relative", left: "20px" }}
                  />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton onClick={() => navigate("/mt/dynamic")}>
                  <ListItemIcon></ListItemIcon>
                  <ListItemText
                    primary="Consolidated timesheet1"
                    style={{ position: "relative", left: "20px" }}
                  />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton onClick={() => navigate("/mt/confrimTrainee")}>
                  <ListItemIcon></ListItemIcon>
                  <ListItemText
                    primary="Confirm Trainee"
                    style={{ position: "relative", left: "20px" }}
                  />
                </ListItemButton>
              </ListItem>
            </Collapse>
          </List>

          <Divider />
        </Drawer>
        <Main open={open}>
          <DrawerHeader />

          <Outlet />
        </Main>
      </Box>
    </>
  );
};



export default ExcelAppBar;
