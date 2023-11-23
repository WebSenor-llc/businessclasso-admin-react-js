import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button, TextField } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import hasActionPermission from "src/utils/hasActionPermission";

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
        id: "type",
        align: "left",
        disablePadding: false,
        label: "Type",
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

function GrandChildList() {
    const navigate = useNavigate()
    const { parent_id, type, child_name, child_id } = useParams()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const [searchedValue, setSearchedValue] = useState('')
    const [refreshTable, setRefreshTable] = useState(false)
    const [debounceTimeout, setDebounceTimeout] = useState(null);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    function pageEditProps(rowData) {
        navigate(`/apps/meta-category/${type}/${parent_id}/${child_name}/${child_id}/form/${rowData?.id}`);
    }

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    const handleSearchMetacategory = (e) => {
        if (debounceTimeout) {
            clearTimeout(debounceTimeout)
        }
        setDebounceTimeout(
            setTimeout(() => {
                setSearchedValue(e.target.value)
                setRefreshTable(true)
            }, 1000)
        )
    }

    return (
        <FusePageCarded
            classes={{
                content: "flex",
                contentCard: "overflow-hidden",
                header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
            }}
            header={
                <CommonListHeader
                    title={child_name}
                    action={`/apps/meta-category/${type}/${parent_id}/${child_name}/${child_id}/form`}
                    redirectUrl={`/apps/meta-category/${type}/${parent_id}/list`}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={"admin_meta_category_create"}
                />
            }
            content={
                <div className="px-6">
                    <div className="flex items-center gap-10 p-10 justify-center">
                        <TextField
                            label="Search here"
                            type="text"
                            variant="outlined"
                            className="w-full"
                            onChange={handleSearchMetacategory}
                        />
                    </div>

                    <ListTable
                        propsFilter={true}
                        cols={cols}
                        isCategories={true}
                        onGetTableData={onGetTableData}
                        resource={`meta-category?metatype=${type}&parent_id=${child_id}`}
                        advanceSearch={searchedValue}
                        isRefresh={refreshTable}
                        resetRefresh={setRefreshTable}
                        deleteMethod="DELETE"
                        isDeletable={hasActionPermission("admin_meta_category_delete", allPermissions) ? true : false}
                        isMetaCategory={true}
                        editRoleAction={
                            hasActionPermission("admin_meta_category_update", allPermissions) ? (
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
                    />
                </div>
            }
        />
    )
}

export default GrandChildList
