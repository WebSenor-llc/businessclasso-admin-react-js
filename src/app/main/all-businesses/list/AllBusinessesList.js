import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = [
    {
        id: 'business_name',
        align: 'left',
        disablePadding: false,
        label: 'Business Name',
        sort: false,
        showInFilter: true,
    },
    {
        id: 'business_type',
        align: 'left',
        disablePadding: false,
        label: 'Business Type',
        sort: false,
        showInFilter: true,
    },
    {
        id: 'business_mobile',
        align: 'left',
        disablePadding: false,
        label: 'Business',
        sort: false,
        showInFilter: true,
    },

    {
        id: 'action',
        align: 'left',
        disablePadding: false,
        label: 'Action',
        sort: false,
        isAction: true,
        showInFilter: false,
    },
]

function AllBusinessesList() {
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
                    title={"All Businesses"}
                    navigateBack={() => navigate(-1)}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["title", "slab", "status", "created_at"]}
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
                        resource={"all-store-list"}
                        downloadStoreQR={true}
                    />
                </div>
            }
        />
    )
}

export default AllBusinessesList