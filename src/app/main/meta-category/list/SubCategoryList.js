import FusePageCarded from "@fuse/core/FusePageCarded"
import { Create } from "@mui/icons-material"
import { Button, Tooltip } from "@mui/material"
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import ListTable from "app/shared-components/table/ListTable"
import React, { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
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

function SubCategoryList() {
    const navigate = useNavigate()
    const { id, type } = useParams()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);

    function pageEditProps(rowData) {
        navigate(`/apps/meta-category/${type}/${id}/${rowData?.id}/form`);
    }

    function pageViewProps(rowData) {
        navigate(`/apps/meta-category/${type}/${rowData?.name}/${id}/${rowData?.id}/list`);
    }

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    const formattedHeading = () => {
        let label = type
        if (label?.includes("_")) {
            const replaced = label?.replaceAll("_", " ")
            const capitalized = replaced?.charAt(0)?.toUpperCase() + replaced?.slice(1)
            return label = capitalized
        } else {
            return label?.charAt(0)?.toLocaleUpperCase() + label?.slice(1)
        }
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
                    title={formattedHeading()}
                    action={`/apps/meta-category/${type}/${id}/form`}
                    redirectUrl={'/apps/meta-category/list'}
                />
            }
            content={
                <ListTable
                    propsFilter={true}
                    cols={cols}
                    isCategories={true}
                    onGetTableData={onGetTableData}
                    resource={`meta-category?metatype=${type}&parent_id=${id}`}
                    isSubCategoryList={true}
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
                    viewRowData={
                        <React.Fragment>
                            <Button
                                size="small"
                                color="secondary"
                                variant="contained"
                                onGetProps={pageViewProps}
                            >
                                View
                            </Button>
                        </React.Fragment>
                    }
                    actionLength={2}
                />
            }
        />
    )
}

export default SubCategoryList