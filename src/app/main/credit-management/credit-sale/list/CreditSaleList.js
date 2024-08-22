import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import { useState } from "react";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import CreditManagementAnalytics from "../../analytics/CreditManagementAnalytics";
import { useNavigate } from "react-router-dom";
import PaymentDialog from "../../payment-modal/PaymentDialog";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";
import { useTranslation } from "react-i18next";

const cols = [
    {
        id: "invoice_no",
        align: "left",
        disablePadding: false,
        label: "Invoice Number",
        sort: false,
        showInFilter: true,
    },
    {
        id: "customer_name",
        align: "left",
        disablePadding: false,
        label: "Customer Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "payment_status",
        align: "left",
        disablePadding: false,
        label: "Payment Status",
        sort: false,
        showInFilter: true,
    },
    {
        id: "payment_method",
        align: "left",
        disablePadding: false,
        label: "Payment Method",
        sort: false,
        showInFilter: true,
    },
    {
        id: "sale_due",
        align: "left",
        disablePadding: false,
        label: "Sale Due",
        sort: false,
        showInFilter: true,
    },
    {
        id: "sale_paid",
        align: "left",
        disablePadding: false,
        label: "Sale Paid",
        sort: false,
        showInFilter: true,
    },
    {
        id: "sale_type",
        align: "left",
        disablePadding: false,
        label: "Sale Type",
        sort: false,
        showInFilter: true,
    },
    {
        id: "sale_status",
        align: "left",
        disablePadding: false,
        label: "Sale Status",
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

function CreditSaleList() {
    const { t } = useTranslation("credit-management")
    const navigate = useNavigate()
    const { user } = store.getState()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const [showModal, setShowModal] = useState(false)
    const [modalData, setModalData] = useState(null)
    const [isRefresh, setIsRefresh] = useState(false)
    const allPermissions = useSelector(({ auth }) => auth.permissions);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    const handlePay = (rowData) => {
        setModalData(rowData)
        setShowModal(true)
    }

    return (
        <>
            <FusePageCarded
                classes={{
                    content: "flex",
                    contentCard: "overflow-hidden",
                    header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
                }}
                header={
                    <CommonListHeader title={t("CREDITSALE")} navigateBack={() => navigate(-1)} />
                }
                content={
                    <div className="px-6">
                        <CreditManagementAnalytics
                            isRefresh={isRefresh}
                            setIsRefresh={setIsRefresh}
                            type={'sale'}
                            store_id={user?.data?.selected_store?.id}
                        />

                        <ListTable
                            propsFilter={true}
                            isCheckbox={true}
                            cols={cols}
                            onGetTableData={onGetTableData}
                            creditList
                            requestedAdPayButton={
                                hasActionPermission("accounting_settle_sell_due", allPermissions) ? true : false
                            }
                            onGetProps={handlePay}
                            isRefresh={isRefresh}
                            resetRefresh={setIsRefresh}
                            resource={"credit-list?credit_type=sale&store_id=" + user?.data?.selected_store?.id}
                        />
                    </div>
                }
            />

            {showModal && (
                <PaymentDialog
                    t={t}
                    type={"sale"}
                    title={t("SALEPENDINGAMOUNT")}
                    show={showModal}
                    setShow={setShowModal}
                    data={modalData}
                    setIsRefresh={setIsRefresh}
                />
            )}
        </>
    )
}

export default CreditSaleList