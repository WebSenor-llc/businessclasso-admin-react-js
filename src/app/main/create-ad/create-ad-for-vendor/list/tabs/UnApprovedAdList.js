import ListTable from "app/shared-components/table/ListTable";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import React, { useEffect, useState } from "react";
import apiService from "src/app/services/apiService/apiService";
import { Button, TextField, Typography } from "@mui/material"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import ViewUnApprovedAd from "./ViewUnApprovedAd";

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

function UnApprovedAdList({ t, setColumns }) {
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const [showModal, setShowModal] = useState(false)
    const [modalData, setModalData] = useState(null)
    const [reason, setReason] = useState('')
    const [loading, setLoading] = useState(false)
    const [adStatus, setAdStatus] = useState(null)
    const [refreshTable, setRefreshTable] = useState(false)
    const [viewAdData, setViewAdData] = useState(null)
    const [showViewAdModal, setShowViewAdModal] = useState(false)

    useEffect(() => {
        setColumns(["campaign_name", "store.business_name", "remaining_budget", "postpaid_budget", "postpaid_remaining_budget", "ad_type"])
    }, []);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    function handleViewAd(rowData) {
        setViewAdData(rowData)
        setShowViewAdModal(true)
    }

    function handleApprovAd(rowData) {
        setModalData(rowData)
        setAdStatus("Approved")
        setShowModal(true)
    }

    function handleRejectAd(rowData) {
        setModalData(rowData)
        setAdStatus("Rejected")
        setShowModal(true)
    }

    function handleSubmit() {
        setLoading(true)
        const _payload = new FormData()
        _payload.append('status', adStatus)
        _payload.append('id', modalData?.id)
        if (adStatus == "Rejected") {
            _payload.append("backout_reason", reason)
        }
        apiService.updateAdStatus(_payload).then(res => {
            if (res?.code == 200) {
                setRefreshTable(true)
                setShowModal(false)
                setModalData(null)
                setAdStatus(null)
                setReason('')
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return (
        <div>
            <ListTable
                propsFilter={true}
                isCheckbox={false}
                cols={cols}
                onGetTableData={onGetTableData}
                resource={"advertisement?verification_status=Unapproved&created_for=vendor"}
                actionLength={2}
                isRefresh={refreshTable}
                resetRefresh={setRefreshTable}
                viewRowData={
                    <React.Fragment>
                        <Button
                            size="small"
                            color="secondary"
                            variant="contained"
                            onGetProps={handleViewAd}
                        >
                            {t("VIEWDETAILS")}
                        </Button>
                    </React.Fragment>
                }
                editRoleAction={
                    <Button
                        size="small"
                        className="primary-color"
                        variant="contained"
                        onGetProps={handleApprovAd}
                    >
                        {t("APPROVE")}
                    </Button>
                }
                rejectAdv={
                    <Button
                        size="small"
                        className="primary-color"
                        variant="contained"
                        onGetProps={handleRejectAd}
                    >
                        {t("REJECT")}
                    </Button>
                }
            />

            <ViewUnApprovedAd
                t={t}
                adData={viewAdData}
                show={showViewAdModal}
                setShow={setShowViewAdModal}
            />

            {showModal && (
                <CommonActionModal
                    open={showModal}
                    handleClose={() => setShowModal(false)}
                    title={"Approve Advertisement"}
                    content={
                        <div>
                            <Typography>Are you sure you want to {adStatus == "Approved" ? "approve" : "reject"} this advertisement?</Typography>
                            {adStatus == "Rejected" && (
                                <TextField
                                    className="mx-4 mt-10 mb-16 w-full"
                                    label={t("ENTERREASON")}
                                    type="text"
                                    variant="outlined"
                                    multiline
                                    minRows={4}
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                />
                            )}
                        </div>
                    }
                    actions={
                        <>
                            <Button
                                size="small"
                                variant="contained"
                                disabled={Boolean(loading)}
                                onClick={() => setShowModal(false)}
                            >
                                {t("CANCEL")}
                            </Button>
                            <Button
                                size="small"
                                variant="contained"
                                className="primary-color"
                                disabled={(Boolean(loading) || (adStatus == "Rejected" && !reason))}
                                onClick={handleSubmit}
                            >
                                {t("YES")}
                            </Button>
                        </>
                    }
                />
            )}
        </div>
    )
}

export default UnApprovedAdList