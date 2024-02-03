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

function PaymentFailed() {
    return (
        <div>
            <Lottie options={options} width={200} />
            <Typography className="text-[24px] font-medium text-center">Oops</Typography>
            <Typography className="text-[18px] font-medium text-center">
                Payment could not be processed successfully.
            </Typography>
        </div>
    )
}

export default PaymentFailed