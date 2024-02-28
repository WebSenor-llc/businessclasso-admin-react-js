import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button, Dialog, Slide, DialogActions, DialogContent, DialogContentText, DialogTitle, TextField, Typography } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";
import hasActionPermission from "src/utils/hasActionPermission";
import FuseUpload from "@fuse/core/formsy/FuseUpload";
import Formsy from "formsy-react";
import { useTranslation } from "react-i18next";

const cols = [
    {
        id: "name",
        align: "left",
        disablePadding: false,
        label: "Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "type",
        align: "left",
        disablePadding: false,
        label: "Type",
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
        id: "created_at",
        align: "left",
        disablePadding: false,
        label: "Created At",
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
]

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

function GrandChildList() {
    const { t } = useTranslation("meta-category")
    const navigate = useNavigate()
    const { parent_id, type, child_name, child_id } = useParams()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const [searchedValue, setSearchedValue] = useState('')
    const [refreshTable, setRefreshTable] = useState(false)
    const [debounceTimeout, setDebounceTimeout] = useState(null);
    const [excel, setExcel] = useState({ link: "", file: "" })
    const [openModal, setOpenModal] = useState(false);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    function pageEditProps(rowData) {
        navigate(`/apps/meta-category/${type}/${parent_id}/${child_name}/${child_id}/form/${rowData?.id}`);
    }

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    const handleSearchMetacategory = (e) => {
        if (debounceTimeout) {
            clearTimeout(debounceTimeout)
        }
        setDebounceTimeout(
            setTimeout(() => {
                setSearchedValue(e.target.value)
                setRefreshTable(true)
            }, 1000)
        )
    }

    const handleClose = () => {
        setExcel({ link: "", file: "" })
        setOpenModal(false);
    }
    const handleFileUpload = () => {
        const _form = new FormData();
        _form.append('file', excel?.file);
        _form.append('type', 'excel_export')
        apiService.uploadExcelData(_form).then(res => {
            if (res.code === 200) {
                setOpenModal(false);
                setExcel({ link: "", file: "" })
                setRefreshTable(true)
            }
        })
    }

    return (
        <>
            <Dialog
                open={openModal}
                TransitionComponent={Transition}
                keepMounted
                fullWidth
                onClose={handleClose}
                maxWidth="sm"
                aria-describedby="alert-dialog-slide-description"
            >
                <DialogTitle className='primary-color  text-white'>
                    <Typography variant="subtitle1">
                        {t("UPLOADMETACATEGORY")}
                    </Typography>
                </DialogTitle>
                <DialogContent className="my-24">
                    <DialogContentText id="alert-dialog-slide-description" className="flex justify-center">
                        <Formsy>
                            <FuseUpload
                                label={t("UPLOADMETACATEGORY")}
                                inputType='doc'
                                name='upload_excel'
                                removeImg={(e, file, name) => { setExcel({ link: '', file: '' }); }}
                                src={excel.link}
                                onFileChange={(e, file, name) => { setExcel({ link: e, file: file }); console.log(e, name) }}
                                accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                            />
                        </Formsy>
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} className="rounded bg-grey-300">
                        {t("CANCEL")}
                    </Button>
                    <Button onClick={handleFileUpload} className='primary-color  text-white rounded'>
                        {t("UPLOAD")}
                    </Button>
                </DialogActions>
            </Dialog>

            <FusePageCarded
                classes={{
                    content: "flex",
                    contentCard: "overflow-hidden",
                    header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
                }}
                header={
                    <CommonListHeader
                        title={child_name}
                        isMetaCategory={hasActionPermission("admin_meta_category_upload", allPermissions) ? true : false}
                        download={hasActionPermission("admin_meta_category_export", allPermissions) ? true : false}
                        downloadPdf={hasActionPermission("admin_meta_category_export", allPermissions) ? true : false}
                        downloadData={tableData?.data?.data}
                        uploadButtonLabel="Upload Categrory"
                        setOpenModal={setOpenModal}
                        action={`/apps/meta-category/${type}/${parent_id}/${child_name}/${child_id}/form`}
                        redirectUrl={`/apps/meta-category/${type}/${parent_id}/list`}
                        columns={["name", "type", "status", "created_at"]}
                        checkPermission={checkPermission}
                        visibleButton={permission}
                        permission={"admin_meta_category_create"}
                    />
                }
                content={
                    <div className="px-6">
                        <div className="flex items-center gap-10 p-10 justify-center">
                            <TextField
                                label={t("SEARCHHERE")}
                                type="text"
                                variant="outlined"
                                className="w-full"
                                onChange={handleSearchMetacategory}
                            />
                        </div>

                        <ListTable
                            propsFilter={true}
                            cols={cols}
                            isCategories={true}
                            onGetTableData={onGetTableData}
                            resource={`meta-category?metatype=${type}&parent_id=${child_id}`}
                            advanceSearch={searchedValue}
                            isRefresh={refreshTable}
                            resetRefresh={setRefreshTable}
                            deleteMethod="DELETE"
                            isDeletable={hasActionPermission("admin_meta_category_delete", allPermissions) ? true : false}
                            isMetaCategory={true}
                            editRoleAction={
                                hasActionPermission("admin_meta_category_update", allPermissions) ? (
                                    <Button
                                        size="small"
                                        color="secondary"
                                        variant="contained"
                                        onGetProps={pageEditProps}
                                    >
                                        {t("EDIT")}
                                    </Button>
                                ) : ""
                            }
                        />
                    </div>
                }
            />
        </>
    )
}

export default GrandChildList
