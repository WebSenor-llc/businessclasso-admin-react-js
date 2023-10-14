import FusePageCarded from "@fuse/core/FusePageCarded";
import { Create } from "@mui/icons-material";
import { Button, TextField } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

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

function OccupationChildList() {
    const navigate = useNavigate()
    const { id, type, occ_id, subchild } = useParams()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const [searchedValue, setSearchedValue] = useState('')
    const [debounceTimeout, setDebounceTimeout] = useState(null);
    const [refreshTable, setRefreshTable] = useState(false)

    function pageEditProps(rowData) {
        navigate(`/apps/meta-category/${type}/${subchild}/${id}/${occ_id}/${rowData?.id}/form`);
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
                    title={subchild}
                    action={`/apps/meta-category/${type}/${subchild}/${id}/${occ_id}/form`}
                    redirectUrl={`/apps/meta-category/${type}/${id}/list`}
                />
            }
            content={
                <div>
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
                        resource={`meta-category?parent_id=${occ_id}`}
                        isSubCategoryList={true}
                        advanceSearch={searchedValue}
                        isRefresh={refreshTable}
                        resetRefresh={setRefreshTable}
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
                    />
                </div>
            }
        />
    )
}

export default OccupationChildList
