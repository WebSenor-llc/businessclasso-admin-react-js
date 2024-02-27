import FuseLoading from "@fuse/core/FuseLoading";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound"
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { Autocomplete, TextField } from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import apiService from "src/app/services/apiService/apiService";
import * as yup from "yup"

const statusOptions = [{ id: 'Active', label: 'Active' }, { id: 'Inactive', label: 'Inactive' }]

const schema = yup.object().shape({
    title: yup.string().required("title is required."),
    description: yup.string().required("Description is required."),
    status: yup.object({
        id: yup.string().required("Status is required."),
        label: yup.string().required("Status is required."),
    }),
})

function PrintingCategoryForm() {
    const { t } = useTranslation("manage-printing")
    const navigate = useNavigate();
    const { category_id } = useParams()
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false);
    const { handleSubmit, control, setValue, formState: { errors } }
        = useForm({
            mode: 'onChange', defaultValues: { status: { id: "Active", label: 'Active' } },
            resolver: yupResolver(schema)
        })

    const getCategoryData = () => {
        setLoading(true)
        apiService
            .getMasterPrinting(category_id)
            .then((res) => {
                if (res?.code === 200) {
                    if (!res?.data) {
                        setNoDataFound(true)
                    }
                    setValue('title', res?.data?.title)
                    setValue("description", res?.data?.description)
                    setValue("status", { id: res?.data?.status, label: res?.data?.status })
                }
            })
            .finally(() => setLoading(false));
    }

    useEffect(() => {
        if (category_id) {
            getCategoryData()
        }
    }, [])

    const onSubmit = (data) => {
        setLoading(true)
        const _payload = new FormData()
        for (const key in data) {
            if (key == 'status') {
                _payload.append('status', data?.status?.id)
            } else {
                _payload.append(key, data[key])
            }
        }
        if (!category_id) {
            apiService
                .addMasterPrinting(_payload)
                .then((res) => {
                    if (res?.code == 200) {
                        navigate("/apps/manage-printing/category/list");
                        store.dispatch(
                            showMessage({
                                message: res?.message,
                                variant: "success",
                            })
                        );
                    }
                }).catch((error) => console.log(error)).finally(() => setLoading(false));
        } else {
            _payload.append('_method', "PUT")
            apiService.updateMasterPrinting(category_id, _payload).then(res => {
                if (res?.code == 200) {
                    navigate("/apps/manage-printing/category/list");
                    store.dispatch(
                        showMessage({
                            message: res?.message,
                            variant: "success",
                        })
                    );
                }
            }).catch((error) => console.log(error)).finally(() => setLoading(false));
        }
    }

    return noDataFound ? (
        <FuseNoDataFound title="Data" />
    ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
            <FusePageCarded
                classes={{
                    content: "flex",
                    contentCard: "overflow-hidden",
                    header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
                }}
                header={
                    <CommonFormHeader
                        redirectUrl={"/apps/manage-printing/category/list"}
                        title={t("PRINTINGCATEGORY")}
                        loading={loading}
                        id={category_id}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 max-w-3xl">
                            <div className="grid lg:grid-cols-2 gap-10">
                                <Controller
                                    name="title"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            className="mx-4 mt-8 mb-16 w-full"
                                            type="text"
                                            label={t("TITLE")}
                                            error={errors?.title?.message || ""}
                                            helperText={errors?.title?.message || ""}
                                        />
                                    )}
                                />

                                <Controller
                                    name="status"
                                    defaultValue=""
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <Autocomplete
                                            className="mx-4 mt-8 mb-16"
                                            onChange={(event, item) => {
                                                onChange(item);
                                            }}
                                            value={value}
                                            options={statusOptions}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label={t("STATUS")}
                                                    error={errors?.status || ""}
                                                    helperText={errors?.status?.id?.message || ""}
                                                />
                                            )}
                                        />
                                    )}
                                />

                                <Controller
                                    name="description"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            className="mx-4 mt-8 mb-16 w-full"
                                            type="text"
                                            label={t("DESCRIPTION")}
                                            error={errors?.description?.message || ""}
                                            helperText={errors?.description?.message || ""}
                                        />
                                    )}
                                />
                            </div>
                        </div>
                    )
                }
            />
        </form>
    )
}

export default PrintingCategoryForm