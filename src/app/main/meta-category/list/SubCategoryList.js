import FuseLoading from "@fuse/core/FuseLoading"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { Create } from "@mui/icons-material"
import ListTable from "app/shared-components/table/ListTable"
import { useState } from "react"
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
]

function SubCategoryList() {
    const navigate = useNavigate()
    const { type, id } = useParams()
    const [loading, setLoading] = useState(false)
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);

    function pageEditProps(rowData) {
        navigate("/apps/update-meta-category/" + rowData?.id);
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
                    navigateBack={() => navigate(-1)}
                />
            }
            content={
                loading ? (
                    <FuseLoading />
                ) : (
                    <ListTable
                        propsFilter={true}
                        cols={cols}
                        isCategories={true}
                        onGetTableData={onGetTableData}
                        resource={`all-meta-category?id=${id}`}
                        subMetaCategory
                        actionLength={2}
                    />
                )
            }
        />
    )
}

export default SubCategoryList