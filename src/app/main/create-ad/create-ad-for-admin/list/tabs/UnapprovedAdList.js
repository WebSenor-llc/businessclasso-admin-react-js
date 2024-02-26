import ListTable from "app/shared-components/table/ListTable";
import React, { useEffect, useState } from "react";
import { Button, Typography } from "@mui/material"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import store from "app/store/index";
import apiService from "src/app/services/apiService/apiService";
import { showMessage } from "app/store/fuse/messageSlice";
import ViewUnApprovedAd from "../../../create-ad-for-vendor/list/tabs/ViewUnApprovedAd";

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

function UnapprovedAdList({ t, setColumns }) {
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const [showModal, setShowModal] = useState(false)
    const [modalData, setModalData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [refreshTable, setRefreshTable] = useState(false)
    const [viewAdData, setViewAdData] = useState(null)
    const [showViewAdModal, setShowViewAdModal] = useState(false)

    useEffect(() => {
        setColumns(["campaign_name", "user.name", "remaining_budget", "postpaid_budget", "postpaid_remaining_budget", "ad_type"])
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

    function handleEditAd(rowData) {
        setModalData(rowData)
        setShowModal(true)
    }

    function handlSubmit(status) {
        setLoading(true)
        const _payload = new FormData()
        _payload.append('status', status)
        _payload.append('id', modalData?.id)
        apiService.updateAdStatus(_payload).then(res => {
            if (res?.code == 200) {
                setRefreshTable(true)
                setShowModal(false)
                setModalData(null)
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
                resource={"advertisement?verification_status=Unapproved&created_for=admin"}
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
                        onGetProps={handleEditAd}
                    >
                        {t("EDIT")}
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
                    title={t("APPROVEADVERTISEMENT")}
                    content={
                        <div>
                            <Typography>{t("APPROVEADVERTISEMENTMESSAGE")}</Typography>
                        </div>
                    }
                    actions={
                        <>
                            <Button
                                size="small"
                                variant="contained"
                                disabled={Boolean(loading)}
                                onClick={() => handlSubmit("Unapproved")}
                            >
                                {t("REJECT")}
                            </Button>
                            <Button
                                size="small"
                                variant="contained"
                                className="primary-color"
                                disabled={Boolean(loading)}
                                onClick={() => handlSubmit("Approved")}
                            >
                                {t("APPROVE")}
                            </Button>
                        </>
                    }
                />
            )}
        </div>
    )
}

export default UnapprovedAdList