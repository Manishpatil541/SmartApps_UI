import React, { useState, useContext } from "react";
import { Link, Navigate } from "react-router-dom";
import { connect } from "react-redux";
import { login } from "../actions/auth";
import Header from "../../crm/home/Header/Header";
import { ToastContext } from "../../providers/ToastProvider";
import FrontPageHeader from "../frontPageHeader";
import EmpolyeeSearch from "../../lmt/EmployeeSearch/EmployeeSearch";
import Birthday from "../../lmt/EmployeeSearch/Birthday";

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

    <>
      <FrontPageHeader />

      <form
        onSubmit={(e) => onSubmit(e)}
        style={{ maxWidth: "800px", marginLeft: "9rem" }}
      >
        <div class="form-box">

          <div class="header-text">
            Login  
          </div>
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
          <Link to="/reset-password" style={{color:"white",position:"relative",left:"160px",textDecoration:"none"}}>Reset Password</Link>
        </div>
      </form>

    </>
  );
};

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
});

export default connect(mapStateToProps, { login })(Login);
