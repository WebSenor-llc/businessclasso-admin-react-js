import FuseLoading from "@fuse/core/FuseLoading"
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { Autocomplete, TextField } from "@mui/material"
import { showMessage } from "app/store/fuse/messageSlice"
import store from "app/store/index"
import { useState, useEffect } from "react"
import { Controller, useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader"
import SingleBannerPreview from "src/app/common/single-banner-preview/SingleBannerPreview"
import apiService from "src/app/services/apiService/apiService"
import UploadSample from "./UploadSample"
import { yupResolver } from "@hookform/resolvers/yup"
import { PrintingRequestSchema } from "./schema"
import UploadFinalSample from "./UploadFinalSample"
import { useTranslation } from "react-i18next"

const status_options = [
    { id: 'Accept', label: 'Accept' },
    { id: 'Cancel', label: 'Cancel' },
]

function PrintingRequestForm() {
    const { t } = useTranslation("manage-printing")
    const navigate = useNavigate()
    const { request_id } = useParams()
    const [images, setImages] = useState([])
    const [samples, setSamples] = useState([])
    const [finalSamples, setFinalSamples] = useState([])
    const [loading, setLoading] = useState(false)
    const [statusField, setStatus] = useState('');
    const [showPreview, setShowPreview] = useState(false)
    const [previewData, setPreviewData] = useState(null)
    const [noDataFound, setNoDataFound] = useState(false)
    const { handleSubmit, setValue, control, watch, formState: { errors } }
        = useForm({
            mode: 'onChange',
            defaultValues: {
                status: { id: '', label: '' },
                samples: [],
                finalSamples: [],
                isUploadSample: false,
                isFinalSample: false,
                isCancelled: false
            },
            resolver: yupResolver(PrintingRequestSchema)
        })

    const getPrintingRequestDetails = () => {
        setLoading(true)
        apiService.getPrintingRequestById(request_id).then(res => {
            if (res?.code == 200) {
                if (!res?.data) {
                    setNoDataFound(true)
                }
                setStatus(res?.data?.status)
                setValue("master_printing", { id: res?.data?.master_printing?.id, label: res?.data?.master_printing?.title })
                setValue("feature", res?.data?.feature)
                setValue("product_quality", res?.data?.product_quality)
                setValue("material_quality", res?.data?.material_quality)
                setValue("size", res?.data?.size)
                setValue("quantity", res?.data?.quantity)
                setValue("price", res?.data?.price)
                setValue("description", res?.data?.description)
                setValue("priting_color", { id: res?.data?.printing_color, label: res?.data?.printing_color })
                // setValue("status", { id: res?.data?.status || "", label: res?.data?.status || "" })
                setValue("final_cost", res?.data?.final_cost)
                if (res?.data?.status == 'Inprocess' || res?.data?.status == 'Design_Rejected') {
                    setValue("isUploadSample", true)
                }
                if (res?.data?.status == 'Complete_Payment') {
                    setValue("isFinalSample", true)
                }
                if (res?.data?.status == 'Cancel') {
                    setValue("isCancelled", true)
                }
                const temp = []
                res?.data?.images?.map(item => temp.push(item?.image_src))
                setImages(temp)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        getPrintingRequestDetails()
    }, [])

    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };

    const onSubmit = (data) => {
        setLoading(true)
        const _payload = new FormData()
        _payload.append('id', request_id)
        _payload.append('final_cost', data?.final_cost)
        if (data?.isUploadSample) {
            _payload.append('status', "Upload")
        } else if (data?.isFinalSample) {
            _payload.append('status', "Final_Design_Uploaded")
        } else {
            _payload.append('status', data?.status?.id)
        }

        if (samples?.length) {
            samples?.map((item, index) => {
                _payload.append(`file[${index}]`, item)
            })
        }

        if (finalSamples?.length) {
            finalSamples?.map((item, index) => {
                _payload.append(`file[${index}]`, item)
            })
        }

        if (data?.status?.id === 'Cancel') {
            _payload.delete('final_cost');
        }
        apiService.updatePrintingRequest(_payload).then(res => {
            if (res?.code == 200) {
                navigate('/apps/manage-printing/requests/list')
                store.dispatch(
                    showMessage({ message: res?.message, variant: 'success' })
                )
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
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
                        redirectUrl={"/apps/manage-printing/requests/list"}
                        title={t("PRINTINGREQUESTS")}
                        id={request_id}
                        loading={loading}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 min-h-[60vh] max-w-3xl">
                            <Controller
                                name="master_printing"
                                defaultValue=""
                                control={control}
                                render={({ field: { onChange, value } }) => (
                                    <Autocomplete
                                        className="mx-4 mt-8 mb-16"
                                        onChange={(event, item) => {
                                            onChange(item);
                                        }}
                                        disabled
                                        value={value}
                                        options={[]}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label={t("PRINTTYPE")}
                                                error={errors?.master_printing?.id || ""}
                                                helperText={errors?.master_printing?.id?.message || ""}
                                            />
                                        )}
                                    />
                                )}
                            />

                            <div className="grid lg:grid-cols-2 gap-10">
                                <Controller
                                    name="feature"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label={t("FEATURE")}
                                            disabled
                                            error={errors?.feature || ""}
                                            helperText={errors?.feature?.message || ""}
                                        />
                                    )}
                                />

                                <Controller
                                    name="product_quality"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label={t("PRODUCTQUALITY")}
                                            disabled
                                            error={errors?.product_quality || ""}
                                            helperText={errors?.product_quality?.message || ""}
                                        />
                                    )}
                                />

                                <Controller
                                    name="material_quality"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label={t("MATERIALQUALITY")}
                                            disabled
                                            error={errors?.material_quality || ""}
                                            helperText={errors?.material_quality?.message || ""}
                                        />
                                    )}
                                />

                                <Controller
                                    name="size"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label={t("SIZE")}
                                            disabled
                                            error={errors?.size || ""}
                                            helperText={errors?.size?.message || ""}
                                        />
                                    )}
                                />

                                <Controller
                                    name="price"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label={t("PRICE")}
                                            disabled
                                            error={errors?.price || ""}
                                            helperText={errors?.price?.message || ""}
                                        />
                                    )}
                                />

                                <Controller
                                    name="quantity"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label={t("QUANTITY")}
                                            disabled
                                            error={errors?.quantity || ""}
                                            helperText={errors?.quantity?.message || ""}
                                        />
                                    )}
                                />

                                <Controller
                                    name="priting_color"
                                    defaultValue=""
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <Autocomplete
                                            className="mx-4 mt-8 mb-16"
                                            onChange={(event, item) => {
                                                onChange(item);
                                            }}
                                            value={value}
                                            options={[]}
                                            disabled
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label={t("PRINTINGCOLOR")}
                                                    error={errors?.priting_color?.id || ""}
                                                    helperText={errors?.priting_color?.id?.message || ""}
                                                />
                                            )}
                                        />
                                    )}
                                />

                                {watch("description") && (
                                    <Controller
                                        name="description"
                                        defaultValue=""
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label={t("DESCRIPTION")}
                                                disabled
                                                error={errors?.description || ""}
                                                helperText={errors?.description?.message || ""}
                                            />
                                        )}
                                    />
                                )}
                            </div>

                            <div className="flex gap-10 mt-10">
                                {images?.length > 0 &&
                                    images?.map((item, index) => {
                                        return (
                                            <div
                                                key={index}
                                                className="relative cursor-pointer"
                                                onClick={() => {
                                                    setShowPreview(true)
                                                    setPreviewData({ type: 'Image', url: item })
                                                }}
                                            >
                                                <img
                                                    src={item}
                                                    className="h-[250px] w-[250px] rounded-md ml-4"
                                                />
                                            </div>
                                        );
                                    })}
                            </div>

                            <div className="grid lg:grid-cols-2 gap-10 mt-10">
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
                                            options={
                                                watch("status.id") == 'Final_Design_Uploaded'
                                                    ? [{ id: 'Dispatched', label: "Dispatched" }]
                                                    : watch("status.id") == 'Dispatched'
                                                        ? [{ id: 'Delivered', label: "Delivered" }]
                                                        : status_options
                                            }
                                            disabled={watch("isUploadSample") || watch("isFinalSample") || watch("isCancelled") ? true : false}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label={t("STATUS")}
                                                    error={errors?.status?.id || ""}
                                                    helperText={errors?.status?.id?.message || ""}
                                                />
                                            )}
                                        />
                                    )}
                                />

                                {watch("status")?.id != 'Cancel' && (
                                    <Controller
                                        name="final_cost"
                                        defaultValue=""
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                className="mx-4 mt-8 mb-16 w-full"
                                                label={t("FINALCOST")}
                                                type="number"
                                                InputProps={{
                                                    inputProps: {
                                                        min: 0,
                                                        inputMode: 'numeric',
                                                    },
                                                    onKeyPress: handleKeyPress,
                                                }}
                                                variant="outlined"
                                                disabled={statusField === 'Accept' ? true : (watch("isUploadSample") || watch("isFinalSample") || watch("status.id") == 'Final_Design_Uploaded' || watch("status.id") == 'Dispatched' || watch("status.id") == 'Delivered' || watch("isCancelled")) ? true : false}
                                                error={errors?.final_cost || ""}
                                                helperText={errors?.final_cost?.message || ""}
                                            />
                                        )}
                                    />
                                )}
                            </div>

                            <UploadSample
                                t={t}
                                samples={samples}
                                setSamples={setSamples}
                                setValue={setValue}
                                watch={watch}
                                errors={errors}
                            />

                            <UploadFinalSample
                                t={t}
                                finalSamples={finalSamples}
                                setFinalSamples={setFinalSamples}
                                setValue={setValue}
                                watch={watch}
                                errors={errors}
                            />
                        </div>
                    )
                }
            />

            {showPreview && (
                <SingleBannerPreview
                    show={showPreview}
                    setShow={setShowPreview}
                    data={previewData}
                />
            )}
        </form>
    )
}

export default PrintingRequestForm