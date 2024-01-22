import FuseLoading from '@fuse/core/FuseLoading'
import FusePageCarded from '@fuse/core/FusePageCarded'
import { Create } from '@mui/icons-material'
import ListTable from 'app/shared-components/table/ListTable'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CommonListHeader from 'src/app/common/common-list-header/CommonListHeader'
import { Button } from "@mui/material"

const cols = [
    {
        id: "campaign_name",
        align: "left",
        disablePadding: false,
        label: "Campaign Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "ads_commission[0]polling_title",
        align: "left",
        disablePadding: false,
        label: "Poll Title",
        sort: false,
        showInFilter: true,
        vendorStore: true,
    },
    {
        id: "total_polls",
        align: "left",
        disablePadding: false,
        label: "Number Of Votes",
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

function PollsReportList() {
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const [openStatusModal, setOpenStatusModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [modalData, setModalData] = useState(null);
    const navigate = useNavigate();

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

    function pageViewProps(rowData) {
        // viewRowData
    }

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
                            title={"Polls Report"}
                            navigateBack={() => { navigate(-1) }}
                            download={true}
                            downloadData={tableData?.data?.data}
                            columns={["campaign_name", "name", "polling_title"]}
                            downloadPdf={true}
                        />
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
                                resource={"polls-report"}
                                editRoleAction={
                                    <Create
                                        id="edit"
                                        className="cursor-pointer text-gray-800"
                                        onGetProps={pageEditProps}
                                    />
                                }
                                viewRowData={
                                    <React.Fragment>
                                        <Button
                                            size="small"
                                            color="secondary"
                                            variant="contained"
                                            onGetProps={pageViewProps}
                                        >
                                            View
                                        </Button>
                                    </React.Fragment>
                                }
                            />
                        </div>
                    )
                }
            />
        </React.Fragment>
    )
}

export default PollsReportList