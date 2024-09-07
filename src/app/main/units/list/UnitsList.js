import FusePageCarded from "@fuse/core/FusePageCarded"
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable"
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import hasActionPermission from "src/utils/hasActionPermission";
import store from "app/store/index";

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
        id: "short_name",
        align: "left",
        disablePadding: false,
        label: "Short Name",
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
        id: "created_at",
        align: "left",
        disablePadding: false,
        label: "Created At",
        sort: false,
        showInFilter: true,
    },
    // {
    //     id: "action",
    //     align: "left",
    //     disablePadding: false,
    //     label: "Action",
    //     sort: false,
    //     isAction: true,
    //     showInFilter: false,
    // },
]

function UnitsList() {
    const navigate = useNavigate();
    const { user } = store.getState()
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    function pageEditProps(rowData) {
        navigate("/apps/units/form/" + rowData?.id);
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
                <CommonListHeader
                    title={"Units"}
                    action={"/apps/units/form"}
                    navigateBack={() => navigate(-1)}
                    checkPermission={checkPermission}
                    // visibleButton={permission}
                    permission={'accounting_units_create'}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["name", "short_name", "status", "created_at"]}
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
                        resource={"unit?store_id=" + user?.data?.selected_store?.id}
                        editRoleAction={
                            hasActionPermission("accounting_units_update", allPermissions) ? (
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
                        actionLength={2}
                    />
                </div>
            }
        />
    )
}

export default UnitsList