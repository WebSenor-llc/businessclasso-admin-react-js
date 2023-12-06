import FusePageCarded from "@fuse/core/FusePageCarded"
import ListTable from "app/shared-components/table/ListTable"
import store from "app/store/index"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"

const cols = [
    {
        id: "profile_src",
        align: "lef",
        disablePadding: false,
        label: "Profile",
        sort: false,
        showInFilter: true,
        isImageSrc: true,
    },
    {
        id: "name",
        align: "left",
        disablePadding: false,
        label: "Customer Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "wallet_balance",
        align: "left",
        disablePadding: false,
        label: "Wallet Balance",
        sort: false,
        showInFilter: true,
    },
]

function MyCustomerList() {
    const navigate = useNavigate()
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
            header={<CommonListHeader title={"My Customers"} navigateBack={() => navigate(-1)} />}
            content={
                <div className="px-6">
                    <ListTable
                        propsFilter={true}
                        isCheckbox={false}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"all-customers"}
                    />
                </div>
            }
        />
    )
}

export default MyCustomerList