import ListTable from "app/shared-components/table/ListTable"
import { useEffect, useState } from "react";
import { Button, Typography } from "@mui/material"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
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
        id: "pause_date",
        align: "left",
        disablePadding: false,
        label: "Resume Date",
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

function PausedAdList({ setTabValue, setDownloadData, setColumns }) {
    const [tableData, setTableData] = useState(null);
    const [modalData, setModalData] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [loading, setLoading] = useState(false)
    const [refreshTable, setRefreshTable] = useState(false)
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    const onGetTableData = (childData) => {
        setTableData(childData);
        setDownloadData(childData);
    };

    function pageEditProps(rowData) {
        setModalData(rowData)
        setShowModal(true)
    }

    function handleResumeAd() {
        setLoading(true)
        const _payload = new FormData()
        _payload.append('status', "Publish")
        _payload.append('id', modalData?.id)
        apiService.updateAdStatus(_payload).then(res => {
            if (res?.code == 200) {
                setRefreshTable(true)
                setShowModal(false)
                setModalData(null)
                setTabValue(0)
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(()=>{
        setColumns(["campaign_name", "images.image_src", "remaining_budget", "postpaid_budget", "postpaid_remaining_budget", "ad_type"])
    }, []);

    return (
        <>
            <ListTable
                propsFilter={true}
                isCheckbox={false}
                cols={cols}
                onGetTableData={onGetTableData}
                resource={"advertisement?status=Pause&created_for=vendor"}
                actionLength={2}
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
                            Resume Ad
                        </Button>
                    ) : ""
                }
            />

            {showModal && (
                <CommonActionModal
                    open={showModal}
                    handleClose={() => setShowModal(false)}
                    title={"Resume Advertisement"}
                    content={
                        <div>
                            <Typography>Are you sure you want to resume this advertisement?</Typography>
                        </div>
                    }
                    actions={
                        <>
                            <Button
                                size="small"
                                variant="contained"
                                onClick={() => setShowModal(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                size="small"
                                variant="contained"
                                className="primary-color"
                                onClick={handleResumeAd}
                                disabled={Boolean(loading)}
                            >
                                Yes
                            </Button>
                        </>
                    }
                />
            )}
        </>
    )
}

export default PausedAdList