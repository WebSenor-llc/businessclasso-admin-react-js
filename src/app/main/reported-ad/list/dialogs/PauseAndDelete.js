import store from "app/store/index"
import React, { useState } from "react"
import { showMessage } from "app/store/fuse/messageSlice"
import { Button, Typography, TextField } from "@mui/material"
import apiService from "src/app/services/apiService/apiService"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"

function PauseAndDelete({ showPauseModal, setShowPauseModal, setRefreshTable, modalData }) {
    const adStatus = modalData?.ads?.status
    const [reason, setReason] = useState('')
    const [loading, setloading] = useState(false)

    function handlePauseSubmit() {
        setloading(true)
        const _payload = new FormData()
        _payload.append("id", modalData?.advertisement_id)
        if (modalData?.modalAction == "pause") {
            _payload.append("status", "Pause-Temporarily")
        } else {
            _payload.append("status", "Backout")
            _payload.append("backout_reason", reason)
        }
        apiService.updateAdStatus(_payload).then(res => {
            if (res?.code == 200) {
                setRefreshTable(true)
                setShowPauseModal(false)
                store.dispatch(showMessage({ message: res?.message, variant: "success" }))
            }
        }).catch(error => console.log(error)).finally(() => setloading(false))
    }

    return (
        <CommonActionModal
            open={showPauseModal}
            title={modalData?.modalAction == "pause" ? "Pause Confirmation" : "Stop Confirmation"}
            handleClose={() => setShowPauseModal(false)}
            content={
                <div>
                    {(adStatus == "Backout" || adStatus == "Pause" || adStatus == "Pause-Temporarily") ? (
                        <Typography className="font-medium">
                            You cannot take action on this report because the advertisement is already stopped or paused.
                        </Typography>
                    ) : (
                        <div>
                            {modalData?.modalAction == "pause" && (
                                <Typography className="font-medium">
                                    Are you sure you want to temporarily pause this advertisement?
                                </Typography>
                            )}

                            {modalData?.modalAction == "stop" && (
                                <TextField
                                    className="w-full"
                                    label="Enter Reason"
                                    type="text"
                                    variant="outlined"
                                    multiline
                                    minRows={4}
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                />
                            )}
                        </div>
                    )}
                </div>
            }
            actions={
                <React.Fragment>
                    <Button
                        size="small"
                        onClick={() => setShowPauseModal(false)}
                    >
                        Cancel
                    </Button>
                    {(adStatus != "Backout" && adStatus != "Pause" && adStatus != "Pause-Temporarily") && (
                        <Button
                            size="small"
                            color="secondary"
                            variant="contained"
                            disabled={
                                Boolean(loading) ||
                                (modalData?.modalAction == "stop" && !reason)
                            }
                            onClick={handlePauseSubmit}
                        >
                            {loading ? "Please wait" : "Yes"}
                        </Button>
                    )}
                </React.Fragment>
            }
        />
    )
}

export default PauseAndDelete