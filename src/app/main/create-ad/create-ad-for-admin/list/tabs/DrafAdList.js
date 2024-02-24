import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { showMessage } from "app/store/fuse/messageSlice";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import apiService from "src/app/services/apiService/apiService";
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

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    function pageEditProps(rowData) {
        navigate("/apps/create-ad-for-admin/form/" + rowData?.uuid);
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
        setColumns(["campaign_name", "ads_create_for", "images.image_src", "remaining_budget", "postpaid_budget", "postpaid_remaining_budget", "ad_type"])
    }, []);

    return (
        <React.Fragment>
            <ListTable
                propsFilter={true}
                cols={cols}
                isCheckbox={false}
                onGetTableData={onGetTableData}
                resource={"advertisement?status=Draft&created_for=admin"}
                isRefresh={refreshTable}
                resetRefresh={setRefreshTable}
                editRoleAction={
                    hasActionPermission("admin_advertisement_update", allPermissions) ? (
                        <Button
                            size="small"
                            className="primary-color"
                            variant="contained"
                            onGetProps={pageEditProps}
                        >
                            Edit
                        </Button>
                    ) : ''
                }
                deleteTableRowDataAction={
                    hasActionPermission("admin_advertisement_delete", allPermissions) ? (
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
                    hasActionPermission("admin_advertisement_update", allPermissions) ? (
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