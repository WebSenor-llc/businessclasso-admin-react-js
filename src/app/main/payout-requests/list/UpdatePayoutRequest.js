import { Typography, Button, TextField } from "@mui/material"
import { showMessage } from "app/store/fuse/messageSlice"
import store from "app/store/index"
import React, { useState } from "react"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"
import apiService from "src/app/services/apiService/apiService"

function UpdatePayoutRequest({ modalData, show, setShow, setRefresh }) {
    const [reason, setReason] = useState('')
    const [loading, setloading] = useState(false)

    function handleUpdatePayout() {
        setloading(true)
        const _payload = new FormData()
        _payload.append("_method", "PUT")
        if (modalData?.modalType == "Accept") {
            _payload.append("status", "Accepted")
        } else {
            _payload.append("status", "Rejected")
            _payload.append("reason", reason)
        }

        apiService.updatePayoutRequest(modalData?.id, _payload).then(res => {
            if (res?.code == 200) {
                store.dispatch(showMessage({ message: res?.message, variant: "success" }))
                setRefresh(true)
                setShow(false)
            }
        }).catch(error => console.log(error)).finally(() => setloading(false))
    }

    return (
        <CommonActionModal
            open={show}
            title="Update Payout Request"
            handleClose={() => setShow(false)}
            content={
                <div>
                    {modalData?.modalType == "Accept" && (
                        <Typography className="font-semibold">
                            Are you sure you want to Accept this payout request?
                        </Typography>
                    )}
                    {modalData?.modalType == "Reject" && (
                        <TextField
                            label="Please Enter Rejection Reason"
                            multiline
                            minRows={4}
                            className="w-full"
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                        />
                    )}
                </div>
            }
            actions={
                <React.Fragment>
                    <Button
                        size="small"
                        onClick={() => setShow(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        size="small"
                        color="secondary"
                        variant="contained"
                        disabled={Boolean(loading) || (modalData?.modalType == "Reject" && !reason)}
                        onClick={handleUpdatePayout}
                    >
                        {loading ? "Please wait" : "Yes"}
                    </Button>
                </React.Fragment>
            }
        />
    )
}

export default UpdatePayoutRequest