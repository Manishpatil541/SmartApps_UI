import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Menubar } from "primereact/menubar";
import { InputText } from "primereact/inputtext";
import { Link } from "react-router-dom";
import { logout } from "../../login/actions/auth"
import { connect } from "react-redux";
import { UserContext } from "../../providers/UserProvider";

const HeaderMT = ({ logout,isAuthenticated }) => {
  const navigate = useNavigate();
  const users = useContext(UserContext);
  let items;

  if (users.hasPermission(["Employee"]) && isAuthenticated) {
    items = [
      {
        icon: "pi pi-th-large",
        items: [
          {
            label: "Smart LMT",

            command: () => navigate("/lmt"),
          },

        ],
      },

    {
      label: "Holidays",
      command: () => navigate("/mt/addholiday"),
    },
    {
      label: "Pay Slip",
      command: () => navigate("/mt/payslip"),
    },

    {
      label: "Policy",
      command: () => navigate("/mt/policy"),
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
  ]
  }
  else if (users.hasPermission(["Project_Manager"]) && isAuthenticated) {
    items = [
      {
        icon: "pi pi-th-large",
        items: [
          {
            label: "Smart_LMT",

            command: () => navigate("/lmt"),
          },

          {
            label: "PMT",

            command: () => navigate("/pmt"),
          },
        ],
      },
    

    {
      label: "Holidays",
      command: () => navigate("/mt/addholiday"),
    },

    {

      label: "Confirm Trainee ",
      command: () => navigate("/mt/confirmTrainee"),
    },
    {
      label: "Pay Slip",
      command: () => navigate("/mt/payslip"),
    },

    {
      label: "Policy",
      command: () => navigate("/mt/policy"),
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
  ]
  }

  else if (users.hasPermission(["HR"]) && isAuthenticated) {
    items = [
      {
        icon: "pi pi-th-large",
        items: [
          {
            label: "Smart CRM",

            command: () => navigate("/crm"),
          },
          {
            label: "Smart LMT",

            command: () => navigate("/lmt"),
          },

          {
            label: "Smart PMT",

            command: () => navigate("/pmt"),
          },
        ],
      },
    

    {
      label: "Holidays",
      command: () => navigate("/mt/addholiday"),
    },
    {

      label: "Confirm Trainee ",
      command: () => navigate("/mt/confirmTrainee"),
    },
    {
      label: "Pay Slip",
      command: () => navigate("/mt/payslip"),
    },
    {
      label: "PaySlip UploadTemplate",
      command: () => navigate("/mt/import"),
    },

    {
      label: "Policy",
      command: () => navigate("/mt/policy"),
    },

    {
      label: "Add User",
      command: () => navigate("/mt/users"),
    },
    
    {
      label: "Convert Employee",
      command: () => navigate("/mt/convetEmployee"),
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
  ]
  }

  else if (users.hasPermission(["Program_Manager"]) && isAuthenticated) {
    items = [
      {
        icon: "pi pi-th-large",
        items: [
          {
            label: "Smart CRM",

            command: () => navigate("/crm"),
          },
          {
            label: "Smart LMT",

            command: () => navigate("/lmt"),
          },

          {
            label: "Smart PMT",

            command: () => navigate("/pmt"),
          },
        ],
      },
    

    {
      label: "Holidays",
      command: () => navigate("/mt/addholiday"),
    },
    {
      label: "Pay Slip",
      command: () => navigate("/mt/payslip"),
    },

    {
      label: "Policy",
      command: () => navigate("/mt/policy"),
    },
    {

      label: "Confirm Trainee ",
      command: () => navigate("/mt/confirmTrainee"),
    },
    
    {
      label: "Convert Employee",
      command: () => navigate("/mt/convetEmployee"),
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
  ]
  }

  else{
   items = [
      {
        icon: "pi pi-th-large",
        items: [
          {
            label: "Smart CRM",

            command: () => navigate("/crm"),
          },
          {
            label: "Smart LMT",

            command: () => navigate("/lmt"),
          },

          {
            label: "Smart PMT",

            command: () => navigate("/pmt"),
          },
        ],
      },
    
    {
      label: " Consolidated Timesheet",
      command: () => navigate("/mt/consolidated"),
    },

    {
      label: "Holidays",
      command: () => navigate("/mt/addholiday"),
    },

    {
      label: "Leaves Details",
      items: [

        {
          label: "Leave Balance Details ",
          command: () => navigate("/mt/leavebalancereport"),
        },
        {
          label: "Assign leave ",
          command: () => navigate("/mt/assignleave"),
        },
      ],
    },
    {

      label: "Confirm Trainee ",
      command: () => navigate("/mt/confirmTrainee"),
    },
    {
      label: "TimeSheet Settings ",
      command: () => navigate("/mt/timesheetsettings"),
    },
    {
      label: "Pay Slip",
      command: () => navigate("/mt/payslip"),
    },
    {
      label: "PaySlip UploadTemplate",
      command: () => navigate("/mt/import"),
    },

    {
      label: "Policy",
      command: () => navigate("/mt/policy"),
    },

    {
      label: "Add User",
      command: () => navigate("/mt/users"),
    },
    
    {
      label: "Convert Employee",
      command: () => navigate("/mt/convetEmployee"),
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
  ]
}

  const start = (
    <div>
      <Link className="nav-bar-link" to="/">
        SMART MT
      </Link>
    </div>
  );

  return (
    <div>
      <div style={{ width: "100%" }} className="card">
        <Menubar model={items} start={start} />
      </div>
    </div>
  );
};

// export default HeaderMT;

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(HeaderMT);

