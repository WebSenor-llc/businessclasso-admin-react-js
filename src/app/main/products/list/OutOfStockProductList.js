import FusePageCarded from "@fuse/core/FusePageCarded"
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"

const cols = [
    {
        id: "barcode_no",
        align: "left",
        disablePadding: false,
        label: "Barcode Number",
        sort: false,
        showInFilter: true,
    },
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
]

function OutOfStockProductList() {
    const navigate = useNavigate()
    const { user } = store.getState()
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
            header={<CommonListHeader title={"Out Of Stock Products"} navigateBack={() => navigate(-1)} />}
            content={
                <div className="px-6">
                    <ListTable
                        propsFilter={true}
                        isCheckbox={false}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"admin-product-outofstock/" + user?.data?.selected_store_id}
                    />
                </div>
            }
        />
    )
}

export default OutOfStockProductList