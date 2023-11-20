import FusePageCarded from "@fuse/core/FusePageCarded"
import { Create } from "@mui/icons-material"
import { Button } from "@mui/material"
import ListTable from "app/shared-components/table/ListTable"
import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"

const cols = [
    {
        id: "id",
        align: "left",
        disablePadding: false,
        label: "Feature Id",
        sort: false,
        showInFilter: true,
    },
    {
        id: "features",
        align: "left",
        disablePadding: false,
        label: "Title",
        sort: false,
        showInFilter: true,
    },
    {
        id: "image_src",
        align: "left",
        disablePadding: false,
        label: "Image",
        sort: false,
        isImageSrc: true,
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

function PrintingFeatureList() {
    const navigate = useNavigate();
    const { category_id } = useParams()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);

    function pageEditProps(rowData) {
        navigate(`/apps/manage-printing/${category_id}/feature/form/${rowData?.id}`);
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
                <CommonListHeader
                    title={"Printing Features"}
                    redirectUrl={`/apps/manage-printing/category/list`}
                    action={`/apps/manage-printing/${category_id}/feature/form`}
                    visibleButton={true}
                />
            }
            content={
                <ListTable
                    propsFilter={true}
                    cols={cols}
                    onGetTableData={onGetTableData}
                    resource={"printing-features?id=" + category_id}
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
            }
        />
    )
}

export default PrintingFeatureList