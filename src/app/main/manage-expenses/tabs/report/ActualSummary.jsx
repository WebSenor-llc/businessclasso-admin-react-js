import Chart from "react-apexcharts";
import { useTranslation } from "react-i18next";

const ActualSummary = ({ data }) => {
  const { t } = useTranslation('manage-expense')
  const labels = data?.map((item) => item?.category?.name);
  const series = data?.map((item) => item?.expense);

  const chartOptions = {
    chart: {
      type: "donut",
    },
    labels,
    legend: {
      position: "right",
    },
    dataLabels: {
      enabled: false,
      formatter: function (_, opts) {
        const expense = series[opts?.seriesIndex];
        return expense.toLocaleString();
      },
    },
    tooltip: {
      y: {
        formatter: (val) => val?.toLocaleString(),
      },
    },
    colors: data?.map(v => v?.color),
    title: {
      text: t('actualSummary'),
      align: "center",
      style: {
        fontSize: "18px",
      },
    },
  };

  return (
    <Chart options={chartOptions} series={series} type="donut" width="500" />
  );
};

export default ActualSummary;
