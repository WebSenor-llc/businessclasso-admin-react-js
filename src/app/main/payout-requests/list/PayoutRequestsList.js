import FusePageCarded from "@fuse/core/FusePageCarded"
import { Tab, Tabs, } from "@mui/material";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import React, { useState } from "react";
import PendingPayouts from "./tabs/PendingPayouts";
import AcceptedPayouts from "./tabs/AcceptedPayouts";
import RejectedPayouts from "./tabs/RejectedPayouts";

function PayoutRequestsList() {
    const navigate = useNavigate();
    const [tabValue, setTabValue] = useState(0)

    function handleChangeTab(event, value) {
        setTabValue(value);
    }

    return (
        <FusePageCarded
            classes={{
                content: "flex",
                contentCard: "overflow-hidden",
                header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
            }}
            header={
                <CommonListHeader
                    title={"Payout Requests"}
                    navigateBack={() => navigate(-1)}
                />
            }
            content={
                <div>
                    <Tabs
                        value={tabValue}
                        onChange={handleChangeTab}
                        indicatorColor="secondary"
                        textColor="secondary"
                        variant="scrollable"
                        scrollButtons="auto"
                        classes={{ root: "w-full h-64 border-b-1" }}
                    >
                        <Tab className="h-64" label="Accepted" />
                        <Tab className="h-64" label="Pending" />
                        <Tab className="h-64" label="Rejected" />
                    </Tabs>

                    {tabValue == 0 && (
                        <AcceptedPayouts />
                    )}

                    {tabValue == 1 && (
                        <PendingPayouts />
                    )}

                    {tabValue == 2 && (
                        <RejectedPayouts />
                    )}
                </div>
            }
        />
    )
}

export default PayoutRequestsList