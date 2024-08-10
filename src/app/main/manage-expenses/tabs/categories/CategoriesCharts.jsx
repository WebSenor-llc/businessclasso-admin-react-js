import Chart from "react-apexcharts";

const CategoriesCharts = ({ data, currency }) => {
  const charts = data?.map((item, index) => {
    const options = {
      chart: {
        type: "donut",
        height: 200,
      },
      dataLabels: {
        formatter: (val, opts) => {
          return `${opts?.w?.globals?.series?.[opts?.seriesIndex]?.toFixed(2)}`;
        },
      },
      fill: {
        colors: [
          "#F44336",
          "#E91E63",
          "#9C27B0",
          "#3F51B5",
          "#2196F3",
          "#4CAF50",
          "#FFC107",
          "#00BCD4",
          "#8BC34A",
          "#FF5722",
        ],
      },
      tooltip: {
        enabled: false,
      },
      legend: {
        show: false,
      },
    };

    const series = [item?.budget, item?.expense_amount];

    return (
      <div key={index}>
        <div className="mb-4 text-lg font-semibold text-center">
          {item?.category_label}
        </div>

        <Chart options={options} series={series} type="donut" height={200} />

        <div className="mt-2 font-medium text-center text-gray-800">
          {currency} {parseFloat(item?.expense_amount).toFixed(2)} / {currency}{" "}
          {parseFloat(item?.budget).toFixed(2)}
        </div>
      </div>
    );
  });

  console.log(data);

  return <div className="flex gap-y-5 flex-wrap mt-10">{charts}</div>;
};

export default CategoriesCharts;
