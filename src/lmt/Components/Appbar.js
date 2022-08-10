// import * as React from 'react';
// import AppBar from '@mui/material/AppBar';
// import Box from '@mui/material/Box';
// import Toolbar from '@mui/material/Toolbar';
// import Typography from '@mui/material/Typography';
// import Button from '@mui/material/Button';
// import IconButton from '@mui/material/IconButton';
// import MenuIcon from '@mui/icons-material/Menu';
// import { useNavigate } from "react-router-dom";
// import Grid from '@mui/material/Grid';
// import VerticalTabs from "../Components/vertical";
// import List from '@mui/material/List';
// import ListItem from '@mui/material/ListItem';
// import ListItemButton from '@mui/material/ListItemButton';
// import ListItemIcon from '@mui/material/ListItemIcon';
// import ListItemText from '@mui/material/ListItemText';
// import Divider from '@mui/material/Divider';
// import InboxIcon from '@mui/icons-material/Inbox';
// import DraftsIcon from '@mui/icons-material/Drafts';
 
// export default function ButtonAppBar(props) {
//     const navigate = useNavigate();
//     const { onDrawerToggle } = props;
//     return (  
//         <div>

 
//         <Box sx = {
//             { flexGrow: 1, width: "100%" } } >
    
//     < AppBar position = "sticky" >
       
//     <Toolbar >
         
//     <Grid container spacing = { 1 }
//         alignItems = "center" >
       
//        <Grid sx = {
//             { display: { sm: 'block', xs: 'block', md: 'block', lg: 'none', xl: 'none' } } }
//         item >


       
// <IconButton size = "large"
//         edge = "start"
//         color = "inherit"
//         aria-label = "menu"


//         // sx={{ mr: 2 }}
//         >
      
//       < MenuIcon />

        
//       </IconButton>

       
//       </Grid>  
//       < Typography variant = "h6"
//         component = "div"
//         sx = {
//             { flexGrow: 1, } } >
//         Smart enovations 
//         </Typography>  
//         </Grid> 
//         </Toolbar> 
//         </AppBar> 
//         </Box>
//         <Box sx={{ width: '100%', maxWidth: 240, bgcolor: '#f5f5f5' }}>
//         <nav aria-label="main mailbox folders">
//           <List  sx = {{ display: {sm: 'none', xs: 'none', md: 'block', lg: 'block', xl: 'block' } }}>
//               <Typography>Employee</Typography>
//             <ListItem disablePadding>
//               <ListItemButton  onClick={() => navigate("/lmt/responsive" )} >
//                 <ListItemIcon>
//                   <InboxIcon />
//                 </ListItemIcon>
//                 <ListItemText primary="Leaves" />
//               </ListItemButton>
//             </ListItem>
//             <ListItem disablePadding>
//               <ListItemButton onClick={() => navigate("/lmt/applycompoff" )}>
//                 <ListItemIcon>
//                   <DraftsIcon />
//                 </ListItemIcon>
//                 <ListItemText primary="Compoff" />
//               </ListItemButton>
//             </ListItem>
//             <ListItem disablePadding>
//               <ListItemButton onClick={() => navigate("/lmt/Swipe" )}>
//                 <ListItemIcon>
//                   <DraftsIcon />
//                 </ListItemIcon>
//                 <ListItemText primary="Forgot swipe " />
//               </ListItemButton>
//             </ListItem>
            
//             <ListItem disablePadding>
//               <ListItemButton onClick={() => navigate("/lmt/timesheet" )}>
//                 <ListItemIcon>
//                   <DraftsIcon />
//                 </ListItemIcon>
//                 <ListItemText primary="Timesheet" />
//               </ListItemButton>
//             </ListItem>
//             <ListItem disablePadding>
//               <ListItemButton onClick={() => navigate("/lmt/india" )}>
//                 <ListItemIcon>
//                   <DraftsIcon />
//                 </ListItemIcon>
//                 <ListItemText primary="Holiday" />
//               </ListItemButton>
//             </ListItem>
//             <Typography>Employee</Typography>
//             <ListItem disablePadding>
//               <ListItemButton  onClick={() => navigate("/lmt/responsive" )} >
//                 <ListItemIcon>
//                   <InboxIcon />
//                 </ListItemIcon>
//                 <ListItemText primary="Leaves" />
//               </ListItemButton>
//             </ListItem>
//             <ListItem disablePadding>
//               <ListItemButton onClick={() => navigate("/lmt/applycompoff" )}>
//                 <ListItemIcon>
//                   <DraftsIcon />
//                 </ListItemIcon>
//                 <ListItemText primary="Compoff" />
//               </ListItemButton>
//             </ListItem>
//             <ListItem disablePadding>
//               <ListItemButton onClick={() => navigate("/lmt/Swipe" )}>
//                 <ListItemIcon>
//                   <DraftsIcon />
//                 </ListItemIcon>
//                 <ListItemText primary="Forgot swipe " />
//               </ListItemButton>
//             </ListItem>
            
//             <ListItem disablePadding>
//               <ListItemButton onClick={() => navigate("/lmt/timesheet" )}>
//                 <ListItemIcon>
//                   <DraftsIcon />
//                 </ListItemIcon>
//                 <ListItemText primary="Timesheet" />
//               </ListItemButton>
//             </ListItem>
//             <ListItem disablePadding>
//               <ListItemButton onClick={() => navigate("/lmt/india" )}>
//                 <ListItemIcon>
//                   <DraftsIcon />
//                 </ListItemIcon>
//                 <ListItemText primary="Holiday" />
//               </ListItemButton>
//             </ListItem>
//           </List>
//         </nav>
//         <Divider />
        
//       </Box>
//       </div>
//     );
// }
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

const drawerWidth = 240;

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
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
    width: `calc(100% - ${drawerWidth}px)`,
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

export default function ButtonAppBar() {
    const navigate = useNavigate();
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);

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
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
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
              <ListItemButton    >
                <ListItemIcon>
                   <InboxIcon />
                 </ListItemIcon>
                 <ListItemText primary="Employee" />
               </ListItemButton>
           </ListItem>
           <ListItem disablePadding>
               <ListItemButton onClick={() => navigate("/lmt/createLeaves" )}>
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
        </List>
        <Divider />
         
      </Drawer>
      <Main open={open}>
        <DrawerHeader />
         
      </Main>
    </Box>
  );
}
