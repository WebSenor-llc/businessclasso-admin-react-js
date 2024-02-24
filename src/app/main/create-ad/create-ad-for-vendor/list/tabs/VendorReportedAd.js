import ListTable from "app/shared-components/table/ListTable";
import { showMessage } from "app/store/fuse/messageSlice";
import { Button } from "@mui/material"
import store from "app/store/index";
import React, { useEffect, useState } from "react";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import apiService from "src/app/services/apiService/apiService";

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

function VendorReportedAd({ setColumns, setDownloadData, setTabValue }) {
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const [showModal, setShowModal] = useState(false)
    const [modalData, setModalData] = useState(null)
    const [loading, setloading] = useState(false)

    useEffect(() => {
        setColumns(["campaign_name", "images.image_src", "remaining_budget", "postpaid_budget", "postpaid_remaining_budget", "ad_type"])
    }, []);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
        setDownloadData(childData);
    };

    function handleResueAd(rowData) {
        setModalData(rowData)
        setShowModal(true)
    }

    function resumeAdSubmit() {
        setloading(true)
        const _form = new FormData()
        _form.append("id", modalData?.id)
        _form.append("status", "Publish")
        apiService.updateAdStatus(_form).then(res => {
            if (res?.code == 200) {
                store.dispatch(showMessage({ message: res?.message, variant: "success" }))
                setTabValue(0)
            }
        }).catch(error => console.log(error)).finally(() => setloading(false))
    }

    return (
        <React.Fragment>
            <ListTable
                propsFilter={true}
                isCheckbox={false}
                cols={cols}
                onGetTableData={onGetTableData}
                resource={"advertisement?status=Pause-Temporarily&created_for=vendor"}
                actionLength={2}
                editRoleAction={
                    <Button
                        variant="contained"
                        color="secondary"
                        size="small"
                        onGetProps={handleResueAd}
                    >
                        Resume Ad
                    </Button>
                }
            />

            <CommonActionModal
                open={showModal}
                handleClose={() => setShowModal(false)}
                title="Confirmation"
                content={"Are you sure you want to resume this advertisement?"}
                actions={
                    <React.Fragment>
                        <Button
                            variant="contained"
                            size="small"
                            onClick={() => setShowModal(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            color="secondary"
                            size="small"
                            onClick={resumeAdSubmit}
                            disabled={Boolean(loading)}
                        >
                            {loading ? "Please wait" : "Yes"}
                        </Button>
                    </React.Fragment>
                }
            />
        </React.Fragment>
    )
}

export default VendorReportedAd