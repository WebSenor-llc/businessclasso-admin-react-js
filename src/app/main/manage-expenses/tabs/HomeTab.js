import { motion } from "framer-motion";
import MonthwiseExpenses from "./charts/MonthwiseExpenses";
import AnnuallyExpenses from "./charts/AnnuallyExpenses";
import { useEffect, useState } from "react";
import apiService from "src/app/services/apiService/apiService";
import TotalMonthlyExpenses from "./charts/TotalMonthlyExpenses";
import TotalAnnuallyExpenses from "./charts/TotalAnnuallyExpenses";
import moment from "moment";

const container = {
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

function HomeTab({ t, user }) {
  const [monthlyData, setMonthlyData] = useState([]);
  const [annuallyData, setAnnuallyData] = useState([]);
  const [totalMonthlyData, setTotalMonthlyData] = useState([]);
  const [totalAnnuallyData, setTotalAnnuallyData] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(moment().format("M"));
  const [selectedYear, setSelectedYear] = useState(moment().format("Y"));

  const getStatistics = () => {
    apiService
      .getExpensesStatistics(user?.data?.selected_store?.id, selectedMonth, selectedYear)
      .then((res) => {
        if (res?.code == 200) {
          setMonthlyData(res?.data?.monthly);

          const last_year =
            res?.data?.annually[res?.data?.annually?.length - 1]["year"];

          const temp = [...res?.data?.annually];

          Array.from({ length: 4 }, (_, index) =>
            temp.push({
              year: last_year + index + 1,
              expenses_head: 0,
              expenses_fill: 0,
            })
          );

          setAnnuallyData(temp);
          setTotalMonthlyData(res?.data?.monthly_total);
          setTotalAnnuallyData(res?.data?.annually_total);
        }
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    getStatistics();
  }, [selectedMonth, selectedYear]);

  return (
    <motion.div
      className="grid gap-32 w-full p-24"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={item}>
        <div className="grid lg:grid-cols-2 gap-10">
          <TotalMonthlyExpenses
            t={t}
            totalMonthlyData={totalMonthlyData}
            selectedMonth={selectedMonth}
            setSelectedMonth={setSelectedMonth}
          />
          <TotalAnnuallyExpenses
            t={t}
            totalAnnuallyData={totalAnnuallyData}
            selectedYear={selectedYear}
            setSelectedYear={setSelectedYear}
          />
        </div>
      </motion.div>
      <motion.div variants={item}>
        <MonthwiseExpenses t={t} monthlyData={monthlyData} />
      </motion.div>
      <motion.div variants={item}>
        <AnnuallyExpenses t={t} annuallyData={annuallyData} />
      </motion.div>
    </motion.div>
  );
}

export default HomeTab;
