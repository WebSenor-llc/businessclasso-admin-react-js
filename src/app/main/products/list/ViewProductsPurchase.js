import { useState } from "react"
import FusePageCarded from "@fuse/core/FusePageCarded"
import ListTable from "app/shared-components/table/ListTable"
import { useParams, useNavigate } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"

const cols = [
    {
        id: "created_at",
        align: "left",
        disablePadding: false,
        label: "Purchases Date",
        sort: false,
        showInFilter: true,
    },
    {
        id: "qty",
        align: "left",
        disablePadding: false,
        label: "Quantity",
        sort: false,
        showInFilter: true,
    },
    {
        id: "per_product_price",
        align: "left",
        disablePadding: false,
        label: "Purchase Price",
        sort: false,
        showInFilter: true,
    },
    {
        id: "selling_price",
        align: "left",
        disablePadding: false,
        label: "Selling Price",
        sort: false,
        showInFilter: true,
    },
    {
        id: "common_identifier",
        align: "left",
        disablePadding: false,
        label: "IMEI/Serial number",
        sort: false,
        showInFilter: true,
    },
    {
        id: "expiry_date",
        align: "left",
        disablePadding: false,
        label: "Expiry Date",
        sort: false,
        showInFilter: true,
    },
    {
        id: "batch_no",
        align: "left",
        disablePadding: false,
        label: "Batch Number",
        sort: false,
        showInFilter: true,
    },
    {
        id: "floor_no",
        align: "left",
        disablePadding: false,
        label: "Floor Number",
        sort: false,
        showInFilter: true,
    },
    {
        id: "rack_no",
        align: "left",
        disablePadding: false,
        label: "Rack Number",
        sort: false,
        showInFilter: true,
    },
    {
        id: "row_no",
        align: "left",
        disablePadding: false,
        label: "Row Number",
        sort: false,
        showInFilter: true,
    },
    {
        id: "box_no",
        align: "left",
        disablePadding: false,
        label: "Box Number",
        sort: false,
        showInFilter: true,
    },
]

function ViewProductsPurchase() {
    const navigate = useNavigate()
    const { product_id } = useParams()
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
                    title={`Product's Purchase List`}
                    navigateBack={() => navigate(-1)}
                />
            }
            content={
                <div className="px-6">
                    <ListTable
                        propsFilter={true}
                        isCheckbox={false}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={`purchase-list?product_id=${product_id}`}
                    />
                </div>
            }
        />
    )
}

export default ViewProductsPurchase