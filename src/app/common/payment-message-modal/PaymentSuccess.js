import { Typography } from "@mui/material"
import SuccessLottie from "./animation/payment-success.json"
import Lottie from "react-lottie";

const options = {
    loop: true,
    autoplay: true,
    animationData: SuccessLottie,
    rendererSettings: {
        preserveAspectRatio: "xMidYMid slice",
    },
};

function PaymentSuccess() {
    return (
        <div>
            <Lottie options={options} width={200} />
            <Typography className="text-[24px] font-medium text-center">Thank You</Typography>
            <Typography className="text-[18px] font-medium text-center">
                Congratulations! Your payment has been successfully processed.
            </Typography>
        </div>
    )
}

export default PaymentSuccess