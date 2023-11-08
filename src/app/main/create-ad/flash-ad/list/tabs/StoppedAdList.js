import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";

const cols = [
    {
        id: "campaign_name",
        align: "left",
        disablePadding: false,
        label: "Campaign Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "images.image_src",
        align: "lef",
        disablePadding: false,
        label: "Banner",
        sort: false,
        showInFilter: true,
        isImageSrc: true,
    },
    {
        id: "remaining_budget",
        align: "left",
        disablePadding: false,
        label: "Prepaid Budget",
        sort: false,
        showInFilter: true,
    },
    {
        id: "postpaid_budget",
        align: "left",
        disablePadding: false,
        label: "Postpaid Budget",
        sort: false,
        showInFilter: true,
    },
    {
        id: "postpaid_remaining_budget",
        align: "left",
        disablePadding: false,
        label: "Postpaid Remaining Budget",
        sort: false,
        showInFilter: true,
    },
    {
        id: "ad_type",
        align: "left",
        disablePadding: false,
        label: "Ad Type",
        sort: false,
        showInFilter: true,
    },
];

function StoppedAdList() {
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    return (
        <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"advertisement?status=Backout&advertisement_type=Flash"}
            actionLength={2}
        />
    )
}

export default StoppedAdList