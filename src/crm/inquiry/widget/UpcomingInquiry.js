import { useState, useEffect, useContext } from "react";
import axios from "../../../axiosInstance";
import { Link } from "react-router-dom";
import { ToastContext } from "../../../providers/ToastProvider";

export default function UpcomingInquirys(props) {
  const [inquirys, setInquirys] = useState([]);

  const toast = useContext(ToastContext);

  const getUpcomingInquirys = () => {
    axios
      .get("/api/inquiry/upcoming-inquiries/")
      .then((res) => setInquirys(res.data))
      .catch((err) => {
        if (err.response.status === 405) {
          toast.showWarning(
            "Not Allowed",
            "You are not allowed to fetch Events"
          );
        } else if (err.response.status !== 405) {
          toast.showWarning("There was an error fetching data");
        }
      });
  };

  useEffect(() => {
    getUpcomingInquirys();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="card w-100">
      <div className="card-body">
        {inquirys.length !== 0 ? (
          inquirys.slice(0, 5).map((inquiry) => {
            return (
              <div key={inquiry.id} className="d-block py-2 border-bottom">
                <div>
                  <small
                    className="text_muted"
                    style={{ color: "blue", fontWeight: "lighter" }}
                  >
                    {inquiry.targetdate}
                  </small>
                  <p
                    className="font-weight-semibold text-gray mb-0"
                    style={{ color: "#ffa630" }}
                  >
                    <span style={{ color: "#2e5077" }}>
                      {inquiry.customername}
                    </span>{" "}
                    | {inquiry.briefinquirydescription}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <p
            className="text-center"
            style={{ padding: "25%", marginTop: "25%" }}
          >
            No Upcoming Inquiries for you
          </p>
        )}
        <div className="card-body">
          <Link className="float-right" to="/crm/inquiry">
            Show all
          </Link>
        </div>
      </div>
    </div>
  );
}
