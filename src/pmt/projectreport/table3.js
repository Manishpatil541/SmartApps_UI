import * as React from 'react';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';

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
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        columns={[
          { field: 'username', hideable: true, width:200, Color: "#f9a825", },
          { field: 'ProjectCode', width:150},
          { field: 'City' , width:150},
          { field: 'Country', width:150 },
          { field: 'Email', width:200 },
          { field: 'Entry_Description', width:300 },
        ]}
        rows={rows}
        components={{
          Toolbar: GridToolbar,
        }}
      />
    </div>
  );
}
