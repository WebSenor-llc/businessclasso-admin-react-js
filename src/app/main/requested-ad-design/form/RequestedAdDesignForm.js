import FuseLoading from "@fuse/core/FuseLoading"
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { yupResolver } from "@hookform/resolvers/yup"
import { Autocomplete, Box, Button, TextField, Typography, lighten } from "@mui/material"
import { useEffect, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader"
import apiService from "src/app/services/apiService/apiService"
import { schema } from "./schema"
import store from "app/store/index"
import { showMessage } from "app/store/fuse/messageSlice"
import FuseSvgIcon from "@fuse/core/FuseSvgIcon"
import SingleBannerPreview from "src/app/common/single-banner-preview/SingleBannerPreview"

const status_options = [
    { id: 'Accept', label: 'Accept' },
    { id: 'Cancel', label: 'Cancel' },
]

function RequestedAdDesignForm() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [banners, setBanners] = useState([])
    const [loading, setLoading] = useState(false)
    const [showPreview, setShowPreview] = useState(false)
    const [previewData, setPreviewData] = useState(null)
    const [noDataFound, setNoDataFound] = useState(false)
    const [sampleBanners, setSampleBanners] = useState([])
    const { handleSubmit, setValue, control, watch, formState: { errors } }
        = useForm({
            mode: 'onChange',
            defaultValues: {
                banners: [],
                sampleBanners: [],
                isInProcess: false,
                ad_type: { id: "", label: "" },
                status: { id: "", label: "" },
            },
            resolver: yupResolver(schema)
        })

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
                setValue("remark", res?.data?.remark)
                setValue("final_cost", res?.data?.final_cost)
                setValue("ad_type", { id: res?.data?.ad_type, label: res?.data?.ad_type })
                setValue("status", { id: res?.data?.status || "", label: res?.data?.status || "" })
                if (res?.data?.status == 'Inprocess') {
                    setValue("isInProcess", true)
                }
            }
        })
            .catch(error => console.log(error))
            .finally(() => setLoading(false))
    }

    useEffect(() => {
        getAdDesignDetails()
    }, [])

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            if (watch("ad_type")?.id == 'Video') {
                setSampleBanners([e.target.files[0]])
                setValue("sampleBanners", [e.target.files[0]])
            } else {
                const temp = [...sampleBanners]
                temp.push(e.target.files[0])
                setSampleBanners(temp)
                setValue("sampleBanners", temp)
            }
        }
    }

    const handleRemoveBanners = (index) => {
        const updated = sampleBanners.filter((item, key) => index != key && item)
        setValue("sampleBanners", updated)
        setSampleBanners(updated)
    }

    const onSubmit = (data) => {
        setLoading(true)
        const _form = new FormData()
        _form.append('id', id)
        _form.append('final_cost', data?.final_cost)
        if (data?.isInProcess) {
            _form.append('status', "Upload")
        } else {
            _form.append('status', data?.status?.id)
        }

        if (sampleBanners?.length) {
            _form.append("file", sampleBanners[0])
            // sampleBanners?.map((item, index) => {
            //     _form.append(`file[${index}]`, item)
            // })
        }

        apiService.updateRequestedAd(_form).then(res => {
            if (res?.code == 200) {
                store.dispatch(
                    showMessage({ message: res?.message, variant: 'success' })
                )
                navigate('/apps/requested-ad-design/list')
            }
        })
            .catch(error => console.log(error))
            .finally(() => setLoading(false))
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
                        title={"Requested Ad Design"}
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
                                            disabled
                                            value={value}
                                            options={[]}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Ad Type"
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
                                            label="Budget (Optional)"
                                            type="number"
                                            variant="outlined"
                                            disabled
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
                                        label="Budget (Optional)"
                                        type="text"
                                        variant="outlined"
                                        disabled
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
                                                        className="h-[250px] w-[250px] rounded-md ml-4"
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
                                            disabled={watch("isInProcess") ? true : false}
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

                                <Controller
                                    name="final_cost"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            className="mx-4 mt-8 mb-16 w-full"
                                            label="Final Cost"
                                            type="number"
                                            variant="outlined"
                                            disabled={watch("isInProcess") ? true : false}
                                            error={errors?.final_cost || ""}
                                            helperText={errors?.final_cost?.message || ""}
                                        />
                                    )}
                                />
                            </div>

                            {watch("isInProcess") && (
                                <>
                                    <Typography className="mx-4 font-medium">Upload your sample here.</Typography>
                                    <div className="mt-10">
                                        <Box
                                            sx={{
                                                backgroundColor: (theme) =>
                                                    theme.palette.mode === "light"
                                                        ? lighten(theme.palette.background.default, 0.4)
                                                        : lighten(theme.palette.background.default, 0.02),
                                            }}
                                            component="label"
                                            htmlFor="button-file"
                                            className="productImageUpload flex items-center justify-center relative 
                                    min-w-128 w-128 h-128 rounded-16 mx-12 mb-24 overflow-hidden cursor-pointer 
                                    shadow hover:shadow-lg"
                                        >
                                            <input
                                                accept={
                                                    watch("ad_type")?.id !== "Video"
                                                        ? "image/*"
                                                        : "video/mp4,video/x-m4v,video/*"
                                                }
                                                className="hidden"
                                                id="button-file"
                                                type="file"
                                                onChange={handleFileChange}
                                            />
                                            <FuseSvgIcon size={32} color="action">
                                                heroicons-outline:upload
                                            </FuseSvgIcon>
                                        </Box>
                                    </div>
                                    <div className="flex items-center gap-10 flex-wrap">
                                        {sampleBanners?.length > 0 &&
                                            sampleBanners?.map((item, index) => {
                                                return (
                                                    <div key={index} className="relative">
                                                        {watch("ad_type")?.id == "Video" ? (
                                                            <video
                                                                src={
                                                                    item?.banner_id
                                                                        ? item?.url
                                                                        : URL.createObjectURL(item)
                                                                }
                                                                controls={false}
                                                                className="h-[250px] rounded-md ml-4"
                                                            ></video>
                                                        ) : (
                                                            <img
                                                                src={
                                                                    item?.banner_id
                                                                        ? item?.url
                                                                        : URL.createObjectURL(item)
                                                                }
                                                                className="h-[250px] w-[250px] rounded-md ml-4"
                                                            />
                                                        )}

                                                        <Button
                                                            color="secondary"
                                                            onClick={() => handleRemoveBanners(index)}
                                                        >
                                                            Remove
                                                        </Button>
                                                    </div>
                                                );
                                            })}
                                    </div>
                                </>
                            )}

                            {errors?.sampleBanners?.message && sampleBanners?.length == 0 && (
                                <Typography className="text-red-600 text-sm">
                                    {errors?.sampleBanners?.message}
                                </Typography>
                            )}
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