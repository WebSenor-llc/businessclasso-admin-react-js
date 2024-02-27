import FusePageCarded from "@fuse/core/FusePageCarded"
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable"
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
    {
        id: "id",
        align: "left",
        disablePadding: false,
        label: "Material Id",
        sort: false,
        showInFilter: true,
    },
    {
        id: "qualitie",
        align: "left",
        disablePadding: false,
        label: "Title",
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
]

function MaterialQualityList() {
    const { t } = useTranslation("manage-printing")
    const navigate = useNavigate();
    const { category_id, product_id } = useParams()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    function pageEditProps(rowData) {
        navigate(`/apps/manage-printing/${category_id}/${product_id}/material-quality/form/${rowData?.id}`);
    }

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
                    title={t("MATERIALQUALITIES")}
                    redirectUrl={`/apps/manage-printing/${category_id}/product-quality/list`}
                    action={`/apps/manage-printing/${category_id}/${product_id}/material-quality/form`}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'admin_master_printing_create'}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["id", "qualitie", "created_at"]}
                    downloadPdf={true}
                />
            }
            content={
                <ListTable
                    propsFilter={true}
                    isCheckbox={false}
                    cols={cols}
                    onGetTableData={onGetTableData}
                    resource={"printing-material-qualities?id=" + product_id}
                    editRoleAction={
                        hasActionPermission("admin_master_printing_update", allPermissions) ? (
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
                />
            }
        />
    )
}

export default MaterialQualityList