import FusePageCarded from "@fuse/core/FusePageCarded"
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import hasActionPermission from "src/utils/hasActionPermission";
import React, { useState } from "react";
import UpdatePayoutRequest from "./UpdatePayoutRequest";

const cols = [
    {
        id: "user.name",
        align: "left",
        disablePadding: false,
        label: "User Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "user.wallet_balance",
        align: "left",
        disablePadding: false,
        label: "Wallet Balance",
        sort: false,
        showInFilter: true,
    },
    {
        id: "amount",
        align: "left",
        disablePadding: false,
        label: "Requested Amount",
        sort: false,
        showInFilter: true,
    },
    {
        id: "created_at",
        align: "left",
        disablePadding: false,
        label: "Created At",
        sort: false,
        showInFilter: true,
        showTime: true,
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

function PayoutRequestsList() {
    const navigate = useNavigate();
    const [tableData, setTableData] = useState(null);
    const [modalData, setModalData] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [refreshTable, setRefreshTable] = useState(false)
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    function handleAccept(rowData) {
        setModalData({ ...rowData, modalType: "Accept" })
        setShowModal(true)
    }

    function handleReject(rowData) {
        setModalData({ ...rowData, modalType: "Reject" })
        setShowModal(true)
    }

    return (
        <FusePageCarded
            classes={{
                content: "flex",
                contentCard: "overflow-hidden",
                header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
            }}
            header={
                <CommonListHeader
                    title={"Payout Requests"}
                    navigateBack={() => navigate(-1)}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["user.name", "user.wallet_balance", "amount", "created_at"]}
                    downloadPdf={true}
                />
            }
            content={
                <div>
                    <ListTable
                        propsFilter={true}
                        isCheckbox={false}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"payout?status=Requested"}
                        isRefresh={refreshTable}
                        resetRefresh={setRefreshTable}
                        editRoleAction={
                            hasActionPermission("admin_payout_requests_update", allPermissions) ? (
                                <Button
                                    size="small"
                                    color="secondary"
                                    variant="contained"
                                    onGetProps={handleAccept}
                                >
                                    Accept
                                </Button>
                            ) : ""
                        }
                        viewRowData={
                            hasActionPermission("admin_payout_requests_update", allPermissions) ? (
                                <React.Fragment>
                                    <Button
                                        size="small"
                                        onGetProps={handleReject}
                                    >
                                        Reject
                                    </Button>
                                </React.Fragment>
                            ) : ""
                        }
                    />

                    <UpdatePayoutRequest
                        show={showModal}
                        setShow={setShowModal}
                        modalData={modalData}
                        setRefresh={setRefreshTable}
                    />
                </div>
            }
        />
    )
}

export default PayoutRequestsList