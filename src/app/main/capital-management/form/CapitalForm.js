import { yupResolver } from "@hookform/resolvers/yup"
import store from "app/store/index"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useForm, Controller } from "react-hook-form"
import { defaultValues, schema, ledger_types } from "./options"
import FusePageCarded from "@fuse/core/FusePageCarded"
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader"
import FuseLoading from "@fuse/core/FuseLoading"
import { TextField, Autocomplete } from "@mui/material"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import dayjs from "dayjs";
import apiService from "src/app/services/apiService/apiService"
import { showMessage } from "app/store/fuse/messageSlice"
import { useTranslation } from "react-i18next"

function CapitalForm() {
    const { t } = useTranslation("capital")
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setloading] = useState(false)
    const { handleSubmit, control, formState: { errors } } = useForm({
        mode: 'onChange',
        resolver: yupResolver(schema),
        defaultValues,
    })

    function onSubmit(submitted) {
        setloading(true)
        const _payload = new FormData()
        _payload.append('store_id', user?.data?.selected_store?.id)
        _payload.append("amount", submitted?.amount)
        _payload.append("ledger_types", submitted?.ledger_types?.id)
        _payload.append("date", dayjs(submitted?.date).format("YYYY-MM-DD"))
        if (submitted?.note) {
            _payload.append("note", submitted?.note)
        }
        apiService.createCapital(_payload).then(res => {
            if (res?.code == 200) {
                navigate("/apps/capital-management/list")
                store.dispatch(showMessage({ message: res?.message, variant: "success" }))
            }
        }).catch(err => console.log(err)).finally(() => setloading(false))
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <FusePageCarded
                header={
                    <CommonFormHeader
                        navigateBack={() => navigate(-1)}
                        title={t("CAPITAL")}
                        disabled={loading}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 min-h-[80vh]">
                            <div className="grid md:grid-cols-3 gap-20">
                                <Controller
                                    name="ledger_types"
                                    defaultValue=""
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <Autocomplete
                                            className="mx-4 mt-8 mb-16"
                                            onChange={(event, item) => {
                                                onChange(item)
                                            }}
                                            value={value}
                                            options={ledger_types}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label={t("SELECTLEDGERTYPE")}
                                                    error={errors?.ledger_types?.id?.message || ""}
                                                    helperText={errors?.ledger_types?.id?.message || ""}
                                                />
                                            )}
                                        />
                                    )}
                                />
                                <Controller
                                    name={"amount"}
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            className="mx-4 mt-8 mb-16"
                                            label={t("ENTERAMOUNT")}
                                            type="number"
                                            variant="outlined"
                                            error={errors?.amount || ""}
                                            helperText={errors?.amount?.message || ""}
                                        />
                                    )}
                                />
                                <Controller
                                    name="date"
                                    control={control}
                                    defaultValue=""
                                    render={({ field }) => (
                                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                                            <DemoContainer components={["DatePicker", "DatePicker"]}>
                                                <DatePicker
                                                    className="w-full"
                                                    {...field}
                                                    format="DD-MM-YYYY"
                                                    label={t("DATE")}
                                                    slotProps={{
                                                        textField: {
                                                            helperText: errors?.date?.message || "",
                                                            error: errors?.date?.message || "",
                                                        },
                                                    }}
                                                />
                                            </DemoContainer>
                                        </LocalizationProvider>
                                    )}
                                />
                                <Controller
                                    name={"note"}
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            className="mx-4 mt-8 mb-16"
                                            label={t("NOTE")}
                                            type="text"
                                            variant="outlined"
                                            error={errors?.note || ""}
                                            helperText={errors?.note?.message || ""}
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

export default CapitalForm