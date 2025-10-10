import clsx from "clsx";
import { useTranslation } from "react-i18next";

const SummaryTable = ({ data }) => {
  const { t } = useTranslation("manage-expense");
  const totalBudget = data?.reduce(
    (sum, item) => sum + item?.category?.budget,
    0
  );
  const totalActual = data?.reduce((sum, item) => sum + item?.expense, 0);
  const totalDiff = totalBudget - totalActual;

  return (
    <div className="w-full mx-auto my-6">
      <h3 className="text-center text-xl font-semibold mb-4">
        {t("summaryByCategory")}
      </h3>
      <div className="overflow-x-auto">
        {data?.length > 0 ? (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="p-3 text-left">Category</th>
                <th className="p-3 text-left">Budget</th>
                <th className="p-3 text-left">Actual</th>
                <th className="p-3 text-left">Difference</th>
              </tr>
            </thead>
            <tbody>
              {data?.map((item, idx) => {
                const budget = item?.category?.budget;
                const actual = item?.expense;
                const diff = budget - actual;

                const type =
                  budget > actual ? "due" : budget < actual ? "adv" : "";

                return (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? "bg-gray-50" : "bg-white"}
                  >
                    <td className="p-3">{item?.category?.name}</td>
                    <td className="p-3 bg-yellow-50">₹{budget?.toFixed(2)}</td>
                    <td className="p-3">₹{actual?.toFixed(2)}</td>
                    <td
                      className={clsx(
                        type === "due"
                          ? "text-red-600"
                          : type === "adv"
                          ? "text-green"
                          : ""
                      )}
                    >
                      ₹{Math.abs(diff)?.toFixed(2)} {type ? `(${type})` : ""}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="font-semibold bg-gray-100">
                <td className="p-3">Total</td>
                <td className="p-3">₹{totalBudget?.toFixed(2)}</td>
                <td className="p-3">₹{totalActual?.toFixed(2)}</td>
                <td className={`p-3 ${totalDiff < 0 ? "text-red-600" : ""}`}>
                  ₹{totalDiff.toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>
        ) : (
          <p className="text-sm text-center font-medium">No expenses</p>
        )}
      </div>
    </div>
  );
};

export default SummaryTable;
