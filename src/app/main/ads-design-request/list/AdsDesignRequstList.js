import FusePageCarded from '@fuse/core/FusePageCarded/FusePageCarded';
import { Create } from '@mui/icons-material';
import ListTable from 'app/shared-components/table/ListTable';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import CommonListHeader from 'src/app/common/common-list-header/CommonListHeader';

const cols = [
    {
        id: "name",
        align: "left",
        disablePadding: false,
        label: "User Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "email",
        align: "left",
        disablePadding: false,
        label: "Email",
        sort: false,
        showInFilter: true,
    },
    {
        id: "mobile",
        align: "left",
        disablePadding: false,
        label: "Mobile",
        sort: false,
        showInFilter: true,
    },
    {
        id: "shop_id",
        align: "left",
        disablePadding: false,
        label: "Business ID",
        sort: false,
        showInFilter: true,
    },
    {
        id: "status",
        align: "left",
        disablePadding: false,
        label: "Business Category",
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

const AdsDesignRequestList = () => {
    const navigate = useNavigate();
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    function pageEditProps(rowData) {
        navigate("/apps/ads-design-request/view/" + rowData?.id);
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
                            title={"Ads Design Request"}
                            //action={"/apps/manage-printing/form"}
                            download={true}
                            downloadData={tableData?.data?.data}
                            columns={["name", "email", "mobile", "shop_id", "status"]}
                            downloadPdf={true}
                        />
                    </React.Fragment>
                }
                content={
                    <ListTable
                        propsFilter={true}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"ad-design-request"}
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

export default AdsDesignRequestList;