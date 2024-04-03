import { Button, Typography } from "@mui/material"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"

function ViewBankDetails({ t, show, setShow, modalData }) {

    return (
        <CommonActionModal
            open={show}
            showCloseIcon={true}
            title={t("BANKDETAILS")}
            handleClose={() => setShow(false)}
            content={
                <div className="grid grid-cols-2 gap-10">
                    <div>
                        <Typography className="font-semibold text-lg">
                            {t("BANKNAME")}
                        </Typography>
                        <Typography className="mt-5 font-medium">
                            {modalData?.bank_name}
                        </Typography>
                    </div>
                    <div>
                        <Typography className="font-semibold text-lg">
                            {t("BANKACCOUNTNUMBER")}
                        </Typography>
                        <Typography className="mt-5 font-medium">
                            {modalData?.account_number}
                        </Typography>
                    </div>
                    <div>
                        <Typography className="font-semibold text-lg">
                            {t("ACCOUNTHOLDERNAME")}
                        </Typography>
                        <Typography className="mt-5 font-medium">
                            {modalData?.account_holder_name}
                        </Typography>
                    </div>
                    <div>
                        <Typography className="font-semibold text-lg">
                            {t("IFSCCODE")}
                        </Typography>
                        <Typography className="mt-5 font-medium">
                            {modalData?.ifsc_code}
                        </Typography>
                    </div>
                </div>
            }
            actions={
                <Button
                    size="small"
                    onClick={() => setShow(false)}
                >
                    {t("CLOSE")}
                </Button>
            }
        />
    )
}

export default ViewBankDetails