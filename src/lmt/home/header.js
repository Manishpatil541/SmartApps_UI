import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import logo from "../../assets/smartenovations.png";
import { UserContext } from "../../providers/UserProvider";
import { logout } from "../../login/actions/auth";
import { connect } from "react-redux";
import PolicyService from "../../mt/policy/policyservice";
import logo1 from "../../assets/logo.png"

const payslipservice = new PolicyService();

const HeaderLMT = ({ logout, isAuthenticated, user, data }) => {
  const navigate = useNavigate();
  const users = useContext(UserContext);

  const [profileDetail, setProfileDetail] = useState({});
  const [age, setAge] = React.useState(0);
  const [age1, setAge1] = React.useState(0);
  const [color, setColor] = React.useState('orange');
  const [color1, setColor1] = React.useState('');
  const [color2, setColor2] = React.useState('');
  const [color3, setColor3] = React.useState('');
  const [color4, setColor4] = React.useState('');
  const [color5, setColor5] = React.useState('');
  const [color6, setColor6] = React.useState('');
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

  const setColors = () => {
    setColor("orange")
    setColor1(" ")
    setColor2(" ")
    setColor3(" ")
    setColor4(" ")
    setColor5(" ")
    setColor6("")
  }
  const setColors1 = () => {
    setColor1("orange")
    setColor("")
    setColor2(" ")
    setColor3(" ")
    setColor4(" ")
    setColor5(" ")
    setColor6("")
  }
  const setColors2 = () => {
    setColor2("orange")
    setColor("")
    setColor1(" ")
    setColor3(" ")
    setColor4(" ")
    setColor5(" ")
    setColor6("")
  }
  const setColors3 = () => {
    setColor3("orange")
    setColor("")
    setColor1(" ")
    setColor2(" ")
    setColor4(" ")
    setColor5(" ")
    setColor6("")
  }
  const setColors4 = () => {
    setColor4("orange")
    setColor("")
    setColor1(" ")
    setColor2(" ")
    setColor3(" ")
    setColor5(" ")
    setColor6("")
  }
  const setColors5 = () => {
    setColor5("orange")
    setColor("")
    setColor1(" ")
    setColor2(" ")
    setColor3(" ")
    setColor4(" ")
    setColor6("")
  }
  const setColors6 = () => {
    setColor6("orange")
    setColor("")
    setColor1(" ")
    setColor2(" ")
    setColor3(" ")
    setColor4(" ")
    setColor5(" ")
  }

  return (
    <div>
      <div className="main-navLMT">

        <ul>
          <li><img src={logo1} style={{ position: "relative", top: "10px " }} onClick={() => navigate("/")} height="40" alt="SE_logo" /></li>
        </ul>
        <ul style={{ position: "relative", left: "140px", top: "10px" }}>

          <li onClick={setColors} style={{ backgroundColor: `${color}`, borderRadius: "20px 20px" }}><a onClick={() => navigate("/lmt/createLeaves")} style={{ color: "black" }} className="dropbtn">Leaves</a></li>
          <li onClick={setColors1} style={{ backgroundColor: `${color1}`, borderRadius: "20px 20px" }}><a onClick={() => navigate("/lmt/compoff")} style={{ color: "black" }}>Compoff</a></li>
          <li onClick={setColors2} style={{ backgroundColor: `${color2}`, borderRadius: "20px 20px" }}><a onClick={() => navigate("/lmt/Swipe")} style={{ color: "black" }}>Forgot Swipe</a></li>
          <li onClick={setColors3} style={{ backgroundColor: `${color3}`, borderRadius: "20px 20px" }}><a onClick={() => navigate("/lmt/timesheet")} style={{ color: "black" }}>TimeSheet</a></li>
          <li onClick={setColors4} style={{ backgroundColor: `${color4}`, borderRadius: "20px 20px" }}><a onClick={() => navigate("/lmt/holiday")} style={{ color: "black" }}>Holidays</a></li>
          <li onClick={setColors5} style={{ backgroundColor: `${color5}`, borderRadius: "20px 20px" }}><a onClick={() => navigate("/lmt/empolyeeSearch")} style={{ color: "black" }}>Employee  Search</a></li>

          {
            userRole === "HR Admin" ||
              userRole === "Admin" ||
              userRole === "CEO" ||
              userRole === "Technical Manager" ? (


              <div class="dropdown" style={{ position: "relative", left: "30px", bottom: "10px" }}>
                <button class="dropbtn1" onClick={setColors6} style={{ backgroundColor: `${color6}` }}>Employee Reports</button>
                <div class="dropdown-content">
                  <a onClick={() => navigate("/lmt/leaveapproval")}>Employee Leaves</a>
                  <a onClick={() => navigate("/lmt/ManagerCompoff")}> Employee compoff</a>
                  <a onClick={() => navigate("/lmt/Employeetimesheet")}>Employee Timesheet</a>
                  <a onClick={() => navigate("/lmt/ManagerForgotSwipe")}> Employee swipe data</a>

                </div>
              </div>

            ) : ""}

          <div class="dropdown" style={{ position: "relative", left: "30px", bottom: "10px" }}  >
            <button class="dropbtn1">Profile</button>
            <div class="dropdown-content">
              <a onClick={() => navigate("/user-profile/*")}>Profile</a>
              <a onClick={() => navigate("/change_password")}>Change Password</a>
              <a onClick={() => navigate(logout())}>Logout</a>

            </div>
          </div>

        </ul>

      </div>

    </div>
  );
};

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
  user: state.user,
});

export default connect(mapStateToProps, { logout })(HeaderLMT);
