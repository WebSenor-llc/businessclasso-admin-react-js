import { showMessage } from "app/store/fuse/messageSlice"
import store from "app/store/index"
import React, { useState } from "react"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"
import apiService from "src/app/services/apiService/apiService"
import { Button } from "@mui/material"

function DeleteReport({ modalData, showDeleteModal, setShowDeleteModal, setRefreshTable }) {
    const [deleting, setDeleting] = useState(false)

    function handleDeleteSubmit() {
        setDeleting(true)
        apiService.deleteReportedAd(modalData?.id).then(res => {
            if (res?.code == 200) {
                setRefreshTable(true)
                setShowDeleteModal(false)
                store.dispatch(showMessage({ message: res?.message, variant: "success" }))
            }
        }).catch(error => console.log(error)).finally(() => setDeleting(false))
    }

    return (
        <CommonActionModal
            open={showDeleteModal}
            title="Delete Confirmation"
            content={<div className="font-medium">Are you sure you want to delete this report?</div>}
            actions={
                <React.Fragment>
                    <Button
                        size="small"
                        onClick={() => setShowDeleteModal(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        size="small"
                        color="secondary"
                        variant="contained"
                        disabled={Boolean(deleting)}
                        onClick={handleDeleteSubmit}
                    >
                        {deleting ? "Please wait" : "Yes"}
                    </Button>
                </React.Fragment>
            }
        />
    )
}

export default DeleteReport