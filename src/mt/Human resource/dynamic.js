import React from "react";
 

export default function Dynamic() {
  const students = [
    ["Name", "Subject", "Marks","sd","df","t"],
    ["ABC", "Arts", 80],
    ["XYZ", "Science", "70"],
    ["XYZ", "Science", "70"],
  ];
  return (
    <div>
      <table>
        <thead>
          <tr>
            {students[0].map((item, index) => {
              return <th>{item}</th>;
            })}
          </tr>
        </thead>
        <tbody>
          {students.slice(1, students.length).map((item, index) => {
            return (
              <tr>
                <td>{item[0]}</td>
                <td>{item[1]}</td>
                <td>{item[2]}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// import React, { useEffect, useState } from "react";
// import ReactDOM from "react-dom";
// import MUIDataTable from "mui-datatables";

// const Dynamic = () => {
//   function handleChange(event) {
//     setState({ value: event.target.value });
//   }

//   const [state, setState] = useState({ value: "coconut" });

//   const [columns, setColumns] = useState([
//     {
//       name: "Column 1",
//       options: {}
//     },
//     {
//       name: "Column with Input",
//       options: {
//         customBodyRender: (value, tableMeta, updateValue) => {
//           return (
//             <div>
//               <select value={state.value} onChange={handleChange}>
//                 <option value="grapefruit">Grapefruit</option>
//                 <option value="lime">Lime</option>
//                 <option value="coconut">Coconut</option>
//                 <option value="mango">Mango</option>
//               </select>
//             </div>
//           );
//         }
//       }
//     }
//   ]);

//   const options = {
//     responsive: "scroll"
//   };

//   const addColumn = () => {
//     const editableColumns = [...columns];
//     editableColumns.push({
//       name: "NewColumn"
//     });
//     setColumns(editableColumns);
//   };
//   const data = [["value", "value for input"], ["value", "value for input"]];

//   return (
//     <React.Fragment>
//       <MUIDataTable columns={columns} options={options} data={data} />
//       <button onClick={addColumn}>Add Column</button>
//     </React.Fragment>
//   );
// };

// export default Dynamic;