// // import React from "react";

// // export default function Dynamic() {
// //   const students = [
// //     ["Name", "Subject", "Marks","sd","df","t","jv"],
// //     ["ABC", "Arts", 80,90,10000,1000000],
// //     ["XYZ", "Science", "70"],
// //     ["XYZ", "Science", "70"],
// //     ["tyu", "commerce", "90"],
// //   ];

// //   return (
// //     <div>
// //       <table>
// //         <thead>
// //           <tr>
// //             {students[0].map((item, index) => {
// //                 console.log(item)
// //               return <th>{item}</th>;
// //             })}
// //           </tr>
// //         </thead>
// //         <tbody>
// //           {students.slice(1, students.length).map((item, index) => {
// //             return (
// //               <tr>
// //                 <td>{item[0]}</td>
// //                 <td>{item[1]}</td>
// //                 <td>{item[2]}</td>
// //                 <td>{item[3]}</td>
// //                 <td>{item[4]}</td>
// //                 <td>{item[5]}</td>
// //               </tr>
// //             );
// //           })}
// //         </tbody>
// //       </table>
// //     </div>
// //   );
// // }

// // // import React, { useEffect, useState } from "react";
// // // import ReactDOM from "react-dom";
// // // import MUIDataTable from "mui-datatables";

// // // const Dynamic = () => {
// // //   function handleChange(event) {
// // //     setState({ value: event.target.value });
// // //   }

// // //   const [state, setState] = useState({ value: "coconut" });

// // //   const [columns, setColumns] = useState([
// // //     {
// // //       name: "Column 1",
// // //       options: {}
// // //     },
// // //     {
// // //       name: "Column with Input",
// // //       options: {
// // //         customBodyRender: (value, tableMeta, updateValue) => {
// // //           return (
// // //             <div>
// // //               <select value={state.value} onChange={handleChange}>
// // //                 <option value="grapefruit">Grapefruit</option>
// // //                 <option value="lime">Lime</option>
// // //                 <option value="coconut">Coconut</option>
// // //                 <option value="mango">Mango</option>
// // //               </select>
// // //             </div>
// // //           );
// // //         }
// // //       }
// // //     }
// // //   ]);

// // //   const options = {
// // //     responsive: "scroll"
// // //   };

// // //   const addColumn = () => {
// // //     const editableColumns = [...columns];
// // //     editableColumns.push({
// // //       name: "NewColumn"
// // //     });
// // //     setColumns(editableColumns);
// // //   };
// // //   const data = [["value", "value for input"], ["value", "value for input"]];

// // //   return (
// // //     <React.Fragment>
// // //       <MUIDataTable columns={columns} options={options} data={data} />
// // //       <button onClick={addColumn}>Add Column</button>
// // //     </React.Fragment>
// // //   );
// // // };

// // // export default Dynamic;

// import React, { useState } from "react";
// import { AgGridReact } from "ag-grid-react";
// import "ag-grid-community/dist/styles/ag-grid.css";
// import "ag-grid-community/dist/styles/ag-theme-alpine.css";
// import moment from "moment";

// function Dynamic() {
//   const [gridApi, setGridApi] = useState();
//   const [fromdate, setFromdate] = useState(null);
//   const [todate, setTodate] = useState(null);

//   const date = moment(fromdate).format("YYYY-MM-DD");
//   const date1 = moment(todate).format("YYYY-MM-DD");

//   var getDaysArray = function (start, end) {
//     for (
//       var arr = [], dt = new Date(start);
//       dt <= new Date(end);
//       dt.setDate(dt.getDate() + 1)
//     ) {
//       arr.push(new Date(dt));
//     }
//     return arr;
//   };
//   var daylist = getDaysArray(new Date(date), new Date(date1));
//   const b = daylist.map((v) => {
//     return  moment(v).format("YYYY-MM-DD");
//   });
//   const rowData = [
//     {
//       make: "Toyota",
//       model: "Celica",
//       price: 35000,
//       date: "09-02-2022",
//       available: true,
//       rate:87,

//     },
//     {
//       make: "Ford",
//       model: "Mondeo",
//       price: 32000,
//       date: "11-02-2022",
//       available: false,
//       rate:85,
//     },
//     {
//       make: "Porsche",
//       model: "Boxter",
//       price: 72000,
//       date: "10-02-2022",
//       available: true,
//       rate:80,
//     },
//     {
//       make: "Mers",
//       model: "Mers",
//       price: 92000,
//       date: "12-02-2022",
//       available: true,
//       rate:77,
//     },

