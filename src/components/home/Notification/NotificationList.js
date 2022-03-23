import moment from "moment";

function NotificationItem({ message = {} }) {
  return (
    <li className="notification-item">
      {message.message}
      <span className="time-since">{moment(message.created_on).fromNow()}</span>
    </li>
  );
}

export default function NotificationList({ messages = [] }) {
  return (
    <ul className="notification-list">
      {messages.map((message) => (
        <NotificationItem key={message.id} message={message} />
      ))}
    </ul>
  );
}
