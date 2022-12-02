import React from "react";
import { useNavigate } from "react-router-dom";
import { Menubar } from "primereact/menubar";
import { InputText } from "primereact/inputtext";
import { Link } from "react-router-dom";
import { connect } from "react-redux";
import { logout } from "../../login/actions/auth";
const HeaderMT = ({logout, isAuthenticated,user }) => {
  const navigate = useNavigate();

  
  const items = [
    {
      label: " Consolidated Timesheet",
      command: () => navigate("/mt/consolidated"),
    },
    // {
    //   label: "Consolidated",
    //   items: [
    //     {
    //       label: " Consolidated Timesheet",

    //       command: () => navigate("/mt/consolidated"),
    //     },
    //     {
    //       label: "Consolidated Timesheet 1",

    //       command: () => navigate("/mt/dynamic"),
    //     },


    //   ],
    // },
    {
      label: "Holidays",
      command: () => navigate("/mt/addholiday"),
    },
     
    {
      label:"Leaves Details",
      items:[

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
      label: "Convert Employee",
      command: () => navigate("/mt/convetEmployee"),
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
      ],
    },
  ];

  const start = (
    <div>
      <Link className="nav-bar-link" to="/">
        SMART PMT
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
 

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(HeaderMT);
