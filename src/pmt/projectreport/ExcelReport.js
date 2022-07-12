import React from 'react';
import Button from '@mui/material/Button'

import { CSVLink } from "react-csv";
import ProjectService from "../service";

const projectService = new ProjectService();

function DataTableCrudDemo() {
  const [products, setProducts] = React.useState([ ]);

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
    { label: "First Name", key: "project_name" },
    { label: "Project ID", key: "project_id" },
    { label: "Project Code", key: "age" },
    { label: "Part No", key: "age" },
    { label: "Employee", key: "user" },
    { label: "Entry Description", key: "project_desc" },
    { label: "Start Date", key: "start_date" }
  ];

  const csvReport = {
    data: products,
    headers: headers,
    filename: 'Clue_Mediator_Report.csv'
  };
  return (
    <div classname="App">
      <CSVLink {...csvReport}><Button
        sx={{marginTop:"15px"}}
        align="left"
        variant="contained"
        color="primary">Generate Report</Button></CSVLink>
    </div>
  );
}

export default DataTableCrudDemo;

