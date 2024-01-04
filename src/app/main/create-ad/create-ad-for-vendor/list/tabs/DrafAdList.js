import React, { useEffect, useState } from "react";
import ListTable from "app/shared-components/table/ListTable";
import { useNavigate } from "react-router-dom";
import { Create } from "@mui/icons-material";
import FileCopyOutlinedIcon from '@mui/icons-material/FileCopyOutlined';
import { Button, Tooltip } from "@mui/material";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";
import { useDispatch } from "react-redux";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import apiService from "src/app/services/apiService/apiService";
import { showMessage } from "app/store/fuse/messageSlice";

const cols = [
    {
        id: "campaign_name",
        align: "left",
        disablePadding: false,
        label: "Campaign Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "advertisement_type",
        align: "left",
        disablePadding: false,
        label: "Advertisement Type",
        sort: false,
        showInFilter: true,
    },
    {
        id: "ads_create_for",
        align: "left",
        disablePadding: false,
        label: "Ad Create For",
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
        showInFilter: true,
        isImageSrc: true,
    },
    {
        id: "campaign_description",
        align: "left",
        disablePadding: false,
        label: "Campaign Description",
        sort: false,
        showInFilter: true,
    },
    {
        id: "start_date",
        align: "left",
        disablePadding: false,
        label: "Start Date",
        sort: false,
        showInFilter: true,
    },
    {
        id: "end_date",
        align: "left",
        disablePadding: false,
        label: "End Date",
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

function DraftAdList({ handleDuplicateAd, setDownloadData, setColumns }) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [tableData, setTableData] = useState(null);
    const [tabValue, setTabValue] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [isAdDeleting, setIsAdDeleting] = useState(false);
    const [refreshTable, setRefreshTable] = useState(false);
    const [rowId, setRowID] = useState(null);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    function handleChangeTab(event, value) {
        setTabValue(value);
    }

    function pageEditProps(rowData) {
        navigate("/apps/create-ad-for-partner/form/" + rowData?.uuid);
    }

    const onGetTableData = (childData) => {
        setTableData(childData);
        setDownloadData(childData);
    };

    const handleDeleteAd = (rowData) => {
        setShowModal(true);
        setRowID(rowData?.id);
    }

    const handleConfirmDeleteAd = () => {
        setIsAdDeleting(true);
        apiService.deleteAdvertisement(rowId)
            .then((response) => {
                if (response?.code) {
                    setShowModal(false);
                    setRefreshTable(true);
                    dispatch(showMessage({ message: response?.message, variant: 'success' }));
                }
            })
            .catch((error) => {
                dispatch(showMessage({ message: 'Something went wrong.', variant: 'error' }));
            })
            .finally(() => {
                setIsAdDeleting(false);
            })
    }

    useEffect(() => {
        setColumns(["campaign_name", "advertisement_type", "ads_create_for", "images.image_src", "remaining_budget", "postpaid_budget", "postpaid_remaining_budget", "ad_type"])
    }, []);

    return (
        <React.Fragment>
            <ListTable
                propsFilter={true}
                cols={cols}
                isCheckbox={false}
                onGetTableData={onGetTableData}
                resource={"advertisement?status=Draft&created_for=vendor"}
                isRefresh={refreshTable}
                resetRefresh={setRefreshTable}
                editRoleAction={
                    hasActionPermission("partner_advertisement_update", allPermissions) ? (
                        <Button
                            size="small"
                            className="primary-color"
                            variant="contained"
                            onGetProps={pageEditProps}
                        >
                            Edit
                        </Button>
                    ) : ""
                }
                deleteTableRowDataAction={
                    hasActionPermission("partner_advertisement_delete", allPermissions) ? (
                        <Button
                            variant="contained"
                            color="error"
                            size="small"
                            onGetProps={handleDeleteAd}
                        >
                            Delete
                        </Button>
                    ) : ""
                }
                viewRowData={
                    hasActionPermission("partner_advertisement_update", allPermissions) ? (
                        <React.Fragment>
                            <Button
                                size="small"
                                className="primary-color"
                                variant="contained"
                                onGetProps={handleDuplicateAd}
                            >
                                Repeat Ad
                            </Button>
                        </React.Fragment>
                    ) : ""
                }
                actionLength={2}
            />
            {showModal && (
                <CommonActionModal
                    open={showModal}
                    handleClose={() => setShowModal(false)}
                    title="Delete Comfirmation"
                    content={"Are you sure you want to delete this advertisement?"}
                    actions={
                        <React.Fragment>
                            <Button
                                variant="contained"
                                size="small"
                                disabled={Boolean(isAdDeleting)}
                                onClick={() => setShowModal(false)}
                            >
                                No
                            </Button>
                            <Button
                                variant="contained"
                                size="small"
                                disabled={Boolean(isAdDeleting)}
                                onClick={handleConfirmDeleteAd}
                            >
                                Yes
                            </Button>
                        </React.Fragment>
                    }
                />
            )}
        </React.Fragment>
    )
}

export default DraftAdList