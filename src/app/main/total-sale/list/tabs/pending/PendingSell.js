import CloseIcon from '@mui/icons-material/Close';
import { Button, Dialog, DialogContent, IconButton, Typography } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import React, { useState } from "react";
import { useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import hasActionPermission from 'src/utils/hasActionPermission';

const cols = [
    {
        id: "id",
        align: "left",
        disablePadding: false,
        label: "Sale Request Id",
        sort: false,
        showInFilter: true,
    },
    {
        id: "user.name",
        align: "left",
        disablePadding: false,
        label: "Customer Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "status",
        align: "left",
        disablePadding: false,
        label: "Status",
        sort: false,
        showInFilter: true,
    },
    {
        id: "type",
        align: "left",
        disablePadding: false,
        label: "Type",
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
        isSellRequest: true,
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

function PendingSell({ t }) {
    const navigate = useNavigate()
    const { user } = store.getState()
    const [modalData, setModalData] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const allPermissions = useSelector(({ auth }) => auth.permissions);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    function pageEditProps(rowData) {
        setModalData(rowData)
        setShowModal(true)
    }

    const onGetTableData = (childData) => {
        setTableData(childData);
    }

    function handleNavigate(type) {
        if (type == 'quick_sell') {
            navigate("/apps/quick-sale/form", { state: { requested_customer: { ...modalData?.user, store_id: modalData?.from_store_id }, sellRequestData: modalData, } })
        } else if (type == 'accounting_sell') {
            navigate("/apps/quick-sale/form", { state: { requested_customer: { ...modalData?.user, store_id: modalData?.from_store_id }, sellRequestData: modalData, } })
        }
        setShowModal(false)
    }

    return (
        <React.Fragment>
            <ListTable
                propsFilter={true}
                isCheckbox={true}
                cols={cols}
                onGetTableData={onGetTableData}
                resource={`stores-sell-request?status=Requested&store_id=${user?.data?.selected_store?.id}`}
                editRoleAction={
                    hasActionPermission("bcp_update_sell_request", allPermissions) ? (
                        <Button
                            color="secondary"
                            variant="contained"
                            size="small"
                            onGetProps={pageEditProps}
                        >
                            {t("CREATESELL")}
                        </Button>
                    ) : ""
                }
                actionLength={2}
            />

            {showModal && (
                <Dialog
                    open={showModal}
                    onClose={() => setShowModal(false)}
                    fullWidth
                    maxWidth="sm"
                >
                    <IconButton
                        aria-label="close"
                        onClick={() => setShowModal(false)}
                        sx={{ position: 'absolute', right: 8, top: 8, }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <DialogContent classes={{ root: "p-20" }}>
                        <div className="w-full p-10">
                            <img
                                src="assets/images/logo/Logo.png"
                                alt="logo"
                                className="w-[200px] my-0 mx-auto"
                            />
                            <Typography className="font-semibold text-[20px] mt-20 text-center">
                                {modalData?.user?.name}
                            </Typography>
                            <div className="flex items-center justify-center gap-10 mt-20">
                                <Button
                                    className="whitespace-nowrap mx-4 w-fit"
                                    variant="contained"
                                    color="secondary"
                                    onClick={() => handleNavigate("quick_sell")}
                                >
                                    Create Sale
                                </Button>
                                {/* <Button
                                    className="whitespace-nowrap mx-4 w-fit"
                                    variant="contained"
                                    color="secondary"
                                    onClick={() => handleNavigate("accounting_sell")}
                                >
                                    {t("ACCOUNTINGSELL")}
                                </Button> */}
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            )}
        </React.Fragment>
    )
}

export default PendingSell