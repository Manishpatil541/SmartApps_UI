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
        icon: <AiIcons. AiFillAliwangwang />,
     
      
      }, 
      {
        title: 'TimeSheet',
        path: '/lmt/Timesheet',
        icon: <AiIcons. AiFillAliwangwang />,
     
      
      },
       
    ]
  },
  {
 
    title: 'Manager',
    path:  '',
    icon: <AiIcons.AiOutlineMan />,
    iconClosed: <RiIcons.RiArrowDownSFill />,
    iconOpened: <RiIcons.RiArrowUpSFill />,

   subNav: [
      {
        title: 'Emp_Leaves',
        path: '/lmt/createLeaves',
        icon: <AiIcons.  AiFillCalendar />,
     
      
      },

      {
        title: 'Emp_Compoff',
        path: '/lmt/Applycompoff',
        icon: <AiIcons. AiFillAliwangwang />,
       
      
      },
   
      {
        title: 'Emp_ForgotSwipe',
        path: '/lmt/Swipe',
        icon: <AiIcons. AiFillAliwangwang />,
     
      
      }, 
      
       
      {
        title: 'Emp_TimeSheet',
        path: '/lmt/Timesheet',
        icon: <AiIcons. AiFillAliwangwang />,
     
      
      },
       
    ]
  },
   
];