import { Create } from "@mui/icons-material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import FileCopyOutlinedIcon from '@mui/icons-material/FileCopyOutlined';
import { Button, Tooltip } from "@mui/material";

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
        align: "lef",
        disablePadding: false,
        label: "Banner",
        vendorStore: true,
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

function UnpublishedAdList({ handleDuplicateAd, setDownloadData, setColumns }) {
    const navigate = useNavigate()
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
        setDownloadData(childData);
    };

    function pageEditProps(rowData) {
        if (rowData?.vendor_id) {
            navigate("/apps/create-ad-for-partner/form/" + rowData?.uuid);
        } else if (rowData?.advertisement_type == 'Flash') {
            navigate("/apps/create-flash-ad/form/" + rowData?.id);
        } else {
            navigate("/apps/create-ad-for-admin/form/" + rowData?.uuid);
        }
    }

    useEffect(()=>{
        setColumns(["campaign_name", "images.image_src", "remaining_budget", "postpaid_budget", "postpaid_remaining_budget", "ad_type"])
    }, []);

    return (
        <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"vendor/advertisement?status=Unpublish"}
            editRoleAction={
                <Button
                    size="small"
                    className="primary-color"
                    variant="contained"
                    onGetProps={pageEditProps}
                >
                    Edit
                </Button>
            }
            viewRowData={
                <React.Fragment>
                    <Button
                        size="small"
                        className="primary-color"
                        variant="contained"
                        onGetProps={handleDuplicateAd}
                    >
                        Repeat Ad
                    </Button>
                </React.Fragment>
            }
        />
    )
}

export default UnpublishedAdList