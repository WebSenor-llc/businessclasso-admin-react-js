import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { Button, Typography } from "@mui/material"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import store from "app/store/index";
import apiService from "src/app/services/apiService/apiService";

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


function UnapprovedAdList() {
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const [showModal, setShowModal] = useState(false)
    const [modalData, setModalData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [refreshTable, setRefreshTable] = useState(false)

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    function handleEditAd(rowData) {
        setModalData(rowData)
        setShowModal(true)
    }

    function handlSubmit() {
        setLoading(true)
        const _payload = new FormData()
        _payload.append('status', "Approved")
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
                resource={"advertisement-list?verification_status=Unapproved"}
                actionLength={2}
                isRefresh={refreshTable}
                resetRefresh={setRefreshTable}
                editRoleAction={
                    <Button
                        size="small"
                        className="primary-color"
                        variant="contained"
                        onGetProps={handleEditAd}
                    >
                        Edit
                    </Button>
                }
            />

            {showModal && (
                <CommonActionModal
                    open={showModal}
                    handleClose={() => setShowModal(false)}
                    title={"Approve Advertisement"}
                    content={
                        <div>
                            <Typography>Are you sure you want to approve this advertisement?</Typography>
                        </div>
                    }
                    actions={
                        <>
                            <Button
                                size="small"
                                variant="contained"
                                onClick={() => setShowModal(false)}
                            >
                                Reject
                            </Button>
                            <Button
                                size="small"
                                variant="contained"
                                className="primary-color"
                                onClick={handlSubmit}
                                disabled={Boolean(loading)}
                            >
                                Approve
                            </Button>
                        </>
                    }
                />
            )}
        </div>
    )
}

export default UnapprovedAdList