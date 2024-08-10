import { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import apiService from "src/app/services/apiService/apiService";

const Yearly = () => {
  const [data, setData] = useState([]);

  const getYearlyGraph = async () => {
    try {
      const response = await apiService.getExpensesGraphs("yearly");
      if (response?.code == 200) {
        setData(response?.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getYearlyGraph();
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
      background: "#f4f4f4",
    },
    title: {
      text: "Half Yearly Budget:",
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
      categories: data?.map((expense) => expense?.yearly_label),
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

export default Yearly;
