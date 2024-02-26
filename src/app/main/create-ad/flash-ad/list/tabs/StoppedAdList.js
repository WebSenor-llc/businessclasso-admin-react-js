import ListTable from "app/shared-components/table/ListTable";
import { useEffect, useState } from "react";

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
        id: "images[0]image_src",
        align: "left",
        disablePadding: false,
        label: "Banner",
        vendorStore: true,
        sort: false,
        showInFilter: false,
        isImageSrc: true,
    },
    // {
    //     id: "remaining_budget",
    //     align: "left",
    //     disablePadding: false,
    //     label: "Prepaid Budget",
    //     sort: false,
    //     showInFilter: true,
    // },
    // {
    //     id: "postpaid_budget",
    //     align: "left",
    //     disablePadding: false,
    //     label: "Postpaid Budget",
    //     sort: false,
    //     showInFilter: true,
    // },
    // {
    //     id: "postpaid_remaining_budget",
    //     align: "left",
    //     disablePadding: false,
    //     label: "Postpaid Remaining Budget",
    //     sort: false,
    //     showInFilter: true,
    // },
    {
        id: "ad_type",
        align: "left",
        disablePadding: false,
        label: "Ad Type",
        sort: false,
        showInFilter: true,
    },
];

function StoppedAdList({ setDownloadData, setColumns }) {
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
        setDownloadData(childData);
    };

    useEffect(() => {
        setColumns(["campaign_name", "images.image_src", "remaining_budget", "postpaid_budget", "postpaid_remaining_budget", "ad_type"])
    }, []);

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