import ListTable from "app/shared-components/table/ListTable";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { useTranslation } from "react-i18next";

const cols = [
    {
        id: "user.name",
        align: "left",
        disablePadding: false,
        label: "Feedback By",
        sort: false,
        showInFilter: true,
        feedback_list: true,
    },
    {
        id: "user.role_name",
        align: "left",
        disablePadding: false,
        label: "User Role",
        sort: false,
        showInFilter: true,
    },
    {
        id: "user.address.area",
        align: "left",
        disablePadding: false,
        label: "Area",
        sort: false,
        showInFilter: true,
    },
    {
        id: "user.mobile",
        align: "left",
        disablePadding: false,
        label: "Mobile Number",
        sort: false,
        showInFilter: true,
    },
    {
        id: "feedback",
        align: "left",
        disablePadding: false,
        label: "Feedback",
        sort: false,
        showInFilter: true,
    },
    {
        id: "created_at",
        align: "left",
        disablePadding: false,
        label: "Created At",
        sort: false,
        showInFilter: true,
    },
]

function FeedbackList() {
    const { t } = useTranslation("feedback")
    const navigate = useNavigate();
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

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
                    title={t("FEEDBACK")}
                    navigateBack={() => navigate(-1)}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["user.name", "user.mobile", "feedback", "created_at"]}
                    downloadPdf={true}
                />
            }
            content={
                <div className="px-6">
                    <ListTable
                        propsFilter={true}
                        isCheckbox={false}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"feedback-list"}
                    />
                </div>
            }
        />
    )
}

export default FeedbackList