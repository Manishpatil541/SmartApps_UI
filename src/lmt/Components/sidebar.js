import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import { useNavigate } from "react-router-dom";
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import Collapse from '@mui/material/Collapse';
import {
  BrowserRouter as Router,
  Outlet,
  Route,
  Routes,
  // useRouteMatch
} from "react-router-dom";
const drawerWidth = 240;
const top=66;

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
    marginTop: `-${top}px`,
    ...(open && {
      transition: theme.transitions.create('margin', {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
      }),
      marginLeft: 0,
      
    }),
  }),
);

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  transition: theme.transitions.create(['margin', 'width'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    // width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: `${drawerWidth}px`,
    transition: theme.transitions.create(['margin', 'width'], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: 'flex-end',
}));

export default function MiniDrawer() {
    const navigate = useNavigate();
  const theme = useTheme();
  const [open, setOpen] = React.useState(true);
  const [item, setItem] = React.useState(true);
  const [value, setvalue] = React.useState(true);

  const handleClick = () => {
    setItem(!item);
  };

  const handleClick1 = () => {
    setvalue(!value);
  };

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{ mr: 2, ...(open && { display: 'none' }) }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            Smart Enovations
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        sx={{
          width: drawerWidth,
          top:top,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            top:top,
            boxSizing: 'border-box',
          },
        }}
        variant="persistent"
        anchor="left"
        open={open}
      >
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose}>
            {theme.direction === 'ltr' ? <ChevronLeftIcon /> : <ChevronRightIcon />}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List>
        <ListItem disablePadding>
              <ListItemButton  onClick={handleClick}>
                <ListItemIcon>
                   <InboxIcon />
                 </ListItemIcon>
                 <ListItemText primary="Employee" />
                 {item ? <ExpandLess /> : <ExpandMore />}
               </ListItemButton>
           </ListItem>
           <Collapse in={item} timeout="auto" unmountOnExit>
           <ListItem disablePadding>
               <ListItemButton onClick={() => navigate("/lmt/createleaves" )}>
                 <ListItemIcon>
                  
                </ListItemIcon>
                 <ListItemText primary="Leaves" />
               </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
               <ListItemButton onClick={() => navigate("/lmt/applycompoff" )}>
                 <ListItemIcon>
                  
                </ListItemIcon>
                 <ListItemText primary="Compoff" />
               </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
               <ListItemButton onClick={() => navigate("/lmt/Swipe" )}>
                 <ListItemIcon>
                  
                </ListItemIcon>
                 <ListItemText primary="Forgot Swipe" />
               </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
               <ListItemButton onClick={() => navigate("/lmt/timesheet" )}>
                 <ListItemIcon>
                  
                </ListItemIcon>
                 <ListItemText primary="TimeSheet" />
               </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
               <ListItemButton onClick={() => navigate("/lmt/india" )}>
                 <ListItemIcon>
                  
                </ListItemIcon>
                 <ListItemText primary="Holidays" />
               </ListItemButton>
            </ListItem>
            </Collapse>
        </List>
        <Divider />
        <List>
        <ListItem disablePadding>
               <ListItemButton onClick={handleClick1}>
                 <ListItemIcon >
                 <InboxIcon />
                </ListItemIcon>
                 <ListItemText primary="Manager" />
                 {value ? <ExpandLess /> : <ExpandMore />}
               </ListItemButton>
            </ListItem>
            <Collapse in={value} timeout="auto" unmountOnExit>
            <ListItem disablePadding>
               <ListItemButton onClick={() => navigate("/lmt/leaveapproval" )}>
                 <ListItemIcon>
                  
                </ListItemIcon>
                 <ListItemText primary="Employee Leaves" />
               </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
               <ListItemButton onClick={() => navigate("/lmt/createleaves" )}>
                 <ListItemIcon>
                  
                </ListItemIcon>
                 <ListItemText primary="Employee compoff" />
               </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
               <ListItemButton onClick={() => navigate("/lmt/Employeetimesheet " )}>
                 <ListItemIcon>
                  
                </ListItemIcon>
                 <ListItemText primary="Employee Timesheet"  sx={{whiteSpace:"nowrap"}}/>
               </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
               <ListItemButton onClick={() => navigate("/lmt/createleaves" )}>
                 <ListItemIcon>
                  
                </ListItemIcon>
                 <ListItemText primary="Employee swipe data " sx={{whiteSpace:"nowrap"}} />
               </ListItemButton>
            </ListItem>
            </Collapse>
      </List>
      </Drawer>
      
      <Main open={open}>
        <DrawerHeader />
        <Outlet/>
      </Main>
    </Box>
  );
}