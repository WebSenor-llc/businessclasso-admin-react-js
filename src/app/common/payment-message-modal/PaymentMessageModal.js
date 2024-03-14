import React from "react"
import { useSelector } from "react-redux"
import { useDispatch } from "react-redux"
import PaymentSuccess from "./PaymentSuccess"
import PaymentFailed from "./PaymentFailed"
import { useNavigate } from "react-router-dom"
import { Button } from "@mui/material"
import CommonActionModal from "../common-action-modal/CommonActionModal"
import { setPaymentMessageData, setShowPaymentMessageModal } from "app/store/paymentMessageSlice"
import i18n from "src/i18n"
import en from "../i18n/en"
import hi from "../i18n/hi"
import { useTranslation } from "react-i18next"

i18n.addResourceBundle("en", "common", en)
i18n.addResourceBundle("tr", "common", hi)

function PaymentMessageModal() {
    const { t } = useTranslation("common")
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
                        <PaymentSuccess t={t} />
                    )}

                    {(modalData?.order_status == "Failure" || modalData?.order_status == 'Aborted') && (
                        <PaymentFailed t={t} />
                    )}

                    <div className="text-center flex justify-center mt-10">
                        <Button
                            color="secondary"
                            variant="contained"
                            className="w-[100px]"
                            onClick={handleClose}
                        >
                            {t("OK")}
                        </Button>
                    </div>
                </div>
            }
        />
    )
}

export default PaymentMessageModal