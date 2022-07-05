import React from 'react';
import Button from '@mui/material/Button'

import { CSVLink } from "react-csv";
import ProjectService from "../service";

const projectService = new ProjectService();

function DataTableCrudDemo() {
  const [products, setProducts] = React.useState(null);
  console.log(products)
  
  const getPartNoOptions = () => {
    projectService
      .getProjectDetails("/api/project_create/project-create/")
      .then((res) =>
        setProducts(res))
      .catch((err) => console.error(err));
  };

  React.useEffect(() => {
    getPartNoOptions();
  }, []);

  const headers = [
    // { label: "First Name", key: "project_name" },
    // { label: "Project ID", key: "project_id" },
    // { label: "Email", key: "email" },
    { label: "Project Code", key: "age" },
    { label: "Part No", key: "age" },
    // { label: "Employee", key: "user" },
    // { label: "Entry Description", key: "project_desc" },
    { label: "Date", key: "start_date" }
  ];

  const data = [
    { firstName: "Warren", lastName: "Morrow", email: "sokyt@mailinator.com", age: "36" },
    { firstName: "Gwendolyn", lastName: "Galloway", email: "weciz@mailinator.com", age: "76" },
    { firstName: "Astra", lastName: "Wyatt", email: "quvyn@mailinator.com", age: "57" },
    { firstName: "Jasmine", lastName: "Wong", email: "toxazoc@mailinator.com", age: "42" },
    { firstName: "Brooke", lastName: "Mcconnell", email: "vyry@mailinator.com", age: "56" },
  ];

  const csvReport = {
    data: data,
    headers: headers,
    filename: 'Clue_Mediator_Report.csv'
  };
  return (
    <div classname="App">

      <CSVLink {...csvReport}><Button
        type="submit"
        sx={{marginTop:"15px"}}
        align="left"
        variant="outlined"
        color="primary">Generate Report</Button></CSVLink>
    </div>
  );
}

export default DataTableCrudDemo;
