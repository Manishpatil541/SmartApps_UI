import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Menubar } from "primereact/menubar";
import { InputText } from "primereact/inputtext";
import { Link } from "react-router-dom";
import { UserContext } from "../../providers/UserProvider";
import Header from "../../login/frontPageHeader"
import { logout } from "../../login/actions/auth";
import { connect } from "react-redux";

const HeaderLMT = ({ logout, isAuthenticated,user }) => {

  const navigate = useNavigate();
  const users = useContext(UserContext);

  let items;
  if (users.hasPermission(["Manager", "Admin"])&& isAuthenticated) {
    items = [
      {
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

            command: () => navigate("/mt"),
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
        command: () => navigate("/lmt/india"),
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
            command: () => navigate("/crm/profile"),
          },
          {
            label: "Change Password",
            icon: "pi pi-key",
            command: () => navigate("/crm/change_password"),
          },
          {
            label: "Log Out",
            icon: "pi pi-power-off",
            command: () => logout("/login"),
          },

        ],
      },
    ]
  }
  else {
    items = [
      {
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

            command: () => navigate("/mt"),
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
        command: () => navigate("/lmt/india"),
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
            command: () => navigate("/crm/profile"),
          },
          {
            label: "Change Password",
            icon: "pi pi-key",
            command: () => navigate("/crm/change_password"),
          },
          {
            label: "Log Out",
            icon: "pi pi-power-off",
            command: () => logout(),
          },
          {
            label: "Date",
            icon: "pi pi-power-off",
            command: () => navigate("/lmt/date"),
          },
        ],
      },
    ]
  }

  const start = (
    <div>
      <Link className="nav-bar-link" to="/">
        SMART PMT
      </Link>
    </div>
  );
  return (
    <div>
      <div style={{ width: "100%" }} className="card" >
        <Menubar  
          model={items} start={start} />
      </div>
    </div>
  );
};
 

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(HeaderLMT);