import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
    {
        id: "title",
        align: "left",
        disablePadding: false,
        label: "Title",
        sort: false,
        showInFilter: true,
    },
    {
        id: "slab",
        align: "left",
        disablePadding: false,
        label: "Slab",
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

function TaxList() {
    const navigate = useNavigate();
    const { user } = store.getState()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    function pageEditProps(rowData) {
        navigate("/apps/tax/form/" + rowData?.id);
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
                    title={"Tax"}
                    action={"/apps/tax/form"}
                    navigateBack={() => navigate(-1)}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'accounting_tax_create'}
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
                        resource={"tax?store_id=" + user?.data?.selected_store?.id}
                        editRoleAction={
                            hasActionPermission("accounting_tax_update", allPermissions) ? (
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

export default TaxList