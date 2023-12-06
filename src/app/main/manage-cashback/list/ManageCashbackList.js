import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Create } from "@mui/icons-material";
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = [
    {
        id: "admin_fee",
        align: "left",
        disablePadding: false,
        label: "Admin Fee",
        sort: false,
        showInFilter: true,
    },
    {
        id: "customer_commission",
        align: "left",
        disablePadding: false,
        label: "Customer Commission",
        sort: false,
        showInFilter: true,
    },
    {
        id: "fee_after_review",
        align: "left",
        disablePadding: false,
        label: "Fee After Review",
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

function ManageCashbackList() {
    const navigate = useNavigate();
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const type = queryParams.get('type');
    function pageEditProps(rowData) {
        navigate("/apps/update-manage-cashback/" + rowData?.id);
    }

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };
    return (
        <React.Fragment>
            <FusePageCarded
                classes={{
                    content: "flex",
                    contentCard: "overflow-hidden",
                    header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
                }}
                header={
                    <React.Fragment>
                        <CommonListHeader
                            title={"Manage Cashback"}
                        // action={"/apps/manage-cashback/form"}
                        />
                    </React.Fragment>
                }
                content={
                    <ListTable
                    isCheckbox={false}
                        propsFilter={true}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"cashback"}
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
                    />
                }
            />
        </React.Fragment>
    );
}

export default ManageCashbackList;