import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { TextField, Autocomplete } from "@mui/material"
import { yupResolver } from "@hookform/resolvers/yup";
import apiService from "src/app/services/apiService/apiService";
import { schema, defaultValues } from "./options";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import dayjs from "dayjs";
import { showMessage } from "app/store/fuse/messageSlice";
import { useTranslation } from "react-i18next";

const liabilityTypeOptions = [
    { id: 'current_liabilities', label: 'Current liabilities' },
    { id: 'non_current_liabilities', label: 'Non-current liabilities' },
]

const nonCurrentLiabilityOptions = [
    { id: 'current_liabilities', label: 'Long-term borrowings' },
    // { id: 'deferred_tax_liabilities_net', label: 'Deferred tax liabilities (Net)' },
    { id: 'other_long_term_liabilities', label: 'Other long term liabilities' },
]

const currentLiabilityOptions = [
    { id: 'short_term_borrowings', label: 'Short-term borrowings' },
    // { id: 'trade_payables', label: 'Trade payables' },
    { id: 'other_current_liabilities', label: 'Other current liabilities' },
]

function LiabilityManagementForm() {
    const { t } = useTranslation("liability")
    const navigate = useNavigate();
    const { user } = store.getState()
    const [loading, setLoading] = useState(false);
    const [liabilityTypes, setLiabilityTypes] = useState([])
    const { handleSubmit, control, setValue, watch, clearErrors, formState: { errors } }
        = useForm({ mode: 'onChange', defaultValues, resolver: yupResolver(schema) })

    function getMetaCategoryData() {
        setLoading(true)
        apiService.getMetaCategory('liabilities').then(res => {
            if (res?.code == 200) {
                const temp = []
                res?.data?.data?.[0]?.childrens?.map(item => {
                    temp.push({ id: item?.id, label: item?.name })
                })
                setLiabilityTypes(temp)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        getMetaCategoryData()
    }, [])

    function onSubmit(data) {
        setLoading(true)
        const _payload = new FormData()
        _payload.append("store_id", user?.data?.selected_store?.id)
        _payload.append("liability_type", data?.liability_type?.id)
        _payload.append("liability_sub_type", data?.liability_sub_type?.id)
        _payload.append("date", dayjs(data?.date).format("YYYY-MM-DD"))
        _payload.append("type", data?.type?.label)
        _payload.append("note", data?.title)
        _payload.append("amount", data?.amount)
        _payload.append("ledger_types", data?.ledger_type?.id)
        apiService.createLiability(_payload).then(res => {
            if (res?.code == 200) {
                navigate('/apps/liability-management/list')
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <FusePageCarded
                header={
                    <CommonFormHeader
                        navigateBack={() => navigate(-1)}
                        title={t("LIABILITY")}
                        disabled={loading}
                    />
                }
                content={
                    loading ? <FuseLoading /> : (
                        <div className="p-16 sm:p-24 min-h-[80vh]">
                            <div className="grid md:grid-cols-3 gap-20">
                                <Controller
                                    name="ledger_type"
                                    defaultValue=""
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <Autocomplete
                                            className="mx-4 mt-8 mb-16"
                                            onChange={(event, item) => {
                                                onChange(item);
                                            }}
                                            value={value}
                                            options={[{ id: 'Cash', label: "Cash" }, { id: "Bank", label: "Bank" }]}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label={t("SELECTLEDGERTYPE")}
                                                    error={errors?.ledger_type?.id?.message || ""}
                                                    helperText={errors?.ledger_type?.id?.message || ""}
                                                />
                                            )}
                                        />
                                    )}
                                />

                                <Controller
                                    name="liability_type"
                                    defaultValue=""
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <Autocomplete
                                            className="mx-4 mt-8 mb-16"
                                            onChange={(event, item) => {
                                                onChange(item || "");
                                                setValue("liability_sub_type", { id: '', label: '' })
                                            }}
                                            value={value}
                                            options={liabilityTypeOptions}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label={t("SELECTLIABILITYTYPE")}
                                                    error={errors?.liability_type?.id?.message || ""}
                                                    helperText={errors?.liability_type?.id?.message || ""}
                                                />
                                            )}
                                        />
                                    )}
                                />

                                <Controller
                                    name="liability_sub_type"
                                    defaultValue=""
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <Autocomplete
                                            className="mx-4 mt-8 mb-16"
                                            onChange={(event, item) => {
                                                onChange(item || "");
                                            }}
                                            value={value}
                                            options={watch("liability_type")?.id == 'current_liabilities' ? currentLiabilityOptions : nonCurrentLiabilityOptions}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label={t("SELECTLIABILITYSUBTYPE")}
                                                    error={errors?.liability_sub_type?.id?.message || ""}
                                                    helperText={errors?.liability_sub_type?.id?.message || ""}
                                                />
                                            )}
                                        />
                                    )}
                                />

                                <Controller
                                    name="type"
                                    defaultValue=""
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <Autocomplete
                                            className="mx-4 mt-8 mb-16"
                                            freeSolo
                                            value={value}
                                            options={liabilityTypes}
                                            onChange={(event, item) => onChange(item)}
                                            onInputChange={(ev, newValue) => {
                                                setValue("type", { id: newValue, label: newValue })
                                            }}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label={t("SELECTLIABILITYNAME")}
                                                    error={errors?.type?.id?.message || ""}
                                                    helperText={errors?.type?.id?.message || ""}
                                                />
                                            )}
                                        />
                                    )}
                                />

                                <Controller
                                    name="title"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            type="text"
                                            label={t("TITLE")}
                                            className="mx-4 mt-8 mb-16"
                                            variant="outlined"
                                            error={errors?.title?.message || ""}
                                            helperText={errors?.title?.message || ""}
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
                            </div>
                        </div>
                    )
                }
            />
        </form >
    )
}

export default LiabilityManagementForm