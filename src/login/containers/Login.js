import React, { useState, useEffect, useContext } from "react";
import { Link, Navigate } from "react-router-dom";
import { connect } from "react-redux";
import { login } from "../actions/auth";
import Header from "../../crm/home/Header/Header";
import { ToastContext } from "../../providers/ToastProvider";
import FrontPageHeader from "../frontPageHeader";
import logo1 from "../../assets/smartenovations.png"
import logo2 from "../../assets/logo.png"
import logo3 from "../../assets/1.jpg"
import logo4 from "../../assets/2.jpg"
import logo5 from "../../assets/3.jpg"
import logo6 from "../../assets/4.jpg"
import logo7 from "../../assets/5.jpg"
import logo8 from "../../assets/6.jpg"
import logo9 from "../../assets/7.JPG"
import logo10 from "../../assets/8.JPG"
export const UserContext = React.createContext();
const Login = ({ login, isAuthenticated }) => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const toast = useContext(ToastContext);
    const { email, password } = formData;

    useEffect(() => {
        //  document.body.style.overflow = "hidden"
        change();
    }, [])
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


    let index = 0;
    function change() {

        let x = document.getElementsByClassName("slides");
        for (let i = 0; i < x.length; i++) {
            x[i].style.display = "none";
        }
        index++;
        if (index > x.length) {
            index = 1;
        }
        x[index - 1].style.display = "block";
        setTimeout(change, 4000);
    }


    return (
        <div className="page" style={{ width: "100%" }}>
            <img className="slides" src={logo3} style={{ width: "100%" }} />
            <img className="slides" src={logo4} style={{ width: "100%" }} />
            <img className="slides" src={logo5} style={{ width: "100%" }} />
            <img className="slides" src={logo6} style={{ width: "100%" }} />
            <img className="slides" src={logo7} style={{ width: "100%" }} />
            <img className="slides" src={logo8} style={{ width: "100%" }} />

            <div class="form_LoginPage">
                <div style={{ display: "flex", justifyContent: "center", marginTop: "10px", height: 100, paddingLeft: 10, paddingTop: 10 }}>
                    <img classname="img1" src={logo1} />
                </div>
                <div style={{ display: "flex", justifyContent: "center", marginTop: "10px", height: 50 }}>
                    <img classname="img1" src={logo2} />
                </div>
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
                        autoFocus={true}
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
                        <Link to="/reset-password" style={{ color: "white", display: "flex", justifyContent: "center", textDecoration: "none" }}>Forgot Password ?</Link>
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
