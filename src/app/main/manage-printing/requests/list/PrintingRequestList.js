import { Button, IconButton } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SmsOutlinedIcon from '@mui/icons-material/SmsOutlined';
import { Create } from "@mui/icons-material";
import ListTable from "app/shared-components/table/ListTable";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import FusePageCarded from "@fuse/core/FusePageCarded";

const cols = [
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

    function pageEditProps(rowData) {
        navigate(`/apps/manage-printing/requests/form/${rowData?.id}`);
    }

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    function handleChat(rowData) {
        navigate('/apps/chat')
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
                <CommonListHeader title={"Printing Requests"} />
            }
            content={
                <ListTable
                    propsFilter={true}
                    cols={cols}
                    isCategories={true}
                    onGetTableData={onGetTableData}
                    resource={"printing-request"}
                    editRoleAction={
                        <Button
                            size="small"
                            color="secondary"
                            variant="contained"
                            onGetProps={pageEditProps}
                        >
                            Edit
                        </Button>
                    }
                    isChat={
                        <IconButton IconButton className="mx-4">
                            <SmsOutlinedIcon
                                onGetProps={handleChat}
                            />
                        </IconButton >
                    }
                    actionLength={2}
                />
            }
        />
    )
}

export default PrintingRequestList