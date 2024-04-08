import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import PollAnalytics from "./PollAnalytics";

const cols = [
    {
        id: "campaign_name",
        align: "left",
        disablePadding: false,
        label: "Campaign Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "name",
        align: "left",
        disablePadding: false,
        label: "User Name",
        sort: false,
        showInFilter: true,
        showBusinessName: true,
    },
    {
        id: "polling_title",
        align: "left",
        disablePadding: false,
        label: "Poll Title",
        sort: false,
        showInFilter: true,
    },
    {
        id: "poll_answer",
        align: "left",
        disablePadding: false,
        label: "Poll Answer",
        sort: false,
        showInFilter: true,
    },
];

function PollDetailsList() {
    const { t } = useTranslation("polls-report")
    const navigate = useNavigate()
    const { poll_id } = useParams()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    return (
        <FusePageCarded
            classes={{
                content: "flex",
                contentCard: "overflow-hidden",
                header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
            }}
            header={
                <CommonListHeader
                    title={t("POLLSDETAIL")}
                    navigateBack={() => navigate(-1)}
                />
            }
            content={
                <React.Fragment>
                    <PollAnalytics id={poll_id} t={t} />

                    <ListTable
                        propsFilter={true}
                        isCheckbox={false}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"polls-report?advertisement_id=" + poll_id}
                    />
                </React.Fragment>
            }
        />
    )
}

export default PollDetailsList