import React, { useState, useContext } from "react";
import { Link, Navigate } from "react-router-dom";
import { connect } from "react-redux";
import { login } from "../actions/auth";
import Header from "../../crm/home/Header/Header";
import { ToastContext } from "../../providers/ToastProvider";
import FrontPageHeader from "../frontPageHeader";
import EmpolyeeSearch from "../../lmt/EmployeeSearch/EmployeeSearch";
import logo1 from "../../assets/smartenovations.png"
import logo2 from "../../assets/logo.png"
export const UserContext = React.createContext();
const Login = ({ login, isAuthenticated }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const toast = useContext(ToastContext);
  const { email, password } = formData;


  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();

    login(email, password).then((success) => {
      if (!success) {
        toast.showWarning(
          "There was an error, please check email and password"
        );
      }
    });
  };

  if (isAuthenticated) {
    toast.showSuccess("Login Successfully");
    return <Navigate to="/" />;
  }

  return (

    <div  >
      <div style={{ display: "flex", justifyContent: "center", marginTop: "10px", height: 100, paddingLeft: 10, paddingTop: 10 }}>
        <img src={logo1} />
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: "10px", height: 50 }}>
        <img src={logo2} />
      </div>

      <form
        onSubmit={(e) => onSubmit(e)}
        style={{ maxWidth: "800px", marginLeft: "9rem" }}
      >
        <div class="form-box">
          <input
            type="email"
            placeholder="Email"
            name="email"
            onChange={(e) => onChange(e)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            name="password"
            onChange={(e) => onChange(e)}
            minLength="6"
            required
          />
          <button className="btn btn-primary" type="submit">
            Login
          </button>
          <div>
            <Link to="/reset-password" style={{ color: "white", display: "flex", justifyContent: "center", textDecoration: "none" }}>Forgot Password</Link>
          </div>
        </div>
      </form>
    </div>
  );
};

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
});

export default connect(mapStateToProps, { login })(Login);
