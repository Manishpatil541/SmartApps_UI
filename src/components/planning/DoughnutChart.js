import { Chart } from "primereact/chart";

const DoughnutChart = ({ graphData }) => {
  const chartData = {
    labels: graphData.length !== 0 ? graphData.map((md) => md.x) : [],
    datasets: [
      {
        data: graphData.length !== 0 ? graphData.map((md) => md.y) : [],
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
      <h5 className="text-center">BDE Data</h5>
      <Chart
        style={{
          alignItem: "center",
          justifyContent: "center",
          width: 350,
        }}
        type="doughnut"
        data={chartData}
        options={lightOptions}
      />
    </div>
  );
};
export default DoughnutChart;
