import FusePageCarded from "@fuse/core/FusePageCarded";
import ActualSummary from "./ActualSummary";
import BudgetVsActual from "./BudgetVsActual";
import SummaryTable from "./SummaryTable";
import { useEffect, useState } from "react";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import FuseLoading from "@fuse/core/FuseLoading";
import commonUtils from "src/utils/commonUtils";

const Report = () => {
  const { user } = store.getState();
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState([]);

  const getReportData = async () => {
    setLoading(true);
    try {
      const response = await apiService.getExpensesGraphs(
        "all-category",
        user?.data?.selected_store?.id
      );

      const data = response?.data;
      if (data?.length) {
        const temp = [];

        for (const item of data) {
          temp.push({
            category: {
              name: item?.category_label,
              budget: Number(item?.budget) || 0,
            },
            expense: Number(item?.amount) || 0,
            color: commonUtils.generateRandomColor(),
          });
        }

        setReportData(temp)
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getReportData();
  }, []);

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      content={
        loading ? (
          <FuseLoading />
        ) : (
          <div className="px-10 py-20 grid gap-20 w-full bg-white">
            <div className="flex gap-10">
              <div className="flex-1">
                <ActualSummary data={reportData} />
              </div>
              <div className="flex-1">
                <BudgetVsActual data={reportData} />
              </div>
            </div>
            <SummaryTable data={reportData} />
          </div>
        )
      }
    />
  );
};

export default Report;

const data = [
  { category: { name: "Travel", budget: 10000 }, expense: 12000 },
  { category: { name: "Auto", budget: 15000 }, expense: 17000 },
  { category: { name: "Home", budget: 10000 }, expense: 11000 },
  { category: { name: "Food", budget: 8000 }, expense: 9000 },
  { category: { name: "Entertainment", budget: 6000 }, expense: 7000 },
  { category: { name: "Medical", budget: 3000 }, expense: 4000 },
  { category: { name: "Utilities", budget: 2000 }, expense: 2500 },
  { category: { name: "Personal Items", budget: 2500 }, expense: 3000 },
  { category: { name: "Other", budget: 7000 }, expense: 7500 },
];
