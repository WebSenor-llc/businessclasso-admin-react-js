import { Create } from "@mui/icons-material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import FileCopyOutlinedIcon from '@mui/icons-material/FileCopyOutlined';
import { Button, Tooltip } from "@mui/material";
import hasActionPermission from "src/utils/hasActionPermission";
import { useSelector } from "react-redux";
import store from "app/store/index";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";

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
        id: "remaining_budget",
        align: "left",
        disablePadding: false,
        label: "Prepaid Budget",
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

function UnpublishedAdList({ handleDuplicateAd, setDownloadData, setColumns }) {
    const navigate = useNavigate()
    const { user } = store.getState()
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const [showModal, setShowModal] = useState(false)
    const [modalData, setModalData] = useState(null)
    const [isAdDeleting, setIsAdDeleting] = useState(false)
    const [refreshTable, setRefreshTable] = useState(false)
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
        setDownloadData(childData);
    };

    function pageEditProps(rowData) {
        if (rowData?.vendor_id) {
            navigate("/apps/create-ad-for-partner/form/" + rowData?.uuid);
        } else if (rowData?.advertisement_type == 'Flash') {
            navigate("/apps/create-flash-ad/form/" + rowData?.id);
        } else {
            navigate("/apps/create-ad-for-admin/form/" + rowData?.uuid);
        }
    }

    function clickedOnAd(rowData) {
        setModalData(rowData)
        setShowModal(true)
    }

    function handleDeleteAd() {
        setIsAdDeleting(true)
        apiService.deleteAdvertisement(modalData?.id).then(res => {
            if (res?.code == 200) {
                setRefreshTable(true)
                setShowModal(false)
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setIsAdDeleting(false))
    }

    useEffect(() => {
        setColumns(["campaign_name", "images.image_src", "remaining_budget", "postpaid_budget", "postpaid_remaining_budget", "ad_type"])
    }, []);

    return (
        <React.Fragment>
            <ListTable
                propsFilter={true}
                isCheckbox={false}
                cols={cols}
                onGetTableData={onGetTableData}
                resource={"vendor/advertisement?status=Unpublish&store_id=" + user?.data?.selected_store?.id}
                isRefresh={refreshTable}
                resetRefresh={setRefreshTable}
                editRoleAction={
                    <Button
                        size="small"
                        className="primary-color"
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
                            className="primary-color"
                            variant="contained"
                            onGetProps={handleDuplicateAd}
                        >
                            Repeat Ad
                        </Button>
                    </React.Fragment>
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

export default UnpublishedAdList