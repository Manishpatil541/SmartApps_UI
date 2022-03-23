import { useEffect, useState } from "react";
import Spinner from "./Spinner/Spinner";
import { connect } from "react-redux";

function HasPermission({ user, children, permList = [], showError = false }) {
  const [hasPermission, setHasPermission] = useState(false);
  useEffect(() => {
    if (user) {
      setHasPermission(permList.includes(user.group));
    }
  }, [user, permList]);

  if (!user) {
    <Spinner />;
  }
  return (
    <>
      {hasPermission ? (
        children
      ) : showError ? (
        <h2>You don't have permission to view this page</h2>
      ) : null}
    </>
  );
}

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps)(HasPermission);
