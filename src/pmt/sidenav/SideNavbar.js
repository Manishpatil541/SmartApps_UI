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
import { Menubar } from "primereact/menubar";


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

export default function SideNavbarHeader() {

    const navigate = useNavigate();

    const theme = useTheme();
    const [open, setOpen] = React.useState(false);

    const handleDrawerOpen = () => {
        setOpen(true);
    };

    const handleDrawerClose = () => {
        setOpen(false);
    };

    const items = [
        {
            // label: "Home",
            icon: "pi pi-th-large",
            items: [
                {
                    label: "Smart_CRM",

                    command: () => navigate("/crm"),
                },
                {
                    label: "Smart_LMT",

                    command: () => navigate("/lmt"),
                },

                {
                    label: "Miscellaneous Tools",

                    // command: () => navigate("/lmt"),
                },
            ],
        },

        {
            label: " Project Create",
            command: () => navigate("/pmt/projecreate"),
        },
        {
            label: "Assign Roles",
            command: () => navigate("/pmt/asignroles"),
        },
        {
            label: "Create Project Code",
            // command: () => navigate("/pmt/createprojectcode"),
            items: [
                {
                    label: "Create Project Code",

                    command: () => navigate("/pmt/createprojectcode"),
                },
                {
                    label: "Assign Project Code",

                    command: () => navigate("/pmt/assignprojectcode"),
                }
            ]
        },

        {
            label: "Project Report",
            command: () => navigate("/pmt/projectreport"),
        },
        {
            label: "TimeSheet Activities",
            command: () => navigate("/pmt/timesheetactivity"),
        },
        {
            label: "Employee Confirmation",
            command: () => navigate("/pmt/employeeconfirmation"),
        },

    ];

    const items1 = [
        {
            label: " Project Create",
            path: "/pmt/projecreate"
        },
        {
            label: "Assign Roles",
            path: "/pmt/asignroles"
        },
        {
            label: "Create Project Code",
            path: "/pmt/createprojectcode"
        },
        {
            label: "Assign Project Code",
            path: "/pmt/assignprojectcode"
        },
        {
            label: "Project Report",
            path: "/pmt/projectreport"
        },
        {
            label: "TimeSheet Activities",
            path: "/pmt/timesheetactivity"

        },
        {
            label: "Employee Confirmation",
            path: "/pmt/employeeconfirmation"

        }
    ];


    return (
        <Box sx={{ display: 'flex' }}>
            {/* <CssBaseline /> */}
            <AppBar position="fixed" open={open}>
                <Toolbar >
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        onClick={handleDrawerOpen}
                        edge="start"
                        sx={{ mr: 1, ...(open && { display: 'none' }) }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography variant="h6" noWrap component="div">
                        Persistent drawer
                    </Typography>
                </Toolbar>
            </AppBar>
            <Drawer
                sx={{
                    color: "#00bcd4",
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
                <DrawerHeader sx={{ backgroundColor: "#00bfa5" }}>
                    <IconButton onClick={handleDrawerClose}>
                        {theme.direction === 'ltr' ? <ChevronLeftIcon /> : <ChevronRightIcon />}
                    </IconButton>
                </DrawerHeader>
                <Divider />
                <List>
                    {items1.map((text, index) => (
                        <ListItem key={text.label} disablePadding>
                            <ListItemButton onClick={() => navigate(text.path)} sx={{ color: "#212121" }}>
                                <ListItemIcon sx={{ color: "#00bfa5" }} >
                                    {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                                </ListItemIcon>
                                <ListItemText primary={text.label} />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>

                <Divider />
            </Drawer>
            <Main open={open}>
                <DrawerHeader />
            </Main>
        </Box>
    );
}
