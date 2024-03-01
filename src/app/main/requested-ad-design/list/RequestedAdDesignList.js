import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import SmsOutlinedIcon from '@mui/icons-material/SmsOutlined';
import { Button, IconButton } from "@mui/material"
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";
import { useTranslation } from "react-i18next";

const cols = [
    {
        id: "store.business_name",
        align: "left",
        disablePadding: false,
        label: "Business Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "ad_type",
        align: "left",
        disablePadding: false,
        label: "Advertisement Type",
        sort: false,
        showInFilter: true,
    },
    {
        id: "final_cost",
        align: "left",
        disablePadding: false,
        label: "Final Cost",
        sort: false,
        showInFilter: true,
    },
    {
        id: "request_ad_design_paid_amount",
        align: "left",
        disablePadding: false,
        label: "Paid Amount",
        sort: false,
        showInFilter: true,
    },
    {
        id: "remaining_amount",
        align: "left",
        disablePadding: false,
        label: "Remaining Amount",
        sort: false,
        showInFilter: true,
    },
    {
        id: "status",
        align: "left",
        disablePadding: false,
        label: "Status",
        sort: false,
        showInFilter: true,
    },
    {
        id: "created_at",
        align: "left",
        disablePadding: false,
        label: "Created At",
        sort: false,
        showInFilter: false,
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
]

function RequestedAdDesignList() {
    const { t } = useTranslation("requested-ad-design")
    const navigate = useNavigate();
    const [tableData, setTableData] = useState(null);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    function pageEditProps(rowData) {
        navigate(`/apps/requested-ad-design/form/${rowData?.id}`);
    }

    function handleChat(rowData) {
        navigate('/apps/chat')
    }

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
                    title={t("REQUESTEDADDESIGN")}
                    navigateBack={() => { navigate(-1) }}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["ad_type", "final_cost", "status", "created_at"]}
                    downloadPdf={true}
                />
            }
            content={
                <ListTable
                    propsFilter={true}
                    isCheckbox={false}
                    cols={cols}
                    isCategories={true}
                    onGetTableData={onGetTableData}
                    resource={"ad-design-request"}
                    requestAdDesignList
                    editRoleAction={
                        hasActionPermission("admin_ads_design_request_update", allPermissions) ? (
                            <Button
                                size="small"
                                color="secondary"
                                variant="contained"
                                onGetProps={pageEditProps}
                            >
                                {t("EDIT")}
                            </Button>
                        ) : ""
                    }
                    isChat={
                        hasActionPermission("admin_ads_design_request_update", allPermissions) ? (
                            <IconButton className="mx-4">
                                <SmsOutlinedIcon
                                    onGetProps={handleChat}
                                />
                            </IconButton>
                        ) : ""
                    }
                />
            }
        />
    )
}

export default RequestedAdDesignList