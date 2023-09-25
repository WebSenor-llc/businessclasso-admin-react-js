import { Tooltip } from "@mui/material"
import ListTable from "app/shared-components/table/ListTable"
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FileCopyOutlinedIcon from '@mui/icons-material/FileCopyOutlined';

const cols = [
    {
        id: "campaign_name",
        align: "left",
        disablePadding: false,
        label: "Capaign Name",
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

function PublishedAdList({ handleDuplicateAd, refreshTable, setRefreshTable }) {
    const navigate = useNavigate()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    function pageViewProps(rowData) {
        navigate('/apps/advertisement/report/' + rowData?.id)
    }

    return (
        <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"advertisement?status=Publish"}
            actionLength={2}
            isRefresh={refreshTable}
            resetRefresh={setRefreshTable}
            viewRowData={
                <Tooltip title="Duplicate Ad">
                    <FileCopyOutlinedIcon
                        className="cursor-pointer text-gray-800"
                        onGetProps={handleDuplicateAd}
                    />
                </Tooltip>
            }
        />
    )
}

export default PublishedAdList