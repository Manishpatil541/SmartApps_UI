import * as React from 'react';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import ProjectService from "../service";

const projectService = new ProjectService();



const rows = [
  {
    id: 1,
    username: 'Abcd',
    ProjectCode: 38,
    desk: 'D-546',
    Country: 'India',
    City: 'Bangalore',
    Email: "user@email.com",
    Entry_Description: "description description description",
  },
  {
    id: 2,
    username: 'Xyzx',
    ProjectCode: 38,
    desk: 'D-546',
    Country: 'India',
    City: 'Hydrabad',
    Email: "user@email.com",
    Entry_Description: "description",

  },
  {
    id: 3,
    username: 'Muix',
    ProjectCode: 38,
    desk: 'D-546',
    Country: 'Canada',
    City: 'Toranto',
    Email: "user@email.com",
    Entry_Description: "description",

  },
  {
    id: 4,
    username: 'Muixy',
    ProjectCode: 25,
    desk: 'D-042',
    Country: 'USA',
    City: 'NYC',
    Email: "user@email.com",
    Entry_Description: "description",

  },
  {
    id: 5,
    username: 'MUIXa',
    ProjectCode: 25,
    desk: 'D-042',
    Country: 'India',
    City: 'Bangalore',
    Email: "user@email.com",
    Entry_Description: "description",

  },
  
  
];

export default function Table3() {

  const [projectDetails, setProjectDetails] = React.useState([ ])

  React.useEffect(() => {
    projectService
        .getProjectDetails("/api/project_create/project-create/")
        .then((res) =>
            setProjectDetails(res))
        .catch((err) => console.error(err));
}, []);

  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        columns={[
          { field: 'id', hideable: true, width:100, Color: "#f9a825", },
          { field: 'project_name', width:150},
          { field: 'project_id' , width:150},
          { field: 'hardware_requirements', width:250 },
          { field: 'project_status', width:200 },
          { field: 'estimated_hours', width:300 },
        ]}
        rows={projectDetails}
        components={{
          Toolbar: GridToolbar,
        }}
      />
    </div>
  );
}
