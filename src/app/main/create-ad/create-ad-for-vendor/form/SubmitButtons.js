import { Button, Typography } from "@mui/material"
import React from "react"
import { useEffect, useState } from "react";

function SubmitButtons({ activeStep, handleBack, watch, adStatus, setShowPaymentModal }) {
    const [total, setTotal] = useState(0)

    useEffect(() => {
        const temp = [
            watch("action_one"),
            watch("action_two"),
            watch("action_three"),
        ];
        const postpaid_amount = watch("view_ad.amount") ? Number(watch("view_ad.amount")) : 0
        const share_amount = watch("share_ad.amount") ? Number(watch("share_ad.amount")) : 0
      
        let total_budget = watch("total_budget") ? Number(watch("total_budget")) : 0
        temp?.forEach(item => {
            total_budget += item?.amount ? Number(item?.amount) : 0
        })

        const total_amount = total_budget + postpaid_amount + share_amount
        setTotal(total_amount)
    }, [watch("action_one.qty"), watch("action_two.qty"), watch("action_three.qty"), watch("view_ad.amount"), watch("share_ad.amount"), watch("total_budget")])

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
                                    {Number(total)?.toFixed(2)}
                                </Typography>
                                <Typography className=" ">
                                    <span className="font-600">Total Budget (exclude tax)</span>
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
                                (activeStep == 1 && ((watch("viewers") == 0) || watch("user_view_limit") < 1 || watch("user_budget") < 1)) ||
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
                    activeStep == 4 ? (
                        <React.Fragment>
                            <Button
                                variant="contained"
                                className="primary-color"
                                type="submit"
                                name="draft"
                            >
                                Save as Draft
                            </Button>
                            <Button
                                variant="contained"
                                className="primary-color"
                                type="submit"
                                name="upload"
                            >
                                Next
                            </Button>
                        </React.Fragment>
                    ) : null
                )}

            </div>
        </div>
    )
}

export default SubmitButtons