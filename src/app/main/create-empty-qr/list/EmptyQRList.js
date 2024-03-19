import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { PDFViewer } from '@react-pdf/renderer';
import NewQRTemplate from "./NewQRTemplate";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";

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
        showInFilter: false,
        isImageSrc: true,
    },
    {
        id: "promoter.name",
        align: "left",
        disablePadding: false,
        label: "Promoter Name",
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
];

function EmptyQRList() {
    const { t } = useTranslation("empty-qr")
    const navigate = useNavigate();
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const allPermissions = useSelector(({ auth }) => auth.permissions);

    function pageEditProps(rowData) {
        navigate("/apps/create-empty-qr/form/" + rowData?.id);
    }

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    function downloadQR(data) {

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
                    title={t("EMPTYQRLIST")}
                    action={"/apps/create-empty-qr/form"}
                    navigateBack={() => { navigate(-1) }}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'create_empty_qr'}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["id", "image_src", "promoter.name", "created_at"]}
                    downloadPdf={true}
                />
            }
            content={
                <>
                    {/* <PDFViewer style={{ height: '100%', width: '100%' }}>
                        <NewQRTemplate selectedQr={[{ id: 13213 }]} />
                    </PDFViewer> */}
                    <ListTable
                        isQR={true}
                        propsFilter={true}
                        isCheckbox={
                            hasActionPermission("download_and_assign_qr", allPermissions)
                                ? true : false
                        }
                        isQRDownload={true}
                        isAddPromoter={true}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"empty_qr-list"}
                        rowsPerPage={[36, 72, 108, 144, 180, 216, 252]}
                        editRoleAction={
                            <Button
                                size="small"
                                color="secondary"
                                variant="contained"
                                onGetProps={pageEditProps}
                            >
                                {t("EDIT")}
                            </Button>
                        }
                        downloadQr={downloadQR}
                        actionLength={2}
                    />
                </>
            }
        />
    )
}

export default EmptyQRList