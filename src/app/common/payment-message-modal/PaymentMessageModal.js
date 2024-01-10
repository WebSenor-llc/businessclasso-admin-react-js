import React from "react"
import { useSelector } from "react-redux"
import { useDispatch } from "react-redux"
import PaymentSuccess from "./PaymentSuccess"
import PaymentFailed from "./PaymentFailed"
import { useNavigate } from "react-router-dom"
import { Button, Typography } from "@mui/material"
import CommonActionModal from "../common-action-modal/CommonActionModal"
import { setPaymentMessageData, setShowPaymentMessageModal } from "app/store/paymentMessageSlice"

function PaymentMessageModal() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const modalData = useSelector((state) => state?.paymentMessage?.data)
    const modalNavigation = useSelector((state) => state?.paymentMessage?.navigation)
    const isOpen = useSelector((state) => state?.paymentMessage?.showModal)

    function handleClose() {
        dispatch(setShowPaymentMessageModal(false))
        dispatch(setPaymentMessageData(null))
        if (modalNavigation) {
            navigate(modalNavigation)
        }
    }

    return isOpen && (
        <CommonActionModal
            open={isOpen}
            content={
                <div>
                    {modalData?.order_status == "Success" && (
                        <PaymentSuccess />
                    )}

                    {(modalData?.order_status == "Failure" || modalData?.order_status == 'Aborted') && (
                        <PaymentFailed />
                    )}

                    {modalData?.tracking_id && (
                        <Typography className="mb-10 font-medium text-center">
                            Tracking ID: {modalData?.tracking_id}
                        </Typography>
                    )}

                    <div className="text-center flex justify-center mt-10">
                        <Button
                            color="secondary"
                            variant="contained"
                            className="w-[100px]"
                            onClick={handleClose}
                        >
                            OK
                        </Button>
                    </div>
                </div>
            }
        />
    )
}

export default PaymentMessageModal