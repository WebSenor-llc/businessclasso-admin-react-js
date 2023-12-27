import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = [
    {
        id: "id",
        align: "left",
        disablePadding: false,
        label: "Id",
        sort: false,
        showInFilter: true,
    },
    {
        id: "image_src",
        align: "left",
        disablePadding: false,
        label: "QR Image",
        sort: false,
        showInFilter: true,
        isImageSrc: true,
    },
    {
        id: "store.business_name",
        align: "left",
        disablePadding: false,
        label: "Business Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "created_at",
        align: "left",
        disablePadding: false,
        label: "Created At",
        sort: false,
        showInFilter: true,
    },
]

function AssignedQRList() {
    const navigate = useNavigate();
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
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
                    title={"Assigned QR List"}
                    action={"/apps/create-empty-qr/form"}
                    navigateBack={() => { navigate(-1) }}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'admin_empty_qr_create'}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["id", "image_src", "store.business_name", "created_at"]}
                    downloadPdf={true}
                />
            }
            content={
                <>
                    {/* <PDFViewer style={{ height: '100%', width: '100%' }}>
                        <GenerateQR selectedQr={[12, 123]} />
                    </PDFViewer> */}
                    <ListTable
                        isQR={true}
                        propsFilter={true}
                        isCheckbox={true}
                        isQRDownload={true}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"empty_qr-list?qrtype=assigned"}
                    />
                </>
            }
        />
    )
}

export default AssignedQRList