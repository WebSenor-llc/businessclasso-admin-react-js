import FusePageCarded from "@fuse/core/FusePageCarded"
import ListTable from "app/shared-components/table/ListTable"
import store from "app/store/index"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import { Button } from "@mui/material"
import LiabilitySettleModal from "./LiabilitySettleModal"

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
    const navigate = useNavigate()
    const { user } = store.getState()
    const [modalData, setModalData] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const [isRefresh, setIsRefresh] = useState(false)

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
                    title={"Liability Management"}
                    action={"/apps/liability-management/form"}
                    navigateBack={() => navigate(-1)}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'accounting_liability_create'}
                    downloadPdf={true}
                    downloadExcel={true}
                    columns={["type", "amount", "ledger_types", "date"]}
                    downloadData={tableData?.data?.data}
                />
            }
            content={
                <div className="px-6">
                    <ListTable
                        propsFilter={true}
                        isCheckbox={false}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"liability?store_id=" + user?.data?.selected_store?.id}
                        actionLength={2}
                        isRefresh={isRefresh}
                        resetRefresh={setIsRefresh}
                        settleLiability={
                            <Button
                                size="small"
                                color="secondary"
                                variant="contained"
                                onGetProps={pageEditProps}
                            >
                                Settle Liability
                            </Button>
                        }
                    />

                    {showModal && (
                        <LiabilitySettleModal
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