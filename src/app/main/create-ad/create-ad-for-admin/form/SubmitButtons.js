import { Button, Typography } from "@mui/material"

function SubmitButtons({ activeStep, handleBack, adStatus, watch }) {
    return (
        <div className="grid sm:grid-cols-2">
            <div className="flex gap-28">
                {watch("ad_type")?.id !== "" &&
                    <>
                        {watch("campaign_name") && (
                            <div className="flex items-center">
                                <div className="block text-center">
                                    <Typography className="text-md">
                                        {watch('campaign_name')}
                                    </Typography>
                                    <Typography className=" ">
                                        <span className="font-600">Campaign Name</span>
                                    </Typography>
                                </div>
                            </div>
                        )}
                        {watch("ad_type")?.id && (
                            <div className="flex items-center">
                                <div className="block text-center">
                                    <Typography className="text-md">
                                        {watch('ad_type')?.id}
                                    </Typography>
                                    <Typography className=" ">
                                        <span className="font-600">Advertisement Type</span>
                                    </Typography>
                                </div>
                            </div>
                        )}
                        <div className="flex items-center">
                            <div className="block text-center">

                                <Typography className="text-md">
                                    {parseFloat(watch("total_budget"))?.toFixed(2)}
                                </Typography>
                                <Typography className=" ">
                                    <span className="font-600">Total Budget(exclude tax)</span>
                                </Typography>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <div className="block text-center">

                                <Typography className="text-md">
                                    {watch('user_view_limit') != 0 || watch("user_view_limit") != '' ? watch('user_view_limit') : watch("viewers")}
                                </Typography>
                                <Typography className=" ">
                                    <span className="font-600">Available Audience</span>
                                </Typography>
                            </div>
                        </div>
                    </>}
            </div>

            <div className="mt-5 flex gap-10 justify-end">
                {activeStep !== 0 ? (
                    <Button
                        variant="contained"
                        className="primary-color"
                        onClick={handleBack}
                    >
                        Back
                    </Button>
                ) : null}
                {activeStep !== 4 ? (
                    <Button
                        variant="contained"
                        className="primary-color"
                        type="submit"
                        disabled={
                            (
                                (activeStep == 1 && watch("viewers") == 0) ||
                                (activeStep == 3 && (watch("link_one_error") || watch("link_two_error") || watch("link_three_error")))
                            ) ? true : false
                        }
                    >
                        Next
                    </Button>
                ) : null}

                {adStatus == "Unpublish" ? (
                    activeStep == 4 ? (
                        <Button
                            variant="contained"
                            color="secondary"
                            type="submit"
                            name="upload"
                        >
                            Make Payment
                        </Button>
                    ) : null
                ) : (
                    <>
                        {activeStep == 4 ? (
                            <Button
                                variant="contained"
                                className="primary-color"
                                type="submit"
                                name="draft"
                            >
                                Save as Draft
                            </Button>
                        ) : null}

                        {activeStep == 4 ? (
                            <Button
                                variant="contained"
                                className="primary-color"
                                type="submit"
                                name="upload"
                            >
                                Next
                            </Button>
                        ) : null}
                    </>
                )}
            </div>
        </div>
    )
}

export default SubmitButtons