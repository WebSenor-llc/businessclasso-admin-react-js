import { Button, IconButton } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SmsOutlinedIcon from '@mui/icons-material/SmsOutlined';
import ListTable from "app/shared-components/table/ListTable";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import FusePageCarded from "@fuse/core/FusePageCarded";
import AppConfig from "src/utils/appConfig";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
    {
        id: "user.name",
        align: "left",
        disablePadding: false,
        label: "Seller",
        sort: false,
        showInFilter: true,
    },
    {
        id: "feature",
        align: "left",
        disablePadding: false,
        label: "Feature",
        sort: false,
        showInFilter: true,
    },
    {
        id: "material_quality",
        align: "left",
        disablePadding: false,
        label: "Material Quality",
        sort: false,
        showInFilter: true,
    },
    {
        id: "product_quality",
        align: "left",
        disablePadding: false,
        label: "Product Quality",
        sort: false,
        showInFilter: true,
    },
    {
        id: "size",
        align: "left",
        disablePadding: false,
        label: "Size",
        sort: false,
        showInFilter: true,
    },
    {
        id: "price",
        align: "left",
        disablePadding: false,
        label: "Price",
        sort: false,
        showInFilter: true,
    },
    {
        id: "status",
        align: "left",
        disablePadding: false,
        label: "Status",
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
]

function PrintingRequestList() {
    const navigate = useNavigate();
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    function pageEditProps(rowData) {
        navigate(`/apps/manage-printing/requests/form/${rowData?.id}`);
    }

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    function handleChat(rowData) {
        const adminId = localStorage.getItem(AppConfig.localUserIdkey)
        const activeRoomData = {
            id: rowData?.user?.id,
            name: rowData?.user?.name,
            profile: rowData?.user?.profile_src || "",
            session: {
                id: rowData?.session_id,
                users: [
                    rowData?.user?.id,
                    adminId
                ],
                item_id: rowData?.id
            }
        }
        localStorage.setItem("activeContactData", JSON.stringify(activeRoomData))
        navigate('/apps/chat/' + rowData?.session_id)
    }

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
                <CommonListHeader title={"Printing Requests"} navigateBack={() => { navigate(-1) }} />
            }
            content={
                <ListTable
                    propsFilter={true}
                    cols={cols}
                    isCheckbox={false}
                    isCategories={true}
                    onGetTableData={onGetTableData}
                    resource={"printing-request"}
                    isPringingRequest
                    editRoleAction={
                        hasActionPermission("admin_printing_request_update", allPermissions) ? (
                            <Button
                                size="small"
                                color="secondary"
                                variant="contained"
                                onGetProps={pageEditProps}
                            >
                                Edit
                            </Button>
                        ) : ""
                    }
                    isChat={
                        hasActionPermission("admin_printing_request_update", allPermissions) ? (
                            <IconButton IconButton className="mx-4">
                                <SmsOutlinedIcon
                                    onGetProps={handleChat}
                                />
                            </IconButton>
                        ) : ""
                    }
                />
            }
        />
    )
}

export default PrintingRequestList