import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import { useEffect, useState } from "react";
import apiService from "src/app/services/apiService/apiService";
import WalletDashboard from "../dashboard/WalletDashboard";
import WalletHeader from "../header/WalletHeader";
import { useTranslation } from "react-i18next";
import formattedTitle from "src/utils/formattedTitle";
import { Button } from "@mui/material";

const cols = [
  {
    id: "type",
    align: "left",
    disablePadding: false,
    label: "Transaction Type",
    sort: false,
    showInFilter: true,
  },
  {
    id: "meta.type",
    align: "left",
    disablePadding: false,
    label: "From",
    sort: false,
    showInFilter: true,
  },
  {
    id: "meta.description",
    align: "left",
    disablePadding: false,
    label: "Description",
    sort: false,
    showInFilter: true,
  },
  {
    id: "amount",
    align: "left",
    disablePadding: false,
    label: "Amount",
    isWalletHistory: true,
    sort: false,
    showInFilter: true,
  },
  {
    id: "transactionDate",
    align: "left",
    disablePadding: false,
    label: "Transaction Date",
    sort: false,
    showInFilter: true,
  },
];

function WalletHistory() {
  const { user } = store.getState();
  const { t } = useTranslation("wallet");
  const [tableData, setTableData] = useState(null);
  const [permission, setPermission] = useState(false);
  const [refreshTable, setRefreshTable] = useState(false);
  const [loading, setLoading] = useState(false);
  const [analytics, setAnalytics] = useState([]);
  const [wallet_Balance, setWallet_Balance] = useState([]);
  const [walletId, setWalletId] = useState("");

  const getAnalyticsData = () => {
    setLoading(true);
    apiService
      .getWalletStaticalData(user?.data?.selected_store?.id)
      .then((res) => {
        setAnalytics(res?.data);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  };

  const walletBalance = () => {
    apiService
      .getWalletBalance(user?.data?.selected_store?.id)
      .then((res) => {
        if (res?.code == 200) {
          const temp = [];
          if (res?.data) {
            for (const key in res?.data) {
              temp.push({
                title: formattedTitle(key),
                value: res?.data?.[key],
              });
            }
          }
          setWallet_Balance(temp);
        }
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getAnalyticsData();
    walletBalance();
  }, []);

  useEffect(() => {
    if (refreshTable) {
      getAnalyticsData();
      walletBalance();
      setRefreshTable(false);
    }
  }, [refreshTable]);

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <WalletHeader
          t={t}
          user={user}
          setWalletId={setWalletId}
          walletBalance={wallet_Balance}
          setRefreshTable={setRefreshTable}
        />
      }
      content={
        <div>
          <WalletDashboard loading={loading} analytics={analytics} />
          <div id="table-container">
            <ListTable
              cols={cols}
              key={walletId}
              propsFilter={true}
              isCheckbox={false}
              isWalletHistory={true}
              isRefresh={refreshTable}
              resetRefresh={setRefreshTable}
              onGetTableData={onGetTableData}
              resource={`wallet-transaction?store_id=${
                user?.data?.selected_store?.id
              }${walletId ? `&wallet_id=${walletId}` : ""}`}
              extraFilter={
                walletId ? (
                  <Button
                    onClick={() => setWalletId("")}
                    className="mt-16 mb-16"
                  >
                    Clear Wallet Filter
                  </Button>
                ) : null
              }
            />
          </div>
        </div>
      }
    />
  );
}

export default WalletHistory;
