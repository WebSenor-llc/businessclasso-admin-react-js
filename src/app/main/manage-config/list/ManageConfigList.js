import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import UpdateConfig from "../form/UpdateConfig";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
    {
        id: "attr_key",
        align: "left",
        disablePadding: false,
        label: "Attribute Key",
        sort: false,
        showInFilter: true,
    },
    {
        id: "attr_value",
        align: "left",
        disablePadding: false,
        label: "Attribute Value",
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

function ManageConfigList() {
    const navigate = useNavigate();
    const { t } = useTranslation('manageconfig');
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const [modalData, setModalData] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [refreshTable, setRefreshTable] = useState(false)
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    const pageEditProps = (rowData) => {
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
                    <CommonListHeader title={t("MANAGECONFIG")} navigateBack={() => { navigate(-1) }} />
                }
                content={
                    <ListTable
                        propsFilter={true}
                        cols={cols}
                        isCheckbox={false}
                        onGetTableData={onGetTableData}
                        resource={"config-list"}
                        isRefresh={refreshTable}
                        resetRefresh={setRefreshTable}
                        editRoleAction={
                            hasActionPermission("admin_manage_config_update", allPermissions) ? (
                                <Button
                                    size="small"
                                    color="secondary"
                                    variant="contained"
                                    onGetProps={pageEditProps}
                                >
                                    Edit
                                </Button>
                            ) : ""
                        }
                    />
                }
            />

            {showModal && (
                <CommonActionModal
                    open={showModal}
                    handleClose={() => setShowModal(false)}
                    title="Update Config"
                    content={
                        <UpdateConfig
                            data={modalData}
                            setShow={setShowModal}
                            setRefresh={setRefreshTable}
                        />
                    }
                />
            )}
        </>
    )
}

export default ManageConfigList