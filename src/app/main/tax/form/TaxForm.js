import FuseLoading from "@fuse/core/FuseLoading";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { Autocomplete, TextField } from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import { useState, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import apiService from "src/app/services/apiService/apiService";
import * as yup from "yup"

const status_options = [
    { id: "Active", label: "Active" },
    { id: "Inactive", label: "Inactive" }
]

const schema = yup.object().shape({
    title: yup.string().required("Title is required."),
    slab: yup.string().required("Slab is required."),
    status: yup.object().shape({
        id: yup.string().required("Status is required."),
        label: yup.string().required("Status is required.")
    })
})

function TaxForm() {
    const { id } = useParams()
    const navigate = useNavigate();
    const { user } = store.getState()
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false);
    const { handleSubmit, control, setValue, formState: { errors } } = useForm({
        mode: 'onChange',
        resolver: yupResolver(schema),
        defaultValues: {
            status: { id: "Active", label: "Active" }
        }
    })

    const getTaxDetails = () => {
        setLoading(true)
        apiService.getTaxById(id).then(res => {
            if (res?.code == 200) {
                if (!res?.data) {
                    setNoDataFound(true)
                }
                setValue("slab", res?.data?.slab)
                setValue("title", res?.data?.title)
                setValue("status", { id: res?.data?.status, label: res?.data?.status })
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        if (id) {
            getTaxDetails()
        }
    }, [])

    const onSubmit = (data) => {
        setLoading(true)
        const _form = new FormData()
        _form.append('slab', data?.slab)
        _form.append("status", data?.status?.id)
        _form.append("store_id", user?.data?.selected_store?.id)
        _form.append("title", data?.title)

        if (!id) {
            apiService.createTax(_form).then(res => {
                if (res?.code == 200) {
                    store.dispatch(
                        showMessage({ message: res?.message, variant: 'success' })
                    )
                    navigate(-1)
                }
            }).catch(error => console.log(error)).finally(() => setLoading(false))
        } else {
            _form.append("_method", "PUT")
            apiService.updateTax(id, _form).then(res => {
                if (res?.code == 200) {
                    store.dispatch(
                        showMessage({ message: res?.message, variant: 'success' })
                    )
                    navigate(-1)
                }
            }).catch(error => console.log(error)).finally(() => setLoading(false))
        }
    }

    return noDataFound ? (
        <FuseNoDataFound title={"Data"} />
    ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
            <FusePageCarded
                header={
                    <CommonFormHeader
                        navigateBack={() => navigate(-1)}
                        title={"Tax"}
                        id={id}
                        disabled={loading}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 min-h-[80vh]">
                            <div className="grid lg:grid-cols-3 gap-10">
                                <Controller
                                    name="title"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            className="mx-4 mt-8 mb-16"
                                            label="Title"
                                            type="text"
                                            variant="outlined"
                                            error={errors?.title || ""}
                                            helperText={errors?.title?.message || ""}
                                        />
                                    )}
                                />

                                <Controller
                                    name="slab"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            className="mx-4 mt-8 mb-16"
                                            label="Slab in %"
                                            type="number"
                                            variant="outlined"
                                            error={errors?.slab || ""}
                                            helperText={errors?.slab?.message || ""}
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
                                            options={status_options}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Status"
                                                    error={errors?.status?.id || ""}
                                                    helperText={errors?.status?.id?.message || ""}
                                                />
                                            )}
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

export default TaxForm