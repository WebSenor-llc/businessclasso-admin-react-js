import FusePageCarded from "@fuse/core/FusePageCarded";
import { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import apiService from "src/app/services/apiService/apiService";
import CategoriesCharts from "./CategoriesCharts";

const Categories = ({ t, user }) => {
  const store_id = user?.data?.selected_store?.id;
  const currency = user?.data?.selected_store?.currency_data?.symbol;
  const [graphData, setGraphData] = useState({ top5: [], categories: [] });

  const getTop5Expenses = async () => {
    try {
      const response = await apiService.getExpensesCategoryGraph("", store_id);
      if (response?.code == 200) {
        const data = response?.data || [];
        setGraphData({
          top5: data?.top_5_category_data,
          categories: data?.category_wise_data,
        });
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getTop5Expenses();
  }, []);

  const series = graphData?.top5?.map((expense) => expense?.value);
  const labels = graphData?.top5?.map(
    (expense) => `${expense?.label} : ${expense?.value}`
  );

  const options = {
    chart: {
      type: "pie",
    },
    labels: labels,
    colors: ["#008FFB", "#00E396", "#FEB019", "#FF4560", "#775DD0"],
    legend: {
      position: "right",
    },
    dataLabels: {
      formatter: (val, opts) => {
        return `${opts?.w?.globals?.series?.[opts?.seriesIndex]?.toFixed(2)}`;
      },
    },
    tooltip: {
      y: {
        formatter: (val) => val?.toFixed(2),
      },
    },
  };

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      content={
        <div className="p-10 h-full overflow-auto">
          <div className="text-lg font-semibold">{t("top5expenses")}:</div>
          <div>
            <Chart options={options} series={series} type="pie" width="400" />
          </div>

          <CategoriesCharts data={graphData?.categories} currency={currency} />
        </div>
      }
    />
  );
};

export default Categories;
