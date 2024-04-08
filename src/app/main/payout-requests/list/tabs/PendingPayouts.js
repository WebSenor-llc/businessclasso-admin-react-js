import React, { useState } from "react"
import { useSelector } from "react-redux"
import hasActionPermission from "src/utils/hasActionPermission"
import { Button } from "@mui/material";
import UpdatePayoutRequest from "../UpdatePayoutRequest";
import ListTable from "app/shared-components/table/ListTable";
import ViewBankDetails from "../ViewBankDetails";

const cols = [
    {
        id: "user.name",
        align: "left",
        disablePadding: false,
        label: "User Name",
        sort: false,
        showInFilter: true,
        showBusinessName: true
    },
    {
        id: "user.role_name",
        align: "left",
        disablePadding: false,
        label: "User Role",
        sort: false,
        showInFilter: true,
    },
    {
        id: "user.mobile",
        align: "left",
        disablePadding: false,
        label: "Mobile",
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

function PendingPayouts({ t }) {
    const [tableData, setTableData] = useState(null);
    const [modalData, setModalData] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [refreshTable, setRefreshTable] = useState(false)
    const [showBankModal, setShowBankModal] = useState(false)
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

    function viewBankDetails(rowData) {
        const bankDetails = rowData?.user?.bank_detail
        setModalData(bankDetails)
        setShowBankModal(true)
    }

    return (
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
                    hasActionPermission("update_payout_request", allPermissions) ? (
                        <Button
                            size="small"
                            color="secondary"
                            variant="contained"
                            onGetProps={handleAccept}
                        >
                            {t("ACCEPT")}
                        </Button>
                    ) : ""
                }
                viewRowData={
                    hasActionPermission("update_payout_request", allPermissions) ? (
                        <React.Fragment>
                            <Button
                                size="small"
                                onGetProps={handleReject}
                            >
                                {t("REJECT")}
                            </Button>
                        </React.Fragment>
                    ) : ""
                }
                viewBankDetails={
                    <Button
                        size="small"
                        color="secondary"
                        variant="contained"
                        onGetProps={viewBankDetails}
                    >
                        {t("VIEWBANKDETAILS")}
                    </Button>
                }
            />

            <UpdatePayoutRequest
                t={t}
                show={showModal}
                modalData={modalData}
                setShow={setShowModal}
                setRefresh={setRefreshTable}
            />

            {showBankModal && (
                <ViewBankDetails
                    t={t}
                    show={showBankModal}
                    modalData={modalData}
                    setShow={setShowBankModal}
                />
            )}
        </div>
    )
}

export default PendingPayouts