import React from 'react';
import * as FaIcons from 'react-icons/fa';
import * as AiIcons from 'react-icons/ai';
import * as IoIcons from 'react-icons/io';
import * as RiIcons from 'react-icons/ri';
import { classNames } from 'primereact/utils/utils';
 

export const SidebarData = [
    
    
  {
 
    
    title: 'Employee  ',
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
        title: 'Halfday',
        path: '/lmt/createLeaves',
        icon: <AiIcons.AiFillAliwangwang />,
     
      
      },
    {
        title: 'Halfday',
        path: '/lmt/createLeaves',
        icon: <AiIcons.AiFillAliwangwang />,
     
      
      },
      {
        title: 'Leave Availability',
        path: '/lmt/createLeaves',
        icon: <AiIcons.AiFillCalendar />,

                
      }, 
       
    ]
  },

  {
 

    title: 'CompOff',
    path:  '',
    icon: <AiIcons.AiFillHome />,
    iconClosed: <RiIcons.RiArrowDownSFill />,
    iconOpened: <RiIcons.RiArrowUpSFill />,
    subNav: [
        {
          title: 'Apply_Compoff',
          path: '/lmt/Applycompoff',
          icon: <AiIcons.AiFillCalendar />,
  
                  
        },
  
        {
          title: 'Available_Compoff',
          path: '/lmt/Applycompoff',
          icon: <AiIcons.AiFillAliwangwang />,
       
        
        },
     
         
        {
            title: 'Compoff_History',
            path: '/lmt/Applycompoff',
            icon: <AiIcons.AiFillAliwangwang />,
         
          
          },
      ]
  },
  {
    title: 'ForgotSwipe',
    path:  '',
    icon: <AiIcons.AiFillHome />,
    iconClosed: <RiIcons.RiArrowDownSFill />,
    iconOpened: <RiIcons.RiArrowUpSFill />,
    subNav: [
        {
          title: 'ForgotSwipe',
          path: '/lmt/Swipe',
          icon: <AiIcons.AiFillCalendar />,
  
                  
        },
  
       
      ]
  },{
    title: 'Timesheet',
    path:  '',
    icon: <AiIcons.AiFillHome />,
    iconClosed: <RiIcons.RiArrowDownSFill />,
    iconOpened: <RiIcons.RiArrowUpSFill />,
    subNav: [
        {
          title: 'Timesheet',
          path: '/lmt/Timesheet',
          icon: <AiIcons.AiFillCalendar />,
  
                  
        },
  
       
      ]
  },{
    title: 'Holidays',
    path:  '',
    icon: <AiIcons.AiFillHome />,
    iconClosed: <RiIcons.RiArrowDownSFill />,
    iconOpened: <RiIcons.RiArrowUpSFill />,
    subNav: [
        {
          title: 'Holidays',
          path: '/lmt/India',
          icon: <AiIcons.AiFillCalendar />,
  
                  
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