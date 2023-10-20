import FusePageCarded from "@fuse/core/FusePageCarded"
import { Create } from "@mui/icons-material"
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"

const cols = [
    {
        id: "name",
        align: "left",
        disablePadding: false,
        label: "Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "email",
        align: "left",
        disablePadding: false,
        label: "Email",
        sort: false,
        showInFilter: true,
    },
    {
        id: "mobile",
        align: "left",
        disablePadding: false,
        label: "Mobile",
        sort: false,
        showInFilter: true,
    },
    {
        id: "whatsapp_mobile",
        align: "left",
        disablePadding: false,
        label: "Whatsapp Mobile",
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

function AgentList() {
    const navigate = useNavigate();
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);

    function pageEditProps(rowData) {
        navigate("/apps/update-admin-role/" + rowData.id);
    }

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
                <React.Fragment>
                    <CommonListHeader title={"Agent"}   action={"/apps/admin-role/form"}/>
                </React.Fragment>
            }
            content={
                <ListTable
                    propsFilter={true}
                    cols={cols}
                    onGetTableData={onGetTableData}
                    resource={"admin-user?type=agent"}
                    editRoleAction={
                        <Create
                            id="edit"
                            className="cursor-pointer text-gray-800"
                            onGetProps={pageEditProps}
                        />
                    }
                    actionLength={2}
                />
            }
            innerScroll
        />
    )
}

export default AgentList