
import React from "react";
import { useNavigate } from "react-router-dom";
import { Menubar } from "primereact/menubar";
import { InputText } from "primereact/inputtext";
import { Link } from "react-router-dom";
import "./header.css"
import logo from "../../../src/assets/smartenovations.png";
import GridViewIcon from '@mui/icons-material/GridView';

const Header = () => {
  const navigate = useNavigate();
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
          label: "Smart_PMT",
           
          command: () => navigate("/pmt/projecreate"),
        },
       
        {
          label: "Miscellaneous Tools",
           
          // command: () => navigate("/lmt"),
        },

      ],
    },
    // {
    //   label: "Create Project",
    //   command: () => navigate("/pmt/createproject"),
    // },
   
    {
      label: " Leaves",
      command: () => navigate("/lmt/createLeaves"),
    },
    {
      label: "Comp-Off",
      command: () => navigate("/lmt/Applycompoff"),
    },
    {
      label: "Forgot-Swipe",
      command: () => navigate("/lmt/Swipe"),
    },
    {
      label: "TimeSheet",
      command: () => navigate("/lmt/Timesheet"),
    },
    {
      label: "Holidays",
      command: () => navigate("/lmt/India")
    },
    {
      label: "Employee-Search",
      command: () => navigate("/lmt/EmpolyeeSearch")
    },
    {
      label: "Manager",
   
      items: [
        {
          label: "M_Employee Leaves",
           
          command: () => navigate("/lmt/Leaveapproval"),
        },
        {
          label: "M_ForgotSwipe",
           
          command: () => navigate("/lmt/MForgotSwipe"),
        },
        {
          label: "M_Employee CompOff",
         
          command: () => navigate("/lmt/Mcompoff"),
        },
      ],
    },
  ];

  const start = (
    <>
      <img
        alt="logo"
        src={logo}
        height="40"
        id="header-logo"
        className="mr-2"
      ></img>
      <Link className="nav-bar-link" to="/">
        SMART LMT
      </Link>
    </>
  );

  const end = <InputText placeholder="Search" type="text" />;

  return (
    <div>
      <div className="card" >
        <Menubar model={items} start={start}  />
      </div>
    </div>
  );
};

export default Header;