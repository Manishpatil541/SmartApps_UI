import { Chart } from "primereact/chart";

const DepartmentDoughnutChart = ({ departmentData }) => {
  console.log(departmentData);
  const chartData = {
    labels:
      departmentData.length !== 0
        ? departmentData.map((md) => md.industry__industry)
        : [],
    datasets: [
      {
        data:
          departmentData.length !== 0 ? departmentData.map((md) => md.y) : [],
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#ebedef"],
        hoverBackgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#ebedef"],
      },
    ],
  };

  const lightOptions = {
    plugins: {
      legend: {
        labels: {
          color: "#495057",
        },
      },
    },
  };

  return (
    <div>
      <h5 className="text-center">Department Data</h5>
      <Chart
        type="doughnut"
        data={chartData}
        options={lightOptions}
        style={{ width: 350 }}
      />
    </div>
  );
};
export default DepartmentDoughnutChart;
