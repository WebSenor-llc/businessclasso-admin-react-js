import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = [
    {
        id: "feature.features",
        align: "left",
        disablePadding: false,
        label: "Feature",
        sort: false,
        showInFilter: true,
    },
    {
        id: "material.material",
        align: "left",
        disablePadding: false,
        label: "Material",
        sort: false,
        showInFilter: true,
    },
    {
        id: "quality.qualitie",
        align: "left",
        disablePadding: false,
        label: "Quality",
        sort: false,
        showInFilter: true,
    },
    {
        id: "size.size",
        align: "left",
        disablePadding: false,
        label: "Size",
        sort: false,
        showInFilter: true,
    },
    {
        id: "price",
        align: "left",
        disablePadding: false,
        label: "Price",
        sort: false,
        showInFilter: true,
    },
]

function PrintingPriceList() {
    const { t } = useTranslation("manage-printing")
    const { category_id } = useParams()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const navigate = useNavigate();
    const allPermissions = useSelector(({ auth }) => auth.permissions)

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
                    title={t("PRINTINGPRICE")}
                    navigateBack={() => { navigate(-1) }}
                    redirectUrl="/apps/manage-printing/category/list"
                    actionTitle="Update Price"
                    action={`/apps/manage-printing/${category_id}/price/form`}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'admin_master_printing_create'}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["feature.features", "material.material", "quality.qualitie", "size.size", "price"]}
                    downloadPdf={true}
                />
            }
            content={
                <ListTable
                    propsFilter={true}
                    cols={cols}
                    isCheckbox={false}
                    onGetTableData={onGetTableData}
                    resource={"printing-master-prices/" + category_id}
                />
            }
        />
    )
}

export default PrintingPriceList