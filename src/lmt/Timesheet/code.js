import * as React from "react";

import "./style.css";

export default function App() {
  const [data, setData] = React.useState([
    {
      id: 35,

      employee_name: "vivek",

      leave: "Fullday_Leave",

      leave_type: "Earned leave",

      from_date: "2022-09-02",

      to_date: "2022-09-02",

      comment: "kk",

      leave_status: "Requested",
    },

    {
      id: 37,

      employee_name: "vivek",

      leave: "Fullday_Leave",

      leave_type: "Earned leave",

      from_date: "2022-09-07",

      to_date: "2022-09-08",

      comment: "fdt",
    },
  ]);

  
  const finalData = React.useMemo(() => {
    return data.map((d) => ({
      ...d,

      total:
        (new Date(d.to_date) - new Date(d.from_date)) / (3600 * 24 * 1000) + 1,
    }));
  }, [data]);

  console.log(finalData);

  const totalLeaves = React.useMemo(() => {
    // return finalData.reduce((total, data) => total + data.total, 0);

    let sum = 0;

    for (let i = 0; i < finalData.length; i++) {
      sum += finalData[i].total;
    }

    return sum;
  }, [finalData]);

  return (
    <div>
      <table>
        {finalData.map((row) => (
          <tr>
            <td>{row.leave_type}</td>

            <td>{row.from_date}</td>

            <td>{row.to_date}</td>

            <td>{row.to_date}</td>

            <td>{row.total}</td>
          </tr>
        ))}

        <tr>
          <td></td>

          <td></td>

          <td></td>

          <td></td>

          <td>{totalLeaves}</td>
        </tr>
      </table>
    </div>
  );
}
