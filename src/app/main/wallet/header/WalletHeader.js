import { Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Button } from "@mui/material";
import hasActionPermission from "src/utils/hasActionPermission";
import TopupWalletDialog from "../pop-up/TopupWalletDialog";
import clsx from "clsx";

function WalletHeader({
  t,
  user,
  walletBalance,
  setRefreshTable,
  setWalletId,
}) {
  const [showTopup, setShowTopup] = useState(false);
  const allPermissions = useSelector(({ auth }) => auth.permissions);
  const currency = user?.data?.selected_store?.currency_data?.symbol;

  const onClick = (wallet_id) => {
    if (wallet_id) {
      const tableContainer = document.getElementById("table-container");
      setTimeout(() => {
        tableContainer.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }, 100);

      setWalletId(wallet_id);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row space-y-16 sm:space-y-0 flex-1 w-full items-center justify-between py-32 px-24 md:px-32">
      <div>
        <Typography
          component={motion.span}
          initial={{ x: -20 }}
          animate={{ x: 0, transition: { delay: 0.2 } }}
          delay={300}
          className="text-24 md:text-32 font-extrabold tracking-tight"
        >
          {t("WALLETHISTORY")}
        </Typography>

        {walletBalance?.length > 0 && (
          <div className="flex items-center gap-20 mt-10">
            {walletBalance?.map((item, key) => {
              const balance = item?.value?.balance
                ? parseFloat(item?.value?.balance)?.toFixed(2)
                : item?.value
                ? parseFloat(item?.value)?.toFixed(2)
                : 0;
              const wallet_id = item?.value?.wallet_id;

              return (
                <div
                  key={key}
                  className={clsx(
                    "bg-white p-20 rounded-md text-center shadow-md",
                    {
                      "cursor-pointer": wallet_id,
                    }
                  )}
                  onClick={() => onClick(wallet_id)}
                >
                  <Typography className="font-medium">{item?.title}</Typography>
                  <Typography className="font-semibold mt-5">
                    {currency} {balance}
                  </Typography>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {hasActionPermission("top_up_wallet_balance", allPermissions) ? (
        <div className="flex flex-col w-full sm:w-auto sm:flex-row space-y-16 sm:space-y-0 flex-1 items-center justify-end space-x-8">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}
          >
            <Button
              className=""
              variant="contained"
              color="secondary"
              onClick={() => setShowTopup(true)}
            >
              {t("WALLETTOPUP")}
            </Button>
          </motion.div>
        </div>
      ) : (
        ""
      )}

      {showTopup && (
        <TopupWalletDialog
          t={t}
          show={showTopup}
          setShow={setShowTopup}
          setRefreshTable={setRefreshTable}
        />
      )}
    </div>
  );
}

export default WalletHeader;
