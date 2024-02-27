import FusePageCarded from "@fuse/core/FusePageCarded";
import { Create } from "@mui/icons-material";
import { Button, IconButton, MenuItem, Popover } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";
import { useTranslation } from "react-i18next";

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
        showInFilter: false,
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

function PrintingCategoryList() {
    const { t } = useTranslation("manage-printing")
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState(null);
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const [singleRowData, setSingleRowData] = useState(null)
    const [isCreatingPrice, setIsCreatingPrice] = useState(false)
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    const openMenu = Boolean(anchorEl);
    const popoverId = openMenu ? 'simple-popover' : undefined;

    function pageEditProps(rowData) {
        navigate("/apps/manage-printing/category/form/" + rowData?.id);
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

    const handleNavigate = (type) => {
        if (type == 'size') {
            navigate(`/apps/manage-printing/${singleRowData?.id}/size/list`)
        } else if (type == 'feature') {
            navigate(`/apps/manage-printing/${singleRowData?.id}/feature/list`)
        } else if (type == 'product') {
            navigate(`/apps/manage-printing/${singleRowData?.id}/product-quality/list`)
        } else if (type == 'view-price') {
            navigate(`/apps/manage-printing/${singleRowData?.id}/price/list`)
        }
    }

    const createPrice = () => {
        setIsCreatingPrice(true)
        const payload = new FormData()
        payload.append("id", singleRowData?.id)
        apiService.createPrintingPrice(payload).then(res => {
            if (res?.code == 200) {
                navigate(`/apps/manage-printing/${singleRowData?.id}/price/list`)
                store.dispatch(
                    showMessage({ message: res?.message, variant: 'success' })
                )
            }
        }).catch(error => console.log(error)).finally(() => setIsCreatingPrice(false))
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
                    title={t("PRINTINGCATEGORY")}
                    action={"/apps/manage-printing/category/form"}
                    navigateBack={() => { navigate(-1) }}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'admin_master_printing_create'}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["title", "status", "created_at"]}
                    downloadPdf={true}
                />
            }
            content={
                <>
                    <ListTable
                        propsFilter={true}
                        isCheckbox={false}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"master-printing"}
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
                            <MenuItem onClick={() => handleNavigate('size')}> {t("VIEWSIZES")} </MenuItem>
                            <MenuItem onClick={() => handleNavigate('feature')}> {t("VIEWFEATURES")} </MenuItem>
                            <MenuItem onClick={() => handleNavigate('product')}> {t("VIEWPRODUCTQUALITIES")} </MenuItem>
                            <MenuItem disabled={isCreatingPrice ? true : false} onClick={() => createPrice()}> {t("CREATEPRICES")} </MenuItem>
                            <MenuItem onClick={() => handleNavigate('view-price')}> {t("VIEWPRICES")} </MenuItem>
                        </div>
                    </Popover>
                </>
            }
        />
    )
}

export default PrintingCategoryList