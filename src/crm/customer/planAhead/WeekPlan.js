import { useState, useEffect, useContext } from "react";
import { Button } from "primereact/button";
import { useParams } from "react-router-dom";
import moment from "moment";

import CustomerService from "../service";
import { CustomerRefreshContext } from "../context";
import { ToastContext } from "../../../providers/ToastProvider";

const customerService = new CustomerService();

export function WeekPlan() {
  let { customerId } = useParams();
  const [planAheadData, setPlanAheadData] = useState();
  const toast = useContext(ToastContext);
  const { customer } = useContext(CustomerRefreshContext);

  useEffect(() => {
    customerService
      .getPlanAhead(customerId)
      .then((res) => setPlanAheadData(res))
      .catch((err) => {
        if (err.response.status !== 404) {
          toast.showError("Error in Fetching current plan");
        }
      });
  }, [customerId, toast, customer]);

  const onClickThisWeek = () => {
    let expireThisWeek = moment()
      .startOf("isoWeek")
      .add(4, "day")
      .format("YYYY-MM-DD");
    const data = {
      company_name: customerId,
      expiry_week: expireThisWeek,
    };
    customerService
      .postPlanAhead(data)
      .then((_) => toast.showSuccess("Added To This Week"))
      .catch((_) => toast.showError("Already Added"));
  };
  const onClickNextWeek = () => {
    let expireNextWeek = moment()
      .startOf("isoWeek")
      .add(11, "days")
      .format("YYYY-MM-DD");
    const data = {
      company_name: customerId,
      expiry_week: expireNextWeek,
    };
    customerService
      .postPlanAhead(data)
      .then((res) => {
        toast.showSuccess("Added To Next Week");
      })
      .catch((err) => {
        if (err.response.status === 400) {
          toast.showError("Already Added");
        }
      });
  };

  return (
    <div className="mx-2 my-2">
      <p>
        Current Plan:{" "}
        {planAheadData ? planAheadData.expiry_week : "Not Yet Added"}
      </p>
      <Button
        label="This Week"
        className="p-button-info"
        onClick={onClickThisWeek}
      />
      <Button
        label="Next Week"
        className="ml-2 p-button-secondary"
        onClick={onClickNextWeek}
      />
    </div>
  );
}
