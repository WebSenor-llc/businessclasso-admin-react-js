import FusePageCarded from "@fuse/core/FusePageCarded";
import { Create } from "@mui/icons-material";
import { Button, IconButton, MenuItem, Popover } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";
import { useTranslation } from "react-i18next";

const cols = [
    {
        id: "material",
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
        showInFilter: false,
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

function ProductQualityList() {
    const { t } = useTranslation("manage-printing")
    const navigate = useNavigate();
    const { category_id } = useParams()
    const [anchorEl, setAnchorEl] = useState(null);
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const [singleRowData, setSingleRowData] = useState(null)
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    const openMenu = Boolean(anchorEl);
    const popoverId = openMenu ? 'simple-popover' : undefined;

    function pageEditProps(rowData) {
        navigate(`/apps/manage-printing/${category_id}/product-quality/form/${rowData?.id}`);
    }

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    const handleOpenMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMoreOptions = (rowData) => {
        setSingleRowData(rowData)
    }

    const handleNavigate = () => {
        navigate(`/apps/manage-printing/${category_id}/${singleRowData?.id}/material-quality/list`)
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
                    title={t("PRODUCTQUALITIES")}
                    redirectUrl={`/apps/manage-printing/category/list`}
                    action={`/apps/manage-printing/${category_id}/product-quality/form`}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'admin_master_printing_create'}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["material", "image_src", "created_at"]}
                    downloadPdf={true}
                />
            }
            content={
                <>
                    <ListTable
                        propsFilter={true}
                        cols={cols}
                        isCheckbox={false}
                        isDeletable={false}
                        onGetTableData={onGetTableData}
                        resource={"printing-material?id=" + category_id}
                        editRoleAction={
                            hasActionPermission("admin_master_printing_update", allPermissions) ? (
                                <Button
                                    size="small"
                                    color="secondary"
                                    variant="contained"
                                    onGetProps={pageEditProps}
                                >
                                    {t("EDIT")}
                                </Button>
                            ) : ""
                        }
                        moreOptions={
                            <IconButton aria-describedby={popoverId} onGetProps={handleMoreOptions} onClick={handleOpenMenu}>
                                <MoreHorizIcon />
                            </IconButton>
                        }
                    />
                    <Popover
                        id={popoverId}
                        open={openMenu}
                        anchorEl={anchorEl}
                        onClose={() => setAnchorEl(null)}
                        anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'left',
                        }}
                    >
                        <div className="p-5">
                            <MenuItem onClick={handleNavigate}> {t("VIEWMATERIALQUALITY")} </MenuItem>
                        </div>
                    </Popover>
                </>
            }
        />
    )
}

export default ProductQualityList