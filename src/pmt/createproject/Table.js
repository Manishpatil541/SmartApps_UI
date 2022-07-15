import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'firstName', headerName: 'First name', width: 160 },
  { field: 'firstName', headerName: 'First name', width: 160 },
  { field: 'lastName', headerName: 'Last name', width: 130 },
  { field: 'lastName', headerName: 'Last name', width: 130 },
 
  {
    field: 'fullName',
    headerName: 'Full name',
    description: 'This column has a value getter and is not sortable.',
    sortable: false,
    width: 160,
    valueGetter: (params) =>
      `${params.row.firstName || ''} ${params.row.lastName || ''}`,
  },
  { field: 'Description', headerName: 'Description', width: 230 },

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
  return (
    <div style={{ height: 370, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        // checkboxSelection
      />
    </div>
  );
}
