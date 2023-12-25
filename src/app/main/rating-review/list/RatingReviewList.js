import FuseLoading from '@fuse/core/FuseLoading'
import FusePageCarded from '@fuse/core/FusePageCarded'
import { Create } from '@mui/icons-material'
import ListTable from 'app/shared-components/table/ListTable'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CommonListHeader from 'src/app/common/common-list-header/CommonListHeader'

const cols = [
    {
        id: "review.store.business_name",
        align: "left",
        disablePadding: false,
        label: "seller Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "review.user.name",
        align: "left",
        disablePadding: false,
        label: "Customer Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "review.rating_average",
        align: "left",
        disablePadding: false,
        label: "Rating",
        sort: false,
        showInFilter: true,
    },
    {
        id: "review.comment",
        align: "left",
        disablePadding: false,
        label: "Comment",
        sort: false,
        showInFilter: true,
    },
];

function RatingReviewList() {
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const [openStatusModal, setOpenStatusModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [modalData, setModalData] = useState(null);
    const navigate=useNavigate();

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    function pageEditProps(rowData) {
        setModalData(rowData);
        setOpenStatusModal(true);
    }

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
                        <CommonListHeader title={"Review Report"}  navigateBack={() => { navigate(-1) }}/>
                    </React.Fragment>
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="px-6">
                            <ListTable
                                propsFilter={true}
                                isCheckbox={false}
                                cols={cols}
                                onGetTableData={onGetTableData}
                                resource={"hide-review-request"}
                                editRoleAction={
                                    <Create
                                        id="edit"
                                        className="cursor-pointer text-gray-800"
                                        onGetProps={pageEditProps}
                                    />
                                }
                                actionLength={2}
                            />
                        </div>
                    )
                }
            />
        </React.Fragment>
    )
}

export default RatingReviewList