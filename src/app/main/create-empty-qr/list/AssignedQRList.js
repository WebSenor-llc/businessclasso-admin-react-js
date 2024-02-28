import { useState } from "react";
import { Tabs, Tab } from "@mui/material"
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom"
import FusePageCarded from "@fuse/core/FusePageCarded";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import SelfRegistered from "./tabs/SelfRegistered";
import ThroughPromoter from "./tabs/ThroughPromoter";
import { useTranslation } from "react-i18next";

const self_registered_col = ["id", "image_src", "store.business_name", "created_at"]
const through_promoter_col = ["id", "image_src", "promoter.name", "store.business_name", "created_at"]

function AssignedQRList() {
    const { t } = useTranslation("empty-qr")
    const navigate = useNavigate();
    const [tabValue, setTabValue] = useState(0)
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);

    function handleChangeTab(event, value) {
        setTabValue(value);
    }

    const checkPermission = (childData) => {
        setPermission(childData);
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
                    title={t("ASSIGNEDQRLIST")}
                    action={"/apps/create-empty-qr/form"}
                    navigateBack={() => { navigate(-1) }}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'admin_empty_qr_create'}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={tabValue == 0 ? self_registered_col : through_promoter_col}
                    downloadPdf={true}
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
                        <Tab className="h-64" label={t("SELFREGISTERED")} />
                        <Tab className="h-64" label={t("THROUGHPROMOTER")} />
                    </Tabs>

                    {tabValue == 0 && (
                        <SelfRegistered setTableData={setTableData} />
                    )}

                    {tabValue == 1 && (
                        <ThroughPromoter setTableData={setTableData} />
                    )}
                </div>
            }
        />
    )
}

export default AssignedQRList