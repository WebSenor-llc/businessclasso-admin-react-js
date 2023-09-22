import { Create } from "@mui/icons-material";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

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
        id: "remaining_budget",
        align: "left",
        disablePadding: false,
        label: "Remaining Budget",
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

function UnpublishedAdList() {
    const navigate = useNavigate()
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    function pageEditProps(rowData) {
        navigate("/apps/create-advertisement/form/" + rowData.id);
    }

    return (
        <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"vendor/advertisement?status=Unpublish"}
            editRoleAction={
                <Create
                    id="edit"
                    className="cursor-pointer text-gray-800"
                    onGetProps={pageEditProps}
                />
            }
            actionLength={2}
        />
    )
}

export default UnpublishedAdList