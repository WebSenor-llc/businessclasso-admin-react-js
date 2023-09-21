import { Button } from "@mui/material"

function SubmitButtons({ activeStep, handleBack, adStatus, setShowPaymentModal }) {
    return (
        <div className="mt-5 flex gap-10 justify-end">
            {activeStep !== 0 ? (
                <Button
                    variant="contained"
                    color="secondary"
                    onClick={handleBack}
                >
                    Back
                </Button>
            ) : null}
            {activeStep !== 4 ? (
                <Button
                    variant="contained"
                    color="secondary"
                    type="submit"
                >
                    Next
                </Button>
            ) : null}

            {adStatus == "Unpublish" ? (
                activeStep == 4 ? (
                    <Button
                        variant="contained"
                        color="secondary"
                        onClick={() => setShowPaymentModal(true)}
                    >
                        Make Payment
                    </Button>
                ) : null
            ) : (
                <>
                    {activeStep == 4 ? (
                        <Button
                            variant="contained"
                            color="secondary"
                            type="submit"
                            name="draft"
                        >
                            Save as Draft
                        </Button>
                    ) : null}

                    {activeStep == 4 ? (
                        <Button
                            variant="contained"
                            color="secondary"
                            type="submit"
                            name="upload"
                        >
                            Upload Ad
                        </Button>
                    ) : null}
                </>
            )}
        </div>
    )
}

export default SubmitButtons