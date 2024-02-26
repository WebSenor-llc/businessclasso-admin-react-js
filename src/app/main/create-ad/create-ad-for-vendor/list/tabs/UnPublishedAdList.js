import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import React, { useEffect, useState } from "react";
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
        id: "store.business_name",
        align: "lef",
        disablePadding: false,
        label: "Business Name",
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

function UnpublishedAdList({ t, handleDuplicateAd, setColumns }) {
    const navigate = useNavigate()
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [isAdDeleting, setIsAdDeleting] = useState(false);
    const [refreshTable, setRefreshTable] = useState(false);
    const [sendingPayRequest, setSendingPayRequest] = useState(false)
    const [rowId, setRowID] = useState(null);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    useEffect(() => {
        setColumns(["campaign_name", "store.business_name", "remaining_budget", "postpaid_budget", "postpaid_remaining_budget", "ad_type"])
    }, []);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    function pageEditProps(rowData) {
        navigate("/apps/create-ad-for-partner/form/" + rowData?.id);
    }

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
                    store.dispatch(showMessage({ message: response?.message, variant: 'success' }));
                }
            })
            .catch((error) => {
                store.dispatch(showMessage({ message: 'Something went wrong.', variant: 'error' }));
            })
            .finally(() => {
                setIsAdDeleting(false);
            })
    }

    function handleSendPayRequest(rowData) {
        setSendingPayRequest(true)
        apiService.sendAdvertisementRequest(rowData?.id).then(res => {
            if (res?.code == 200) {
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setSendingPayRequest(false))
    }

    return (
        <React.Fragment>
            <ListTable
                propsFilter={true}
                isCheckbox={false}
                cols={cols}
                onGetTableData={onGetTableData}
                resource={"advertisement?status=Unpublish&created_for=vendor"}
                isRefresh={refreshTable}
                resetRefresh={setRefreshTable}
                editRoleAction={
                    <Button
                        size="small"
                        className="primary-color"
                        variant="contained"
                        onGetProps={pageEditProps}
                    >
                        {t("EDIT")}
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
                            {t("REPEATAD")}
                        </Button>
                    </React.Fragment>
                }
                deleteTableRowDataAction={
                    hasActionPermission("partner_advertisement_delete", allPermissions) ? (
                        <Button
                            variant="contained"
                            color="error"
                            size="small"
                            onGetProps={handleDeleteAd}
                        >
                            {t("DELETE")}
                        </Button>
                    ) : ""
                }
                sendAdPaymetRequest={
                    <Button
                        variant="contained"
                        color="error"
                        size="small"
                        onGetProps={handleSendPayRequest}
                        disabled={Boolean(sendingPayRequest)}
                    >
                        {sendingPayRequest ? t("PLEASEWAIT") : t("SENDPAYREQUEST")}
                    </Button>
                }
            />

            {showModal && (
                <CommonActionModal
                    open={showModal}
                    handleClose={() => setShowModal(false)}
                    title={t("DELETECONFIRMATION")}
                    content={t("DELETEMESSAGE")}
                    actions={
                        <React.Fragment>
                            <Button
                                variant="contained"
                                size="small"
                                disabled={Boolean(isAdDeleting)}
                                onClick={() => setShowModal(false)}
                            >
                                {t("NO")}
                            </Button>
                            <Button
                                variant="contained"
                                size="small"
                                disabled={Boolean(isAdDeleting)}
                                onClick={handleConfirmDeleteAd}
                            >
                                {t("YES")}
                            </Button>
                        </React.Fragment>
                    }
                />
            )}
        </React.Fragment>
    )
}

export default UnpublishedAdList