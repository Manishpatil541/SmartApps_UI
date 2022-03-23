import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { connect } from "react-redux";

import { checkAuthenticated, load_user } from "../actions/auth";
import Spinner from "../../../hoc/Spinner/Spinner";
import Header from "../../home/Header/Header";

const Layout = (props) => {
  useEffect(() => {
    props.checkAuthenticated();
    props.load_user();
  }, [props]);

  return (
    <div>
      {props.isAuthenticated === undefined ? (
        <Spinner />
      ) : props.isAuthenticated ? (
        <div>
          <Header />
          {props.children}
        </div>
      ) : (
        <Navigate
          to={{
            pathname: "/login",
          }}
        />
      )}
      <Outlet />
    </div>
  );
};

const mapStateToProps = (state) => ({
  isAuthenticated: state.isAuthenticated,
});

export default connect(mapStateToProps, { checkAuthenticated, load_user })(
  Layout
);
