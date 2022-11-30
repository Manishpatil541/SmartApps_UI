import React from "react";
import LeaveService from "../leaveservice";
import {cancelContext} from './LeaveHistory'

const DEFAULT_CONTEXT_VALUE = {
  leaveDetailsData: [],
  requestedLeaves: 0,
  getLeaveDetails: () => {},
  approvedLeaves: 0,
  optionalApprovedLeaves:0,
  optionalRequestedLeaves:0,
  CasualRequestedLeaves:0,
  CasualApprovedLeaves:0,
};

export const LeaveContext = React.createContext(DEFAULT_CONTEXT_VALUE);

const leaveService = new LeaveService();

export default ({ children }) => {
  const [leaveDetails, setLeaveDetails] = React.useState([]);

  React.useEffect(() => {
    getLeaveDetails();
  }, []);

  function getLeaveDetails() {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }

  const leaveDetailsData = React.useMemo(() => {
    return leaveDetails.map((d) => {
      let total =
        (new Date(d.to_date) - new Date(d.from_date)) / (3600 * 24 * 1000) + 1;

      if (d.leave === "Halfday_Leave") {
        total = 0.5;
      }
      return {
        ...d,
        total: total,
      };
    });
  }, [leaveDetails]);

 console.log(" leaveDetailsData", leaveDetailsData)


  const approvedLeaves = React.useMemo(() => {
    let approvedSum = 0;

    for (let i = 0; i < leaveDetailsData.length; i++) {
      if (leaveDetailsData[i].leave_status === "Approved" &&
        leaveDetailsData[i].leave_type === "Earned leave") {
        approvedSum += leaveDetailsData[i].total;
        console.log("Approved Sum --,", approvedSum);
      }
    }
    return approvedSum;
  }, [leaveDetailsData]);

  console.log("approvedLeaves",approvedLeaves)

  const requestedLeaves = React.useMemo(() => {
    let requestSum = 0;
    for (let i = 0; i < leaveDetailsData.length; i++) {
      if (
        leaveDetailsData[i].leave_status === "Requested" &&
        leaveDetailsData[i].leave_type === "Earned leave"
      ) {
        requestSum += leaveDetailsData[i].total;
      }
    }
   
    return requestSum;

  }, [leaveDetailsData]);
  console.log("requestedLeaves",requestedLeaves)

  const optionalApprovedLeaves = React.useMemo(() => {
    let approvedSum = 0;

    for (let i = 0; i < leaveDetailsData.length; i++) {
      if (
        leaveDetailsData[i].leave_status === "Approved" &&
        leaveDetailsData[i].leave_type === "Optional leave"
      ) {
        approvedSum += leaveDetailsData[i].total;
      }
    }
    return approvedSum;
  }, [leaveDetailsData]);

  const optionalRequestedLeaves = React.useMemo(() => {
    let requestedSum = 0;
    for (let i = 0; i < leaveDetailsData.length; i++) {
      if (
        leaveDetailsData[i].leave_status === "Requested" &&
        leaveDetailsData[i].leave_type === "Optional leave"
      ) {
        requestedSum += leaveDetailsData[i].total;
        console.log("casual requested --,", requestedSum);
      }
    }
    return requestedSum;
  }, [leaveDetailsData]);

  const CasualRequestedLeaves = React.useMemo(() => {
    let requestedSum = 0;
    for (let i = 0; i < leaveDetailsData.length; i++) {
      if (
        leaveDetailsData[i].leave_status === "Requested" &&
        leaveDetailsData[i].leave_type === "Casual leave"
      ) {
        requestedSum += leaveDetailsData[i].total;
        console.log("casual requested --,", requestedSum);
      }
    }
    return requestedSum;
  }, [leaveDetailsData]);

  const CasualApprovedLeaves = React.useMemo(() => {
    let approvedSum = 0;

    for (let i = 0; i < leaveDetailsData.length; i++) {
      if (
        leaveDetailsData[i].leave_status === "Approved" &&
        leaveDetailsData[i].leave_type === "Casual leave"
      ) {
        approvedSum += leaveDetailsData[i].total;
        console.log("Approved Sum --,", approvedSum);
      }
    }
    return approvedSum;
  }, [leaveDetailsData]);

  return (
    <LeaveContext.Provider
      value={{
        leaveDetailsData,
        requestedLeaves,
        getLeaveDetails,
        approvedLeaves,
        optionalApprovedLeaves,
        optionalRequestedLeaves,
        CasualRequestedLeaves,
        CasualApprovedLeaves,
      }}
    >
      {children}
    </LeaveContext.Provider>
  );
};
