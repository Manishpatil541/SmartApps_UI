import React from "react";
import { useNavigate } from "react-router-dom";
import { Menubar } from "primereact/menubar";
import { InputText } from "primereact/inputtext";
import { Link } from "react-router-dom";
import { logout } from "../../../login/actions/auth";
import { connect } from "react-redux";

import "./Header.css";
import logo from "../../../assets/smartenovations.png";

const Header = ({ logout} ) => {
  const navigate = useNavigate();

  const items = [
    {
      // label: "Home",
      icon: "pi pi-th-large",
      items: [
        {
          label: "Smart_LMT",

          command: () => navigate("/lmt/createLeaves"),
        },

        {
          label: "Miscellaneous Tools",

          command: () => navigate("/mt/addholiday"),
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
    // {
    //   label: "Create Project Code",
    //   // command: () => navigate("/pmt/createprojectcode"),
    //   items: [
    //     {
    //       label: "Create Project Code",

    //       command: () => navigate("/pmt/createprojectcode"),
    //     },
    //     {
    //       label: "Assign Project Code",

    //       command: () => navigate("/pmt/assignprojectcode"),
    //     },
    //   ],
    // },
    {
      label: "Create Project Code",

      command: () => navigate("/pmt/createprojectcode"),
    },
    {
      label: "Assign Project Code",

      command: () => navigate("/pmt/assignprojectcode"),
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
      items: [
        {
          label: "Employee Confirmation",
          command: () => navigate("/pmt/employeeconfirmation"),
        },
        {
          label: "View Employee Confirmation Details",
          command: () => navigate("/pmt/employeeconfirmationdetails"),
        },
        {
          label: "PDF",
          command: () => navigate("/pmt/pdf"),
        },
      ],
      
    },
    {
      label: "Profile",
      items: [
        {
          label: "Profile",
          icon: "pi pi-user",
          command: () => navigate("/user-profile/*"),
        },
        {
          label: "Change Password",
          icon: "pi pi-key",
          command: () => navigate("/change_password"),
        },
        {
          label: "Log Out",
          icon: "pi pi-power-off",
          command: () => logout("/login"),
        },
      ],
    },
  ];

  const start = (
    <div>
      <img
        alt="logo"
        src={logo}
        height="40"
        id="header-logo"
        className="mr-2"
      ></img>
      <Link className="nav-bar-link" style={{ textDecoration: "none" }} to="/">
        SMART PMT
      </Link>
    </div>
  );

  const end = <InputText placeholder="Search" type="text" />;

  return (
    <div>
      <div style={{ width: "100%" }} className="card">
        <Menubar model={items} start={start} />
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(Header);
