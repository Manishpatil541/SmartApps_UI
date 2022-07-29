import React from 'react';
import * as FaIcons from 'react-icons/fa';
import * as AiIcons from 'react-icons/ai';
import * as IoIcons from 'react-icons/io';
import * as RiIcons from 'react-icons/ri';

export const SidebarData = [
  {
    title: 'Employee',
    path: '',
    icon: <AiIcons.AiFillHome />,
    iconClosed: <RiIcons.RiArrowDownSFill />,
    iconOpened: <RiIcons.RiArrowUpSFill />,

    subNav: [
      {
        title: 'Leaves',
        path: '/lmt/createLeaves',
        icon: <IoIcons.IoIosPaper />
      },
      {
        title: 'Compoff',
        path: '',
        icon: <IoIcons.IoIosPaper />
      },
      {
        title: 'Forgot swipe',
        path: '',
        icon: <IoIcons.IoIosPaper />
      },
      {
        title: 'Timesheet',
        path: '',
        icon: <IoIcons.IoIosPaper />
      },
      {
        title: 'Holidays',
        path: '',
        icon: <IoIcons.IoIosPaper />
      }
    ]
  },
  {
    title: 'Manager',
    path: '',
    icon: <IoIcons.IoIosPaper />,
    iconClosed: <RiIcons.RiArrowDownSFill />,
    iconOpened: <RiIcons.RiArrowUpSFill />,

    subNav: [
      {
        title: 'Employee leaves',
        path: '/reports/reports1',
        icon: <IoIcons.IoIosPaper />,
        cName: 'sub-nav'
      },
      {
        title: 'Employee compoff',
        path: '/reports/reports2',
        icon: <IoIcons.IoIosPaper />,
        cName: 'sub-nav'
      },
      {
        title: 'Employee timesheet',
        path: '/reports/reports3',
        icon: <IoIcons.IoIosPaper />
      },
      {
        title: 'Employee swipedata',
        path: '/reports/reports3',
        icon: <IoIcons.IoIosPaper />
      }
    ]
  },
  
];