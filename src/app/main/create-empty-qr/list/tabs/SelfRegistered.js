import ListTable from "app/shared-components/table/ListTable"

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

function SelfRegistered({ setTableData }) {

    const onGetTableData = (childData) => {
        setTableData(childData);
    }

    return (
        <ListTable
            isQR={true}
            propsFilter={true}
            isCheckbox={true}
            isQRDownload={true}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"empty_qr-list?qrtype=assigned&register_type=self"}
        />
    )
}

export default SelfRegistered