import FusePageCarded from "@fuse/core/FusePageCarded"
import ListTable from "app/shared-components/table/ListTable"
import store from "app/store/index"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import { Button } from "@mui/material"
import LiabilitySettleModal from "./LiabilitySettleModal"
import { useTranslation } from "react-i18next"
import { useSelector } from "react-redux"
import hasActionPermission from "src/utils/hasActionPermission"

const cols = [
    {
        id: "type",
        align: "left",
        disablePadding: false,
        label: "Liability Type",
        sort: false,
        showInFilter: true,
    },
    {
        id: "amount",
        align: "left",
        disablePadding: false,
        label: "Amount",
        sort: false,
        showInFilter: true,
    },
    {
        id: "ledger_types",
        align: "left",
        disablePadding: false,
        label: "Ledger Type",
        sort: false,
        showInFilter: true,
    },
    {
        id: "date",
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
]

function LiabilityManagementList() {
    const { t } = useTranslation("liability")
    const navigate = useNavigate()
    const { user } = store.getState()
    const [modalData, setModalData] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const [isRefresh, setIsRefresh] = useState(false)
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    function pageEditProps(rowData) {
        setModalData(rowData)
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
                    title={t("LIABILITYMANAGEMENT")}
                    action={"/apps/liability-management/form"}
                    navigateBack={() => navigate(-1)}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={"accounting_liability_create"}
                />
            }
            content={
                <div className="px-6">
                    <ListTable
                        propsFilter={true}
                        isCheckbox={true}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"liability?store_id=" + user?.data?.selected_store?.id}
                        actionLength={2}
                        isRefresh={isRefresh}
                        resetRefresh={setIsRefresh}
                        settleLiability={
                            hasActionPermission("accounting_liability_settle", allPermissions) ? (
                                <Button
                                    size="small"
                                    color="secondary"
                                    variant="contained"
                                    onGetProps={pageEditProps}
                                >
                                    {t("SETTLELIABILITY")}
                                </Button>
                            ) : ""
                        }
                    />

                    {showModal && (
                        <LiabilitySettleModal
                            t={t}
                            data={modalData}
                            showModal={showModal}
                            setShowModal={setShowModal}
                            setIsRefresh={setIsRefresh}
                        />
                    )}
                </div>
            }
        />
    )
}

export default LiabilityManagementList