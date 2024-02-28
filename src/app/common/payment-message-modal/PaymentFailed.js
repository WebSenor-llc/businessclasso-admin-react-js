import { Typography } from "@mui/material"
import FailedLottie from "./animation/payment-failed.json"
import Lottie from "react-lottie";

const options = {
    loop: true,
    autoplay: true,
    animationData: FailedLottie,
    rendererSettings: {
        preserveAspectRatio: "xMidYMid slice",
    },
};

function PaymentFailed({ t }) {
    return (
        <div>
            <Lottie options={options} width={200} />
            <Typography className="text-[24px] font-medium text-center">{t("OOPS")}</Typography>
            <Typography className="text-[18px] font-medium text-center">
                {t("PAYMENTFAILD")}
            </Typography>
        </div>
    )
}

export default PaymentFailed