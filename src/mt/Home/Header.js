import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Menubar } from "primereact/menubar";
import { Link } from "react-router-dom";
import { logout } from "../../login/actions/auth";
import { connect } from "react-redux";
import logo from "../../assets/smartenovations.png";
import PolicyService from "../policy/policyservice";

const policyservice = new PolicyService();

const HeaderMT = ({ logout, user }) => {
  const navigate = useNavigate();
  const [profileDetail, setProfileDetail] = React.useState({});

  const getProfile = React.useCallback(() => {
    if (user) {
      policyservice
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  React.useEffect(() => {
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
            label: "Smart LMT",
            command: () => navigate("/lmt/createLeaves"),
          },
        ],
      },
      {
        label: "Timesheet/Consolidated",
        items: [
          {
            label: "Consolidated Timesheet ",
            command: () => navigate("/mt/consolidated"),
          },
          {
            label: "TimeSheet Settings ",
            command: () => navigate("/mt/timesheetsettings"),
          },
        ],
        
      },
      {
        label: "Holidays",
        command: () => navigate("/mt/addholiday"),
      },
      {
        label: "ConvertEmployee",
        command: () => navigate("/mt/convetEmployee/"),
      },
      {
        label: "LeavesDetails",
        items: [
          {
            label: "LeaveBalanceDetails ",
            command: () => navigate("/mt/leavebalancereport"),
          },
          {
            label: "Assignleave ",
            command: () => navigate("/mt/assignleave"),
          },
        ],
      },
      {
        label: "ConfirmTrainee ",
        command: () => navigate("/mt/confirmTrainee"),
      },
      {
        label: "Pay Slip",
        command: () => navigate("/mt/payslip"),
      },
      // {
      //   label: "PaySlipUploadTemplate",
      //   command: () => navigate("/mt/import"),
      // },
      {
        label: "Policy",
        command: () => navigate("/mt/policy"),
      },

      {
        label: "AddUser",
        command: () => navigate("/mt/users"),
      },
      {
        label: "Discussions",
        command: () => navigate("/mt/hrd"),
      },
      // {
      //   label: "BirthDay List",
      //   command: () => navigate("/mt/BirthDay"),
      // },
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
            label: "Smart LMT",
            command: () => navigate("/lmt/createLeaves"),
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
    ];
  } else if (userRole === "HR") {
    items = [
      {
        icon: "pi pi-th-large",
        items: [
          ,
          {
            label: "Smart LMT",
            command: () => navigate("/lmt/createLeaves"),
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
        label: "Add User",
        command: () => navigate("/mt/users"),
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
            label: "Smart LMT",
            command: () => navigate("/lmt/createLeaves"),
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
    ];
  } else if (userRole === "Employee") {
    items = [
      {
        icon: "pi pi-th-large",
        items: [
          {
            label: "Smart LMT",
            command: () => navigate("/lmt/createLeaves"),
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
            label: "Smart LMT",
            command: () => navigate("/lmt/createLeaves"),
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
      <Link className="nav-bar-link" style={{ textDecoration: "none" }} to="/">
        Smart MT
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
