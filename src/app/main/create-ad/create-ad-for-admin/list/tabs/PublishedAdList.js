import { Button, IconButton, MenuItem, Popover, Tooltip } from "@mui/material"
import ListTable from "app/shared-components/table/ListTable"
import React, { useEffect, useState } from "react";
import FileCopyOutlinedIcon from '@mui/icons-material/FileCopyOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import DialogForm from "./dialog-content/DialogForm";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
    {
        id: "campaign_name",
        align: "left",
        disablePadding: false,
        label: "Capaign Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "images[0]image_src",
        align: "lef",
        disablePadding: false,
        label: "Banner",
        vendorStore: true,
        sort: false,
        showInFilter: false,
        isImageSrc: true,
    },
    {
        id: "user.name",
        align: "lef",
        disablePadding: false,
        label: "Created By",
        sort: false,
        showInFilter: true,
    },
    {
        id: "total_budget",
        align: "left",
        disablePadding: false,
        label: "Prepaid Budget",
        sort: false,
        showInFilter: true,
    },
    {
        id: "remaining_budget",
        align: "left",
        disablePadding: false,
        label: "Prepaid Remaining Budget",
        sort: false,
        showInFilter: true,
    },
    {
        id: "postpaid_budget",
        align: "left",
        disablePadding: false,
        label: "Postpaid Budget",
        sort: false,
        showInFilter: true,
    },
    {
        id: "postpaid_remaining_budget",
        align: "left",
        disablePadding: false,
        label: "Postpaid Remaining Budget",
        sort: false,
        showInFilter: true,
    },
    {
        id: "total_viewers",
        align: "left",
        disablePadding: false,
        label: "Number Of Views",
        sort: false,
        showInFilter: true,
    },
    {
        id: "ads_total_view",
        align: "left",
        disablePadding: false,
        label: "Total Visitors",
        sort: false,
        showInFilter: true,
    },
    {
        id: "ad_type",
        align: "left",
        disablePadding: false,
        label: "Ad Type",
        sort: false,
        showInFilter: true,
        ad_type: true
    },
    {
        id: "created_at",
        align: "left",
        disablePadding: false,
        label: "Date",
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
];

function PublishedAdList({ t, handleDuplicateAd, setTabValue, setDownloadData, setColumns }) {
    const navigate = useNavigate()
    const [anchorEl, setAnchorEl] = useState(null);
    const [tableData, setTableData] = useState(null);
    const [showModal, setShowModal] = useState(false)
    const [modalData, setModalData] = useState(false)
    const [actionType, setActionType] = useState(null)
    const [refreshTable, setRefreshTable] = useState(false)
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    const openMenu = Boolean(anchorEl);
    const popoverId = openMenu ? 'simple-popover' : undefined;

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
        setDownloadData(childData);
    }

    const handleOpenMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleCloseMenu = () => {
        setAnchorEl(null);
    };

    function pageEditProps(rowData) {
        setModalData(rowData)
    }

    function handleShowModal(type) {
        setActionType(type)
        setShowModal(true)
        handleCloseMenu()
    }

    function handleViewAnalytics(rowData) {
        navigate(`/apps/advertisement/analytics/${rowData?.campaign_name}/${rowData?.id}`)
    }

    useEffect(() => {
        setColumns(["campaign_name", "remaining_budget", "postpaid_budget", "postpaid_remaining_budget", "ad_type"])
    }, []);

    return (
        <>
            <ListTable
                propsFilter={true}
                isCheckbox={false}
                cols={cols}
                onGetTableData={onGetTableData}
                resource={"advertisement?status=Publish&created_for=admin"}
                actionLength={2}
                viewRowData={
                    hasActionPermission("admin_advertisement_update", allPermissions) ? (
                        <React.Fragment>
                            <Button
                                size="small"
                                color="secondary"
                                variant="contained"
                                onGetProps={handleDuplicateAd}
                            >
                                {t("REPEATAD")}
                            </Button>
                        </React.Fragment>
                    ) : ""
                }
                editRoleAction={
                    hasActionPermission("admin_advertisement_update", allPermissions) ? (
                        <IconButton aria-describedby={popoverId} onGetProps={pageEditProps} onClick={handleOpenMenu}>
                            <MoreHorizIcon />
                        </IconButton>
                    ) : ""
                }
                viewAdAnalytics={
                    <Button
                        variant="contained"
                        color="secondary"
                        size="small"
                        onGetProps={handleViewAnalytics}
                    >
                        {t("VIEWDETAILS")}
                    </Button>
                }
            />
            <Popover
                id={popoverId}
                open={openMenu}
                anchorEl={anchorEl}
                onClose={handleCloseMenu}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                }}
            >
                <div className="p-5">
                    <MenuItem onClick={() => handleShowModal('Pause')}> {t("PAUSE")} </MenuItem>
                    <MenuItem onClick={() => handleShowModal('Backout')}> {t("STOP")} </MenuItem>
                </div>
            </Popover>

            <CommonActionModal
                open={showModal}
                onClose={() => setShowModal(false)}
                title={actionType == 'Pause' ? t("PAUSEADSCOMPAING") : t("STOPADSCAMPAIGN")}
                content={
                    <DialogForm
                        t={t}
                        setTabValue={setTabValue}
                        modalData={modalData}
                        setRefreshTable={setRefreshTable}
                        setShowModal={setShowModal}
                        actionType={actionType}
                    />
                }
            />
        </>
    )
}

export default PublishedAdList