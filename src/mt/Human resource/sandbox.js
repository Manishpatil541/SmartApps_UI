import "bootstrap/dist/css/bootstrap.min.css";

import React, { useEffect, useState } from "react";

const ldata = [
  {
    id: 1,

    employee_name: "vivek",

    leave_type: "Earned leave",

    available_leaves: 6.0,

    carry_forwarded_leaves: 0.0,
  },

  {
    id: 2,

    employee_name: "vivek",

    leave_type: "Casual leave",

    available_leaves: 4.0,

    carry_forwarded_leaves: 0.0,
  },

  {
    id: 3,

    employee_name: "vivek",

    leave_type: "Optional leave",

    available_leaves: 2.0,

    carry_forwarded_leaves: 0.0,
  },
];

const pData = [
  {
    id: 20,

    username: "jnanesh",

    work_zone: "India",

    employee_type: "Trainee",

    employee_id: "INT6002",

    avatar: "http://localhost:8000/media/default.png",

    role: "IT Consultant",

    language: null,

    accesskey: null,

    is_admin: false,

    primarygroup: "Support Group",

    reports_to: 17,

    first_name: "jnanesh",

    last_name: "v",

    title: null,

    department: null,

    email: "jnanesh@gmail.com",

    secondary_email_id: null,

    other_email_id: null,

    home_phone: null,

    office_phone: null,

    mobile_phone: null,

    secondary_phone: null,

    fax: null,

    last_updated: "2022-10-18T15:15:36.692203+05:30",

    country: null,

    state: null,

    region: null,

    street: null,

    postal_code: null,

    group: "Employee",

    reports_to_email: "vivek@gmail.com",

    date_of_joining: null,

    date_of_confirmation: "2022-09-19",

    designation: 2,

    employee_grade: "",

    employee_email: "",

    employee_personal_email: "",

    employee_linkedin_id: "",

    sex: "",

    permanent_address: "",

    blood_group: "",

    present_address: "",

    contact_number: "",

    emmergency_contact_number_01: "",

    emmergency_contact_number_01_name: "",

    emmergency_contact_number_01_relation: "",

    emmergency_contact_number_02: "",

    emmergency_contact_number_02_name: "",

    emmergency_contact_number_02_relation: "",

    passport_number: "",

    passport_validity: null,

    valid_VISA: "",

    pan_number: "",

    uan_number: "",

    aadhar_number: "",

    date_of_birth: null,

    material_status: "",

    bank_account_number: "",

    bank_branch_and_address: "",

    employee_pf: "",

    employee_esi: "",
  },
];

let rows = [];

ldata.forEach((d) => {
  pData.forEach((dayData) => {
    rows.push({
      user: dayData.username,

      available_leaves: d.available_leaves,

      gender: dayData.employee_type,
    });
  });
});

console.log(rows);

function App() {
  const [users, setUsers] = useState([]);

  console.log(users);

  useEffect(() => {
    setUsers(pData);
  }, []);

  return <div className="container my-4" style={{ width: "500px" }}></div>;
}

export default App;
