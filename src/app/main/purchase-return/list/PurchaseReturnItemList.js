import FuseLoading from "@fuse/core/FuseLoading"
import FusePageCarded from "@fuse/core/FusePageCarded"
import ListTable from "app/shared-components/table/ListTable"
import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"

const cols = [
    {
        id: "invoice_no",
        align: "left",
        disablePadding: false,
        label: "Invoice Number",
        sort: false,
        showInFilter: true,
    },
    {
        id: "payment_status",
        align: "left",
        disablePadding: false,
        label: "Payment Status",
        sort: false,
        showInFilter: true,
    },
    {
        id: "per_product_price",
        align: "left",
        disablePadding: false,
        label: "Per Product Price",
        sort: false,
        showInFilter: true,
    },
    {
        id: "return_date",
        align: "left",
        disablePadding: false,
        label: "Return Date",
        sort: false,
        showInFilter: true,
    },
    {
        id: "return_status",
        align: "left",
        disablePadding: false,
        label: "Return Status",
        sort: false,
        showInFilter: true,
    }
]

function PurchaseReturnItemList() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);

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
                    navigateBack={() => navigate(-1)}
                    title={"Purchase Return Items"}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["invoice_no", "payment_status", "per_product_price", "return_date", "return_status"]}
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
                            isCheckbox={true}
                            cols={cols}
                            onGetTableData={onGetTableData}
                            resource={"purchase-return-list?purchase_id=" + id}
                            actionLength={2}
                        />
                    </div>
                )
            }
        />
    )
}

export default PurchaseReturnItemList