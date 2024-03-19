import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { Button } from "@mui/material"
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
    {
        id: "name",
        align: "left",
        disablePadding: false,
        label: "Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "description",
        align: "left",
        disablePadding: false,
        label: "Description",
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

function ServiceCategoryList() {
    const { t } = useTranslation("manage-services")
    const navigate = useNavigate();
    const { user } = store.getState()
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    function pageEditProps(rowData) {
        navigate("/apps/service-category/form/" + rowData?.id);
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
                    title={t("SERVICECATEGORY")}
                    action={"/apps/service-category/form"}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'accounting_services_category_create'}
                    navigateBack={() => navigate(-1)}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["name", "description", "created_at"]}
                    downloadPdf={true}
                />
            }
            content={
                <div className="px-6">
                    <ListTable
                        propsFilter={true}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"category?item_type=Service&store_id=" + user?.data?.selected_store?.id}
                        editRoleAction={
                            hasActionPermission("accounting_services_category_update", allPermissions) ? (
                                <Button
                                    color="secondary"
                                    variant="contained"
                                    size="small"
                                    onGetProps={pageEditProps}
                                >
                                    {t("EDIT")}
                                </Button>
                            ) : ""
                        }
                        actionLength={2}
                    />
                </div>
            }
        />
    )
}

export default ServiceCategoryList