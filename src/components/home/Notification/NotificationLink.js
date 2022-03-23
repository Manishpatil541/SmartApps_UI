import { useState } from "react";
import NotificationPanel from "./NotificationPanel";

import style from "./style.module.css";
import "./style.scss";

export default function NotificationLink() {
  const [show, setShow] = useState(false);
  const toggleNotification = (e) => setShow((show) => !show);

  return (
    <div className="notification">
      <button className={style.linkButton} onClick={toggleNotification}>
        Notification
      </button>
      <NotificationPanel show={show} onClose={toggleNotification} />
    </div>
  );
}
