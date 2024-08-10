import { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import apiService from "src/app/services/apiService/apiService";

const Quarterly = ({ store_id }) => {
  const [data, setData] = useState([]);

  const getQuarterlyGraph = async () => {
    try {
      const response = await apiService.getExpensesGraphs(
        "quarterly",
        store_id
      );
      if (response?.code == 200) {
        setData(response?.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getQuarterlyGraph();
  }, []);

  const series = [
    {
      name: "Expenses",
      data: data?.map((expense) => expense?.fill_expanses),
    },
  ];

  const options = {
    chart: {
      type: "bar",
      height: 350,
      background: 'linear-gradient(120deg, #f0faff, #d0e7ff)',
    },
    title: {
      text: "Quarterly Budget:",
      align: "center",
      margin: 10,
      style: {
        fontSize: "20px",
        fontWeight: "bold",
        color: "#263238",
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "50%",
        endingShape: "rounded",
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: data?.map((expense) => expense?.quarter_label),
      labels: {
        style: {
          fontStyle: "normal",
          fontSize: "12px",
          colors: ["#333"],
        },
      },
    },
    fill: {
      opacity: 1,
      colors: ["#00E396"],
    },
    tooltip: {
      y: {
        formatter: (val) => val?.toFixed(2),
      },
    },
  };

  return (
    <div>
      <Chart options={options} series={series} type="bar" height={350} />
    </div>
  );
};

export default Quarterly;
