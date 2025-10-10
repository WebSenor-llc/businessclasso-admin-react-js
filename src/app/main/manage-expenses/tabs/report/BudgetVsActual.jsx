import Chart from "react-apexcharts";
import { useTranslation } from "react-i18next";

const BudgetVsActual = ({ data }) => {
  const { t } = useTranslation("manage-expense");
  const categories = data?.map((item) => item?.category?.name);
  const budgetSeries = data?.map((item) => item?.category?.budget);
  const actualSeries = data?.map((item) => item?.expense);

  const chartOptions = {
    chart: {
      type: "bar",
      stacked: false,
      toolbar: {
        show: false,
      },
    },
    xaxis: {
      categories,
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "45%",
      },
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      position: "bottom",
    },
    tooltip: {
      y: {
        formatter: (val) => `₹${val?.toLocaleString()}`,
      },
    },
    colors: ["#1E90FF", "#7CFC00"],
    title: {
      text: t("budgetVsActual"),
      align: "center",
      style: {
        fontSize: "18px",
      },
    },
  };

  const series = [
    {
      name: "Budget",
      data: budgetSeries,
    },
    {
      name: "Actual",
      data: actualSeries,
    },
  ];

  return (
    <Chart options={chartOptions} series={series} type="bar" height={350} />
  );
};

export default BudgetVsActual;
