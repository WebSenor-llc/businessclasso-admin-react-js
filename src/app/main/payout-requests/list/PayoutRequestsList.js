import FusePageCarded from "@fuse/core/FusePageCarded"
import { Tab, Tabs, } from "@mui/material";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import React, { useState } from "react";
import PendingPayouts from "./tabs/PendingPayouts";
import AcceptedPayouts from "./tabs/AcceptedPayouts";
import RejectedPayouts from "./tabs/RejectedPayouts";
import { useTranslation } from "react-i18next";

function PayoutRequestsList() {
    const { t } = useTranslation("payout")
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
                    title={t("PAYOUTREQUESTS")}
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
                        <Tab className="h-64" label={t("ACCEPTED")} />
                        <Tab className="h-64" label={t("PENDING")} />
                        <Tab className="h-64" label={t("REJECTED")} />
                    </Tabs>

                    {tabValue == 0 && (
                        <AcceptedPayouts t={t} />
                    )}

                    {tabValue == 1 && (
                        <PendingPayouts t={t} />
                    )}

                    {tabValue == 2 && (
                        <RejectedPayouts t={t} />
                    )}
                </div>
            }
        />
    )
}

export default PayoutRequestsList