import FusePageCarded from '@fuse/core/FusePageCarded/FusePageCarded';
import { Create } from '@mui/icons-material';
import ListTable from 'app/shared-components/table/ListTable';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import CommonListHeader from 'src/app/common/common-list-header/CommonListHeader';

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
        id: "master_printing.title",
        align: "left",
        disablePadding: false,
        label: "Printing Type",
        sort: false,
        showInFilter: true,
    },
    {
        id: "quantity",
        align: "left",
        disablePadding: false,
        label: "Quantity",
        sort: false,
        showInFilter: true,
    },
    {
        id: "price",
        align: "left",
        disablePadding: false,
        label: "Price",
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
        id: "action",
        align: "left",
        disablePadding: false,
        label: "Action",
        sort: false,
        isAction: true,
        showInFilter: false,
    },

];

const PrintingRequestList = () => {
    const navigate = useNavigate();
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    function pageEditProps(rowData) {
        navigate("/apps/update-manage-printing/" + rowData?.id);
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
                            title={"Printing Request"}
                            //action={"/apps/manage-printing/form"}
                        />
                    </React.Fragment>
                }
                content={
                    <ListTable
                        propsFilter={true}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"printing-request"}
                        editRoleAction={
                            <Create
                                id="edit"
                                className="cursor-pointer text-gray-800"
                                onGetProps={pageEditProps}
                            />
                        }
                        actionLength={2}
                    />
                }
            />
        </React.Fragment>
    );
}

export default PrintingRequestList