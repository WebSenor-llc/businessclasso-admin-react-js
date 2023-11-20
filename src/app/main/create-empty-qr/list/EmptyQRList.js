import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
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
        id: "promoter.name",
        align: "left",
        disablePadding: false,
        label: "Promoter Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "store_id",
        align: "left",
        disablePadding: false,
        label: "Business Id",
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
    const navigate = useNavigate();
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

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
        // const content = data?.map(elem => {
        //     return `<div style="background-color: #b00404; height: 576px; width: 384px; padding: 20px;">
        //         <div style="background-color: white; height: 100%; width: 100%; border-radius: 20px;">
        //         <div style="height: 100px; width: 100px; margin: 0 auto;">
        //             <img src="assets/images/logo.svg" alt="" style="height: 100%; width: 100%;">
        //         </div>
        //         <p style="text-align: center; color: #b00404; font-weight: bolder; font-family: sans-serif;">
        //             FOR PURCHASING
        //             <br> & <br> CASH BACK SCAN QR
        //         </p>
        //         <div style="height: 150px; width: 150px; margin: 0 auto;">
        //             <img src=${elem?.image_src} alt="" style="height: 100%; width: 100%;">
        //         </div>
        //         <p style="font-weight: bolder; font-family: sans-serif; color: #950606; text-align: center;">
        //             DOWNLOAD NOW: BUSINESS CLASSO
        //         </p>
        //         <div style="margin: 0 auto; width: 50%;">
        //             <img src="assets/images/download.png" style="width: 100%;" alt="">
        //         </div>
        //         <div style="padding: 0 30px; margin-top: 30px; margin-bottom: 30px;">
        //             <hr style="margin-bottom: 30px; border: 1px solid;">
        //             <hr style="border: 1px solid;">
        //         </div>
        //         <p style="color: #080898; text-align: center; font-weight: 600;">
        //             ऑनलाइन आर्डर के लिए सर्च करें
        //         </p>
        //     </div>
        // </div>`}).join("")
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
                    title={"Empty QR"}
                    action={"/apps/create-empty-qr/form"}
                    navigateBack={() => { navigate(-1) }}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'admin_empty_qr_create'}
                />
            }
            content={
                <ListTable
                    isQR={true}
                    propsFilter={true}
                    isCheckbox={true}
                    cols={cols}
                    onGetTableData={onGetTableData}
                    resource={"empty_qr-list"}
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
                    downloadQr={downloadQR}
                    actionLength={2}
                />
            }
        />
    )
}

export default EmptyQRList