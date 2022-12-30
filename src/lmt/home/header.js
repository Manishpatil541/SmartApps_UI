import React, { useContext, useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Menubar } from "primereact/menubar";
import { InputText } from "primereact/inputtext";
import { Link } from "react-router-dom";
import logo from "../../assets/smartenovations.png";
import { UserContext } from "../../providers/UserProvider";
import Header from "../../login/frontPageHeader";
import { logout } from "../../login/actions/auth";
import { connect } from "react-redux";
import PolicyService from "../../mt/policy/policyservice";

const payslipservice = new PolicyService();

const HeaderLMT = ({ logout, isAuthenticated, user }) => {
  const navigate = useNavigate();
  const users = useContext(UserContext);

  const [profileDetail, setProfileDetail] = useState({});

  const getProfile = React.useCallback(() => {
    if (user) {
      payslipservice
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  useEffect(() => {
    getProfile();
  }, [getProfile]);

  let userRole = profileDetail.role;

  let items;
  if (
    userRole === "HR Admin" ||
    userRole === "Admin" ||
    userRole === "CEO" ||
    userRole === "Program Manager"
  ) {
    items = [
      {
        icon: "pi pi-th-large",
        items: [
          {
            label: "Smart CRM",
            command: () => navigate("/crm"),
          },
          {
            label: "Smart PMT",
            command: () => navigate("/pmt/projecreate"),
          },
          {
            label: "Miscellaneous Tools",
            command: () => navigate("/mt/addholiday"),
          },
        ],
      },

      {
        label: "Leaves",
        command: () => navigate("/lmt/createLeaves"),
      },
      {
        label: "Compoff",
        command: () => navigate("/lmt/compoff"),
      },
      {
        label: "Forgot Swipe",
        command: () => navigate("/lmt/Swipe"),
      },

      {
        label: "TimeSheet",
        command: () => navigate("/lmt/timesheet"),
      },
      {
        label: "Holidays",
        command: () => navigate("/lmt/holiday"),
      },
      {
        label: "Employee  Search",
        command: () => navigate("/lmt/empolyeeSearch"),
      },
      {
        label: "Employee Reports",
        items: [
          {
            label: "Employee Leaves",

            command: () => navigate("/lmt/leaveapproval"),
          },
          {
            label: "Employee compoff",

            command: () => navigate("/lmt/ManagerCompoff"),
          },

          {
            label: "Employee Timesheet",

            command: () => navigate("/lmt/Employeetimesheet"),
          },
          {
            label: "Employee swipe data",

            command: () => navigate("/lmt/ManagerForgotSwipe"),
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
            icon: "pi pi-unlock",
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
  } else if (userRole === "Technical Manager") {
    items = [
      {
        icon: "pi pi-th-large",
        items: [
          {
            label: "Smart PMT",
            command: () => navigate("/pmt/projecreate"),
          },
          {
            label: "Miscellaneous Tools",
            command: () => navigate("/mt/addholiday"),
          },
        ],
      },
      {
        label: "Leaves",
        command: () => navigate("/lmt/createLeaves"),
      },
      {
        label: "Compoff",
        command: () => navigate("/lmt/compoff"),
      },
      {
        label: "Forgot Swipe",
        command: () => navigate("/lmt/Swipe"),
      },

      {
        label: "TimeSheet",
        command: () => navigate("/lmt/timesheet"),
      },
      {
        label: "Holidays",
        command: () => navigate("/lmt/holiday"),
      },
      {
        label: "Employee  Search",
        command: () => navigate("/lmt/empolyeeSearch"),
      },
      {
        label: "Employee Reports",
        items: [
          {
            label: "Employee Leaves",

            command: () => navigate("/lmt/leaveapproval"),
          },
          {
            label: "Employee compoff",

            command: () => navigate("/lmt/ManagerCompoff"),
          },

          {
            label: "Employee Timesheet",

            command: () => navigate("/lmt/Employeetimesheet"),
          },
          {
            label: "Employee swipe data",

            command: () => navigate("/lmt/ManagerForgotSwipe"),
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
  } else if (userRole === "BDE Manager") {
    items = [
      {
        icon: "pi pi-th-large",
        items: [
          {
            label: "Smart CRM",
            command: () => navigate("/crm"),
          },
          {
            label: "Miscellaneous Tools",
            command: () => navigate("/mt/addholiday"),
          },
        ],
      },
      {
        label: "Leaves",
        command: () => navigate("/lmt/createLeaves"),
      },
      {
        label: "Compoff",
        command: () => navigate("/lmt/compoff"),
      },
      {
        label: "Forgot Swipe",
        command: () => navigate("/lmt/Swipe"),
      },

      {
        label: "TimeSheet",
        command: () => navigate("/lmt/timesheet"),
      },
      {
        label: "Holidays",
        command: () => navigate("/lmt/holiday"),
      },
      {
        label: "Employee  Search",
        command: () => navigate("/lmt/empolyeeSearch"),
      },
      {
        label: "Employee Reports",
        items: [
          {
            label: "Employee Leaves",

            command: () => navigate("/lmt/leaveapproval"),
          },
          {
            label: "Employee compoff",

            command: () => navigate("/lmt/ManagerCompoff"),
          },

          {
            label: "Employee Timesheet",

            command: () => navigate("/lmt/Employeetimesheet"),
          },
          {
            label: "Employee swipe data",

            command: () => navigate("/lmt/ManagerForgotSwipe"),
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
  } else if (userRole === "Employee" || userRole === "HR") {
    items = [
      {
        icon: "pi pi-th-large",
        items: [
          {
            label: "Miscellaneous Tools",

            command: () => navigate("/mt/addholiday"),
          },
        ],
      },
      {
        label: "Leaves",
        command: () => navigate("/lmt/createLeaves"),
      },
      {
        label: "Compoff",
        command: () => navigate("/lmt/compoff"),
      },
      {
        label: "Forgot Swipe",
        command: () => navigate("/lmt/Swipe"),
      },

      {
        label: "TimeSheet",
        command: () => navigate("/lmt/timesheet"),
      },
      {
        label: "Holidays",
        command: () => navigate("/lmt/holiday"),
      },
      {
        label: "Employee  Search",
        command: () => navigate("/lmt/empolyeeSearch"),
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
  } else if (userRole === "BDE" || userRole === "Finance") {
    items = [
      {
        icon: "pi pi-th-large",
        items: [
          {
            label: "Smart CRM",
            command: () => navigate("/crm"),
          },
          {
            label: "Miscellaneous Tools",
            command: () => navigate("/mt/addholiday"),
          },
        ],
      },
      {
        label: "Leaves",
        command: () => navigate("/lmt/createLeaves"),
      },
      {
        label: "Compoff",
        command: () => navigate("/lmt/compoff"),
      },
      {
        label: "Forgot Swipe",
        command: () => navigate("/lmt/Swipe"),
      },

      {
        label: "TimeSheet",
        command: () => navigate("/lmt/timesheet"),
      },
      {
        label: "Holidays",
        command: () => navigate("/lmt/holiday"),
      },
      {
        label: "Employee  Search",
        command: () => navigate("/lmt/empolyeeSearch"),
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
  }

  const start = (
    <div>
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
    </div>
  );
  return (
    <div>
      <Menubar model={items} start={start} />
    </div>
  );
};

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(HeaderLMT);
