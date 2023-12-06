import { yupResolver } from "@hookform/resolvers/yup";
import { useState, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { UnitSchema } from "../schema";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FusePageCarded from "@fuse/core/FusePageCarded";
import FuseLoading from "@fuse/core/FuseLoading";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { Autocomplete, TextField } from "@mui/material";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";

const status_options = [
    { id: "Active", label: "Active" },
    { id: "Inactive", label: "Inactive" }
]

function UnitsForm() {
    const navigate = useNavigate();
    const { unit_id } = useParams();
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false);
    const { handleSubmit, setValue, control, formState: { errors } } = useForm({
        mode: "onChange",
        resolver: yupResolver(UnitSchema),
        defaultValues: {
            status: { id: "Active", label: "Active" }
        }
    })

    const getUnitDetails = () => {
        setLoading(true)
        apiService.getUnitById(unit_id).then(res => {
            if (!res?.data?.data) {
                setNoDataFound(true)
            }
            if (res?.data?.code == 200) {
                setValue("status", { id: res?.data?.data?.status, label: res?.data?.data?.status })
                setValue("name", res?.data?.data?.name)
                setValue("short_name", res?.data?.data?.short_name)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        if (unit_id) {
            getUnitDetails()
        }
    }, [])

    const onSubmit = (data) => {
        setLoading(true)
        const _form = new FormData()
        _form.append('name', data?.name)
        _form.append('short_name', data?.short_name)
        _form.append('status', data?.status?.id)
        if (!unit_id) {
            apiService.createUnits(_form).then(res => {
                if (res?.data?.code == 200) {
                    store.dispatch(showMessage({ message: res?.data?.message, variant: 'success' }))
                    navigate(-1)
                }
            }).catch(error => console.log(error)).finally(() => setLoading(false))
        } else {
            _form.append('_method', "PUT")
            apiService.updateUnits(unit_id, _form).then(res => {
                if (res?.data?.code == 200) {
                    store.dispatch(showMessage({ message: res?.data?.message, variant: 'success' }))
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
                        title={"Unit"}
                        id={unit_id}
                        loading={loading}
                    />
                }
                content={
                    loading ? <FuseLoading />
                        :
                        <div className="p-16 sm:p-24 min-h-[80vh]">
                            <div className="grid lg:grid-cols-3 gap-10">
                                <Controller
                                    name="name"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            className="mx-4 mt-8 mb-16"
                                            label="Name"
                                            type="text"
                                            variant="outlined"
                                            error={errors?.name || ""}
                                            helperText={errors?.name?.message || ""}
                                        />
                                    )}
                                />

                                <Controller
                                    name="short_name"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            className="mx-4 mt-8 mb-16"
                                            label="Short Name"
                                            type="text"
                                            variant="outlined"
                                            error={errors?.short_name || ""}
                                            helperText={errors?.short_name?.message || ""}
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
                                                setValue("status", item);
                                            }}
                                            value={value}
                                            options={status_options}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Status"
                                                    error={errors?.status || ""}
                                                    helperText={errors?.status?.id?.message || ""}
                                                />
                                            )}
                                        />
                                    )}
                                />
                            </div>
                        </div>
                }
            />
        </form>
    )
}

export default UnitsForm