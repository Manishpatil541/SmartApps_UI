import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import ProjectService from "../service";

const projectService = new ProjectService();


const columns = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'project_name', headerName: 'Project Name', width: 130 ,  fontSize:"16px"},
  { field: 'project_id', headerName: 'Project ID', width: 130 },
  { field: 'working_loc', headerName: 'Location', width: 130 },
  { field: 'hardware_requirements', headerName: 'HardWare Requirement', width: 170 },
  { field: 'project_desc', headerName: 'Project Description', width: 230 },
  { field: 'project_type', headerName: 'Type Of Project', width: 150 },
  { field: 'start_date', headerName: 'Date', width: 230 },

];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 ,Description:" value getter and is not sortabl" },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42, Description:" value getter and is not sortabl" },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 ,Description:" value getter and is not sortabl" },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 ,Description:" value getter and is not sortabl"},
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null ,Description:" value getter and is not sortabl"},
  { id: 6, lastName: 'Melisandre', firstName: null, age: 150 ,Description:" value getter and is not sortabl"},
  { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 ,Description:" value getter and is not sortabl"},
  { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 ,Description:" value getter and is not sortabl" },
  { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 ,Description:" value getter and is not sortabl"},
  { id: 10, lastName: 'Roxie', firstName: 'Harvey', age: 65 ,Description:" value getter and is not sortabl"},
  { id: 11, lastName: 'Roxie', firstName: 'Harvey', age: 65 ,Description:" value getter and is not sortabl"},
];

export default function DataTable() {

  const [projectDetails, setProjectDetails] = React.useState([])
  
  React.useEffect(() => {
    projectService
        .getProjectDetails("/api/project_create/project-create/?project_status__in=Approved")
        .then((res) =>
            setProjectDetails(res))
        .catch((err) => console.error(err));
}, []);

  return (
    <div style={{ height: 370, width: '100%' }}>
      <DataGrid
        rows={projectDetails}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        // checkboxSelection
      />
    </div>
  );
}
