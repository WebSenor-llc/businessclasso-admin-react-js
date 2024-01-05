import { Typography } from "@mui/material";
import { motion } from "framer-motion";

function WalletHeader({ walletBalance }) {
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
          Wallet History
        </Typography>

        <div className="flex items-center gap-10 mt-5">
          <Typography className="font-semibold">
            Current Balance:
            <span className="ml-2"> ₹ {walletBalance || 0}</span>
          </Typography>
        </div>
      </div>
    </div>
  );
}

export default WalletHeader;
