import React from 'react';
import * as FaIcons from 'react-icons/fa';
import * as AiIcons from 'react-icons/ai';
import * as IoIcons from 'react-icons/io';
import * as RiIcons from 'react-icons/ri';
 

export const SidebarData = [  
  {
 

   
    title: 'Employee',
    path:  '',
    icon: <AiIcons.AiFillHome />,
    iconClosed: <RiIcons.RiArrowDownSFill />,
    iconOpened: <RiIcons.RiArrowUpSFill />,

   subNav: [
      {
        title: 'Leaves',
        path: '/lmt/createLeaves',
        icon: <AiIcons.AiFillCalendar />,
        
     
      },

      {
        title: 'Compoff',
        path: '/lmt/Applycompoff',
        icon: <AiIcons.AiFillAliwangwang />,
     
      
      },
   
      {
        title: 'ForgotSwipe',
        path: '/lmt/Swipe',
        icon: <AiIcons.AiFillAliwangwang />,
     
      
      }, 
      
      {
        title: 'Holidays',
        path: '/lmt/India',
        icon: <AiIcons.AiFillAliwangwang />,
     
      
      }, 
      {
        title: 'TimeSheet',
        path: '/lmt/Timesheet',
        icon: <AiIcons.AiFillAliwangwang />,
     
      
      },
       
    ]
  
  },
  // {
 
  //   title: 'Manager',
  //   path:  '',
  //   icon: <AiIcons.AiOutlineMan />,
  //   iconClosed: <RiIcons.RiArrowDownSFill />,
  //   iconOpened: <RiIcons.RiArrowUpSFill />,

  //  subNav: [
  //     {
  //       title: 'Emp_Leaves',
  //       path: '/lmt/createLeaves',
  //       icon: <AiIcons.  AiFillCalendar />,
     
      
  //     },

  //     {
  //       title: 'Emp_Compoff',
  //       path: '/lmt/Applycompoff',
  //       icon: <AiIcons. AiFillAliwangwang />,
       
      
  //     },
   
  //     {
  //       title: 'Emp_ForgotSwipe',
  //       path: '/lmt/Swipe',
  //       icon: <AiIcons. AiFillAliwangwang />,
     
      
  //     }, 
      
       
  //     {
  //       title: 'Emp_TimeSheet',
  //       path: '/lmt/Timesheet',
  //       icon: <AiIcons. AiFillAliwangwang />,
     
      
  //     },
       
  //   ]
  // },
   
];

// import React from "react";
// import ReactDOM from "react-dom";
// import Demo from "./demo";
// import HomeOutlinedIcon from "@material-ui/icons/HomeOutlined";
// import LocalLibraryOutlinedIcon from "@material-ui/icons/LocalLibraryOutlined";
// import TrendingUpOutlinedIcon from "@material-ui/icons/TrendingUpOutlined";
// import DescriptionOutlinedIcon from "@material-ui/icons/DescriptionOutlined";

// export const SidebarData = [
//   {
//     icon: <HomeOutlinedIcon />,
//     title: "Home",
//     items: []
//   },
//   {
//     icon: <LocalLibraryOutlinedIcon />,
//     title: "Education",
//     items: [
//       {
//         title: "Technical Analysis",
//         items: [
//           {
//             title: "The Dow Theory",
//             to: "/thedowtheory"
//           },
//           {
//             title: "Charts & Chart Patterns",
//             to: "/chart"
//           },
//           {
//             title: "Trend & Trend Lines",
//             to: "/trendlines"
//           },
//           {
//             title: "Support & Resistance",
//             to: "/sandr"
//           }
//         ]
//       },
//       {
//         title: "Fundamental Analysis",
//         items: [
//           {
//             title: "The Dow Theory1",
//             to: "/thedowtheory"
//           },
//           {
//             title: "Charts & Chart Patterns",
//             to: "/chart"
//           },
//           {
//             title: "Trend & Trend Lines",
//             to: "/trendlines"
//           },
//           {
//             title: "Support & Resistance",
//             to: "/sandr"
//           }
//         ]
//       },
//       {
//         title: "Elliot Wave Analysis",
//         items: [
//           {
//             title: "The Dow Theory",
//             to: "/thedowtheory"
//           },
//           {
//             title: "Charts & Chart Patterns",
//             to: "/chart"
//           },
//           {
//             title: "Trend & Trend Lines",
//             to: "/trendlines"
//           },
//           {
//             title: "Support & Resistance",
//             to: "/sandr"
//           }
//         ]
//       }
//     ]
//   },
//   {
//     icon: <TrendingUpOutlinedIcon />,
//     title: "Options"
//   },
//   {
//     icon: <DescriptionOutlinedIcon />,
//     title: "Blog"
//   }
// ];