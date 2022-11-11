import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Menubar } from "primereact/menubar";
import { InputText } from "primereact/inputtext";
import { Link } from "react-router-dom";
import { UserContext } from "../../providers/UserProvider";

const HeaderLMT = () => {

  const navigate = useNavigate();
  const user = useContext(UserContext);

  let items;
  if (user.hasPermission(["Manager", "Admin"])) {
    items = [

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
        // icon: "pi pi-th-large",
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
    ]
  }
  else {
    items = [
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
    ]

  }

  const start = (
    <div  >

      <Link className="nav-bar-link" to="/">
        SMART PMT
      </Link>
    </div>
  );



  return (
    <div >
      <div style={{ width: "100%" }} className="card" >
        <Menubar
          model={items} start={start} />
      </div>
    </div>
  );
};

export default HeaderLMT;

