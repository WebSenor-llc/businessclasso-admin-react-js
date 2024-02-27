import FuseLoading from "@fuse/core/FuseLoading"
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { yupResolver } from "@hookform/resolvers/yup"
import { Autocomplete, TextField } from "@mui/material"
import { useEffect, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader"
import apiService from "src/app/services/apiService/apiService"
import { schema } from "./schema"
import store from "app/store/index"
import { showMessage } from "app/store/fuse/messageSlice"
import SingleBannerPreview from "src/app/common/single-banner-preview/SingleBannerPreview"
import UploadSample from "./UploadSample"
import UploadFinalBanner from "./UploadFinalBanner"
import { useTranslation } from "react-i18next"

const status_options = [
    { id: 'Accept', label: 'Accept' },
    { id: 'Cancel', label: 'Cancel' },
]

function RequestedAdDesignForm() {
    const { t } = useTranslation("requested-ad-design")
    const { id } = useParams()
    const [status, setStatus] = useState('');
    const navigate = useNavigate()
    const [banners, setBanners] = useState([])
    const [loading, setLoading] = useState(false)
    const [showPreview, setShowPreview] = useState(false)
    const [previewData, setPreviewData] = useState(null)
    const [noDataFound, setNoDataFound] = useState(false)
    const [finalBanners, setFinalBanners] = useState([])
    const [sampleBanners, setSampleBanners] = useState([])
    const { handleSubmit, setValue, control, watch, formState: { errors } }
        = useForm({
            mode: 'onChange',
            defaultValues: {
                banners: [],
                sampleBanners: [],
                finalBanners: [],
                isUploadSample: false,
                isFinalSample: false,
                ad_type: { id: "", label: "" },
                status: { id: "", label: "" },
            },
            resolver: yupResolver(schema)
        })

    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };

    const getAdDesignDetails = () => {
        setLoading(true)
        apiService.getRequestedAdDesignById(id).then(res => {
            if (res?.code == 200) {
                if (!res?.data) {
                    setNoDataFound(true)
                }
                const temp = []
                res?.data?.file?.map(item => temp.push(item?.image_src))
                setValue("banners", temp)
                setBanners(temp)
                setValue("budget", res?.data?.budget)
                setStatus(res?.data?.status)
                setValue("status", { id: res?.data?.status, label: res?.data?.status })
                setValue("remark", res?.data?.remark)
                setValue("final_cost", res?.data?.final_cost)
                setValue("ad_type", { id: res?.data?.ad_type, label: res?.data?.ad_type })
                if (res?.data?.status == 'Inprocess' || res?.data?.status == 'Design_Rejected') {
                    setValue("isUploadSample", true)
                }
                if (res?.data?.status == 'Complete_Payment') {
                    setValue("isFinalSample", true)
                }
            }
        })
            .catch(error => console.log(error))
            .finally(() => setLoading(false))
    }

    useEffect(() => {
        getAdDesignDetails()
    }, [])

    const onSubmit = (data) => {
        setLoading(true)
        const _form = new FormData()
        _form.append('id', id)
        _form.append('final_cost', data?.final_cost)
        if (data?.isUploadSample) {
            _form.append('status', "Upload")
        } else if (data?.isFinalSample) {
            _form.append('status', "Final_Design_Uploaded")
        } else {
            _form.append('status', data?.status?.id)
        }
        if (sampleBanners?.length) {
            sampleBanners?.map((item, index) => {
                _form.append(`file[${index}]`, item)
            })
        }
        if (finalBanners?.length) {
            finalBanners?.map((item, index) => {
                _form.append(`file[${index}]`, item)
            })
        }
        if (data?.status?.id === 'Cancel') {
            _form.delete('final_cost');
        }
        apiService.updateRequestedAd(_form).then(res => {
            if (res?.code == 200) {
                store.dispatch(
                    showMessage({ message: res?.message, variant: 'success' })
                )
                navigate('/apps/requested-ad-design/list')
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
                        redirectUrl={"/apps/requested-ad-design/list"}
                        title={t("REQUESTEDADDESIGN")}
                        id={id}
                        loading={loading}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 min-h-[60vh] max-w-3xl">
                            <div className="grid lg:grid-cols-2 gap-10">
                                <Controller
                                    name="ad_type"
                                    defaultValue=""
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <Autocomplete
                                            className="mx-4 mt-8 mb-16"
                                            onChange={(event, item) => {
                                                onChange(item);
                                            }}
                                            readOnly
                                            value={value}
                                            options={[]}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label={t("ADTYPE")}
                                                    error={errors?.ad_type?.id || ""}
                                                    helperText={errors?.ad_type?.id?.message || ""}
                                                />
                                            )}
                                        />
                                    )}
                                />

                                <Controller
                                    name="budget"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            className="mx-4 mt-8 mb-16"
                                            label={t("BUDGET")}
                                            type="number"
                                            variant="outlined"
                                            InputProps={{
                                                readOnly: true,
                                                inputProps: {
                                                    min: 0,
                                                    inputMode: 'numeric',
                                                },
                                                onKeyPress: handleKeyPress,
                                            }}
                                            error={errors?.budget || ""}
                                            helperText={errors?.budget?.message || ""}
                                        />
                                    )}
                                />
                            </div>

                            <Controller
                                name="remark"
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        className="mx-4 mt-8 mb-16 w-full"
                                        label={t("DESCRIPTION")}
                                        type="text"
                                        variant="outlined"
                                        InputProps={{
                                            readOnly: true
                                        }}
                                        error={errors?.remark || ""}
                                        helperText={errors?.remark?.message || ""}
                                    />
                                )}
                            />

                            <div className="flex gap-10 mt-10">
                                {banners?.length > 0 &&
                                    banners?.map((item, index) => {
                                        return (
                                            <div
                                                key={index}
                                                className="relative cursor-pointer"
                                                onClick={() => {
                                                    setShowPreview(true)
                                                    setPreviewData({ type: watch("ad_type.id"), url: item })
                                                }}
                                            >
                                                {watch("ad_type")?.id == "Video" ? (
                                                    <video
                                                        src={item}
                                                        controls={false}
                                                        className="h-[250px] rounded-md ml-4"
                                                    ></video>
                                                ) : (
                                                    <img
                                                        src={item}
                                                        className="h-[250px] w-[250px] rounded-md ml-4"
                                                    />
                                                )}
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
                                            options={status_options}
                                            readOnly={
                                                watch("isUploadSample") || watch("isFinalSample") ? true : false
                                            }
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
                                                InputProps={{
                                                    readOnly: status === 'Accept' ? true : watch("isUploadSample") || watch("isFinalSample") ? true : false,
                                                    inputProps: {
                                                        min: 0,
                                                        inputMode: 'numeric',
                                                    },
                                                    onKeyPress: handleKeyPress,
                                                }}
                                                type="number"
                                                variant="outlined"
                                                error={errors?.final_cost || ""}
                                                helperText={errors?.final_cost?.message || ""}
                                            />
                                        )}
                                    />
                                )}
                            </div>

                            <UploadSample
                                t={t}
                                sampleBanners={sampleBanners}
                                setSampleBanners={setSampleBanners}
                                setValue={setValue}
                                watch={watch}
                                errors={errors}
                            />

                            <UploadFinalBanner
                                t={t}
                                finalBanners={finalBanners}
                                setFinalBanners={setFinalBanners}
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

export default RequestedAdDesignForm