//   ];

//   // const columns = [{ headerName: "Make", field: "make" },
//   // { headerName: "Price", field: "price" },
//   // { headerName: "Model", field: "model" },
//   // { headerName: "Date", field: "date" }]

//   const getDynamicColumns = (obj) => {
//     return Object.keys(obj).map((key) => ({ field: key }));
//   };

//   const defColumnDefs = { flex: 1 };

//   const onGridReady = (params) => {
//     setGridApi(params);
//     params.api.setColumnDefs(getDynamicColumns(rowData[0]));
//   };

//   return (
//     <div className="App">
//       <h2 align="center">Ag Grid with React</h2>
//       <p align="center">Dynamically Columns Creation from RowData in AG Grid</p>
//       <label>From date:</label>
//       <input
//         type="date"
//         name="fromdate"
//         value={fromdate}
//         onChange={(e) => setFromdate(e.target.value)}
//       />
//       &nbsp;&nbsp;
//       <label>To date:</label>
//       <input
//         type="date"
//         name="todate"
//         value={todate}
//         onChange={(e) => setTodate(e.target.value)}
//       />
//       <div className="ag-theme-alpine" style={{ height: 400 }}>
//         <AgGridReact
//           rowData={rowData}
//           // columnDefs={columns}
//           defaultColDef={defColumnDefs}
//           onGridReady={onGridReady}
//         />
//       </div>
//     </div>
//   );
// }

// export default Dynamic;

import { DataGridPro } from "@mui/x-data-grid-pro";
import moment from "moment";
import React, { useState } from "react";

export default function Dynamic() {
   const [fromdate, setFromdate] = useState(null);
    const [todate, setTodate] = useState(null);

    const date = moment(fromdate).format("YYYY-MM-DD");
    const date1 = moment(todate).format("YYYY-MM-DD");

    var getDaysArray = function (start, end) {
      for (
        var arr = [], dt = new Date(start);
        dt <= new Date(end);
        dt.setDate(dt.getDate() + 1)
      ) {
        arr.push(new Date(dt));
      }
      return arr;
    };
    var daylist = getDaysArray(new Date(date), new Date(date1));
    const b = daylist.map((v) => {
      return  moment(v).format("YYYY-MM-DD");
    });

    const columns = [
      {
        field: "Lot",
        headerName: "Lot#",
        width: 200,
        editable: false
      },
      { field: "Bill", headerName: "Bill#", width: 130, editable: false },
      {
        field: "Shelf",
        headerName: "Shelf",
        width: 200,
        editable: false
      },
      {
        field: "Bin",
        headerName: "Bin",
        width: 200,
        editable: false
      },
      {
        field: "Rate",
        headerName: "Rate",
        width: 200,
        editable: false
      },
      {
        field: "Stock",
        headerName: "Stock Balance Qty.",
        width: 200,
        editable: false
      },
      {
        field: "Transfer",
        headerName: "Transfer Qty.",
        width: 200,
        editable: true
      },
      {
        field: "Total",
        headerName: "Total",
        width: 200,
        valueGetter: (params) => params.row.Transfer * params.row.Rate
      },
      {
        field: "2022-10-10",
        headerName: b,
        width: 200,
        valueGetter: (params) => params.row.Transfer * params.row.Rate
      }
    ];
  const rows = [
    {
      id: 1,
      Lot: "2101000134",
      Bill: "M0000013092",
      Shelf: "W13-A1",
      Bin: "B01",
      Rate: 221,
      Stock: 128.0,
      Transfer: 12
    }
  ];

  return (
    <div style={{ height: 520, width: "100%" }}>
       <label>From date:</label>
       <input
        type="date"
        name="fromdate"
        value={fromdate}
        onChange={(e) => setFromdate(e.target.value)}
      />
      &nbsp;&nbsp;
      <label>To date:</label>
      <input
        type="date"
        name="todate"
        value={todate}
        onChange={(e) => setTodate(e.target.value)}
      />
      <DataGridPro
        columns={columns}
        rows={rows}
        rowHeight={38}
        checkboxSelection
        disableSelectionOnClick
        // onCellEditCommit={onUpdateCell}
      />
    </div>
  );
}

