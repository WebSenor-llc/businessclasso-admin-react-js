import React from "react"
import { Button } from "@mui/material"
import CommonActionModal from "../common-action-modal/CommonActionModal"

function DeleteConfirmation({ show, setShow, loading, onSubmit }) {
    return (
        <CommonActionModal
            open={show}
            handleClose={() => setShow(false)}
            title={"Delete Confirmation"}
            content="Are you sure you want to delete?"
            actions={
                <React.Fragment>
                    <Button
                        disabled={Boolean(loading)}
                        onClick={() => setShow(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        color="secondary"
                        variant="contained"
                        disabled={Boolean(loading)}
                        onClick={onSubmit}
                    >
                        Yes
                    </Button>
                </React.Fragment>
            }
        />
    )
}

export default DeleteConfirmation