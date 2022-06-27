import { Chart } from "primereact/chart";

const FinancialChart = ({ chartData }) => {
  // console.log(chartData.department)
  const basicData = {
    labels: chartData.length !== 0 ? chartData.map((md) => md.label) : [],
    datasets: [
      {
        label: "Planned",
        backgroundColor: "#42A5F5",
        data: chartData.length !== 0 ? chartData.map((md) => md.planned) : [],
      },
      {
        label: "Achieved",
        backgroundColor: "#FFA726",
        data: chartData.length !== 0 ? chartData.map((md) => md.achieved) : [],
      },
    ],
  };

    const getLightTheme = () => {
    let basicOptions = {
      maintainAspectRatio: false,
      aspectRatio: 0.8,
      plugins: {
        legend: true,
      },
      scales: {
        x: {
          ticks: {
            color: "#495057",
          },
          grid: {
            color: "#ebedef",
          },
        },
        y: {
          ticks: {
            color: "#495057",
          },
          grid: {
            color: "#ebedef",
          },
        },
      },
    };

    return {
      basicOptions,
    };
  };
  const { basicOptions } = getLightTheme();

  return (
    <Chart
      type="bar"
      style={{ margin: 25, height: "25em" }}
      data={basicData}
      options={basicOptions}
    />
  );
};

export default FinancialChart;
