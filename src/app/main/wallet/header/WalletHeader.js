import { Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Button } from "@mui/material"
import hasActionPermission from "src/utils/hasActionPermission";
import TopupWalletDialog from "../pop-up/TopupWalletDialog";

function WalletHeader({ t, walletBalance, setRefreshTable }) {
  const [showTopup, setShowTopup] = useState(false)
  const allPermissions = useSelector(({ auth }) => auth.permissions);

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

        <div className="flex items-center gap-10 mt-5">
          <Typography className="font-semibold">
            {t("CURRENTBALANCE")}:
            <span className="ml-2"> ₹ {walletBalance || 0}</span>
          </Typography>
        </div>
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
      ) : ""}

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
