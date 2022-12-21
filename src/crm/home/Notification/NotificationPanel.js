import { Link } from "react-router-dom";
import { Button } from "primereact/button";
import { connect } from "react-redux";

import NotificationList from "./NotificationList";
import { getNotification } from "./service";
import { useState, useEffect, useContext } from "react";

import { ToastContext } from "../../../providers/ToastProvider";

import "./style.scss";

function _NotificationPanel({ show, onClose, user }) {
  const [messages, setMessages] = useState([]);

  const toast = useContext(ToastContext);

  const fetchData = () => {
    user &&
      getNotification(5)
        .then((data) => setMessages(data))
        .catch((_) => toast.showWarning("There was an error fetching data"));
  };

  useEffect(() => {
    fetchData();
  }, [show]);

  const closeButton = (
    <Button
      onClick={onClose}
      icon="pi pi-times"
      className="p-button-rounded p-button-text p-button-plain"
    />
  );
  const seeMoreButton = (
    <Link to="/notification" onClick={onClose}>
      See More
    </Link>
  );

  return show ? (
    <div className="notification-panel">
      <div className="notification-panel-header">{closeButton}</div>
      {messages?.length !== 0 ? (
        <NotificationList messages={messages} />
      ) : (
        <p className="empty">no notification</p>
      )}
      {messages?.length !== 0 && seeMoreButton}
    </div>
  ) : null;
}

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

const NotificationPanel = connect(mapStateToProps)(_NotificationPanel);

export default NotificationPanel;
