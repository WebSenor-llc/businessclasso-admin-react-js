import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = []

function ManageConfigList() {
    const navigate = useNavigate();
    const { t } = useTranslation('manageconfig');
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);

    const pageEditProps = (rowData) => {
        console.log(rowData)
    }

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    return (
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
                    // permissions={allPermissions}
                    cols={cols}
                    isCheckbox={false}
                    onGetTableData={onGetTableData}
                    // resource={"role"}
                    editRoleAction={
                        <Button
                            size="small"
                            color="secondary"
                            variant="contained"
                            onGetProps={pageEditProps}
                        >
                            Edit
                        </Button>
                    }
                    actionLength={2}
                />
            }
        />
    )
}

export default ManageConfigList