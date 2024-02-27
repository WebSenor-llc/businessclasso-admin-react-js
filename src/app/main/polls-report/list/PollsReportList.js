import FuseLoading from '@fuse/core/FuseLoading'
import FusePageCarded from '@fuse/core/FusePageCarded'
import ListTable from 'app/shared-components/table/ListTable'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CommonListHeader from 'src/app/common/common-list-header/CommonListHeader'
import { Button } from "@mui/material"
import { useTranslation } from 'react-i18next'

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
        id: "ads_commission[0]polling_title",
        align: "left",
        disablePadding: false,
        label: "Poll Title",
        sort: false,
        showInFilter: true,
        vendorStore: true,
    },
    {
        id: "total_polls",
        align: "left",
        disablePadding: false,
        label: "Number Of Votes",
        sort: false,
        showInFilter: true,
    },
    {
        id: "action",
        align: "left",
        disablePadding: false,
        label: "Action",
        sort: false,
        isAction: true,
        showInFilter: false,
    },
];

function PollsReportList() {
    const { t } = useTranslation("polls-report")
    const navigate = useNavigate();
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const [loading, setLoading] = useState(false);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    function pageViewProps(rowData) {
        navigate("/apps/polls-report/detials/" + rowData?.id)
    }

    return (
        <React.Fragment>
            <FusePageCarded
                classes={{
                    content: "flex",
                    contentCard: "overflow-hidden",
                    header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
                }}
                header={
                        <CommonListHeader
                            title={t("POLLSREPORT")}
                            navigateBack={() => { navigate(-1) }}
                            download={true}
                            downloadData={tableData?.data?.data}
                            columns={["campaign_name", "ads_commission[0]polling_title", "total_polls"]}
                            downloadPdf={true}
                        />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="px-6">
                            <ListTable
                                propsFilter={true}
                                isCheckbox={false}
                                cols={cols}
                                onGetTableData={onGetTableData}
                                resource={"polls-report"}
                               viewRowData={
                                    <React.Fragment>
                                        <Button
                                            size="small"
                                            color="secondary"
                                            variant="contained"
                                            onGetProps={pageViewProps}
                                        >
                                            {t("VIEW")}
                                        </Button>
                                    </React.Fragment>
                                }
                            />
                        </div>
                    )
                }
            />
        </React.Fragment>
    )
}

export default PollsReportList