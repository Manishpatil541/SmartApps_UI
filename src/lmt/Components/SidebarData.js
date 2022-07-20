import React from 'react';
import * as FaIcons from 'react-icons/fa';
import * as AiIcons from 'react-icons/ai';
import * as IoIcons from 'react-icons/io';
import * as RiIcons from 'react-icons/ri';

export const SidebarData = [
  {
    title: 'Leaves',
    path:  "",
    // icon: <AiIcons.AiFillHome />,
    iconClosed: <RiIcons.RiArrowDownSFill />,
    iconOpened: <RiIcons.RiArrowUpSFill />,

    

    subNav: [
      // {
      //   title: 'Leaves',
      //   path: 'Overview/',
      //   // icon: <IoIcons.IoIosPaper />
      // },
      {
        title: 'Leave Application',
        path: '/overview/revenue',
        // icon: <IoIcons.IoIosPaper />
      },
      {
        title: 'Fullday',
        path: '/overview/revenue',
        // icon: <IoIcons.IoIosPaper />
      },
      {
        title: 'Halfday',
        path: '/overview/revenue',
        // icon: <IoIcons.IoIosPaper />
      },
      {
        title: 'Leave Availability',
        path: '/overview/revenue',
        // icon: <IoIcons.IoIosPaper />
      }
    ]
  
  },
  {
    title: 'Compoff',
    path: '',
    // icon: <IoIcons.IoIosPaper />,
    iconClosed: <RiIcons.RiArrowDownSFill />,
    iconOpened: <RiIcons.RiArrowUpSFill />,

    subNav: [
      {
        title: 'Apply Compoff',
        path: '/reports/reports1',
        // icon: <IoIcons.IoIosPaper />,
        cName: 'sub-nav'
      },
      {
        title: 'Avail Compoff',
        path: '/reports/reports2',
        // icon: <IoIcons.IoIosPaper />,
        cName: 'sub-nav'
      },
      {
        title: 'Compoff Availability',
        path: '/reports/reports3',
        // icon: <IoIcons.IoIosPaper />
      }
    ]
  },
  {
    title: 'Forgot Swipe',
    path: '',
    // icon: <FaIcons.FaCartPlus />,
    iconClosed: <RiIcons.RiArrowDownSFill />,
    iconOpened: <RiIcons.RiArrowUpSFill />,

    subNav: [
      {
        title: 'In Time',
        // path: '/reports/reports1',
        // icon: <IoIcons.IoIosPaper />,
        cName: 'sub-nav'
      },
      {
        title: 'out time',
        // path: '/reports/reports1',
        // icon: <IoIcons.IoIosPaper />,
        cName: 'sub-nav'
      },
      {
        title: 'In out Time',
        // path: '/reports/reports1',
        // icon: <IoIcons.IoIosPaper />,
        cName: 'sub-nav'
      },
      {
        title: 'ODD',
        // path: '/reports/reports1',
        // icon: <IoIcons.IoIosPaper />,
        cName: 'sub-nav'
      },
    ]
  },
  {
    title: 'Timesheet',
    path: '/',
    // icon: <IoIcons.IoMdPeople />
  },

  {
    title: 'Holidays',
    path: '/team',
    // icon: <IoIcons.IoMdPeople />
  },

  {
    title: 'Leaves',
    path:  "",
    // icon: <AiIcons.AiFillHome />,
    iconClosed: <RiIcons.RiArrowDownSFill />,
    iconOpened: <RiIcons.RiArrowUpSFill />,
  }
];