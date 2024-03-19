import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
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
        id: "category.name",
        align: "left",
        disablePadding: false,
        label: "Product Category",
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
        id: "action",
        align: "left",
        disablePadding: false,
        label: "Action",
        sort: false,
        isAction: true,
        showInFilter: false,
    },
];

function ServicesList() {
    const { t } = useTranslation("manage-service")
    const navigate = useNavigate();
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
        navigate("/apps/services/form/" + rowData?.id)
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
                    title={t("SERVICES")}
                    action={"/apps/services/form"}
                    navigateBack={() => navigate(-1)}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'accounting_services_create'}
                />
            }
            content={
                <div className="px-6">
                    <ListTable
                        propsFilter={true}
                        isCheckbox={true}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"product?item_type=Service"}
                        editRoleAction={
                            hasActionPermission("accounting_services_update") ? (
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
                    />
                </div>
            }
        />
    )
}

export default ServicesList