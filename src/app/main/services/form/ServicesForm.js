import { yupResolver } from "@hookform/resolvers/yup"
import store from "app/store/index"
import { useEffect, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"
import { schema, defaultValues, } from "./options"
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound"
import FusePageCarded from "@fuse/core/FusePageCarded"
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader"
import { showMessage } from "app/store/fuse/messageSlice"
import { Box, Typography, FormHelperText, TextField, Autocomplete, Button } from "@mui/material"
import { lighten } from "@mui/system"
import FuseSvgIcon from "@fuse/core/FuseSvgIcon"
import apiService from "src/app/services/apiService/apiService"
import FuseCreateButton from "src/app/common/common-create-button/FuseCreateButton"
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination"
import FuseInformation from "src/app/common/information/FuseInformation"

function ServicesForm() {
    const navigate = useNavigate()
    const { user } = store.getState()
    const { service_id } = useParams();
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false);
    const [images, setImages] = useState([]);
    const [isImageDeleting, setIsImageDeleting] = useState(false)
    const { handleSubmit, control, setValue, formState: { errors } } =
        useForm({ mode: 'onChange', defaultValues, resolver: yupResolver(schema) })

    useEffect(() => {
        if (service_id) {
            getServiceData()
        }
    }, [])

    function getServiceData() {
        setLoading(true)
        apiService.getProductById(service_id).then(res => {
            if (res?.code == 200) {
                if (!res?.data) {
                    setNoDataFound(true)
                } else {
                    const temp = []
                    res?.data?.images?.map(item => {
                        temp.push({ url: item?.image_src, primary_key: item?.id })
                    })
                    setImages(temp)
                    setValue("images", temp)
                    setValue("name", res?.data?.name)
                    setValue("hsn_code", res?.data?.hsn_code || "")
                    setValue("short_name", res?.data?.short_name)
                    setValue("category_id", { id: res?.data?.category?.id||"", label: res?.data?.category?.name ||""})
                }
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            const file = e.target.files[0]
            const temp = [...images]
            if (images.length < 5) {
                temp.push({ url: file, primary_key: '' })
                setImages(temp)
                setValue("images", temp)
            } else {
                store.dispatch(
                    showMessage({ message: "You can upload maximum 5 images of service", variant: 'error' })
                )
            }
        }
    };

    const handleRemoveImage = (item, index) => {
        if (!item?.primary_key) {
            const updated = images?.filter((element, key) => index != key && element)
            setImages(updated)
        } else {
            setIsImageDeleting(true)
            apiService.deleteProductImage(item?.primary_key).then(res => {
                if (res?.code == 200) {
                    const updated = images?.filter((element, key) => index != key && element)
                    setImages(updated)
                    store.dispatch(
                        showMessage({ message: res?.message, variant: 'success' })
                    )
                }
            }).catch(error => console.log(error)).finally(() => setIsImageDeleting(false))
        }
    }

    function onSubmit(data) {
        setLoading(true)
        const _payload = new FormData()
        images?.map((image, index) => {
            if (!image?.primary_key) {
                _payload.append(`image[${index}]`, image?.url)
            }
        })
        _payload.append('store_id', user?.data?.selected_store?.id)
        _payload.append("type", "Service")
        _payload.append("status", "Active")
        for (const key in data) {
            if (key != 'images') {
                if (key == 'category_id') {
                    _payload.append(key, data?.[key]?.id)
                } else {
                    _payload.append(key, data?.[key])
                }
            }
        }
        if (!service_id) {
            apiService.createProduct(_payload).then(res => {
                if (res?.code == 200) {
                    navigate(-1)
                    store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
                }
            }).catch(error => console.log(error)).finally(() => setLoading(false))
        } else {
            _payload.append("_method", "PUT");
            apiService.updateProduct(service_id, _payload).then((res) => {
                if (res?.code == 200) {
                    navigate(-1)
                    store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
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
                        title={"Service"}
                        disabled={loading}
                        id={service_id}
                    />
                }
                content={
                    <div className="p-16 sm:p-24">
                        {images?.length == 0 && (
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
                                min-w-128 w-128 h-128 rounded-16 mx-12 overflow-hidden cursor-pointer 
                                shadow hover:shadow-lg"
                            >
                                <input
                                    accept={"image/*"}
                                    className="hidden"
                                    id="button-file"
                                    type="file"
                                    onChange={handleFileChange}
                                />

                                <FuseSvgIcon size={32} color="action">
                                    heroicons-outline:upload
                                </FuseSvgIcon>
                            </Box>
                        )}

                        <div className="flex items-center gap-10 flex-wrap">
                            {images?.map((item, index) => (
                                <div key={index}>
                                    <img
                                        src={item?.primary_key ? item?.url : URL.createObjectURL(item?.url)}
                                        className="h-[160px] w-[160px] object-cover rounded-md ml-4"
                                    />

                                    <Button
                                        color="secondary"
                                        disabled={isImageDeleting}
                                        onClick={() => handleRemoveImage(item, index)}
                                    >
                                        Remove
                                    </Button>
                                </div>
                            ))}

                            {images?.length > 0 && images?.length < 5 && (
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
                                    rounded-16 overflow-hidden cursor-pointer shadow hover:shadow-lg"
                                >
                                    <input
                                        accept="image/*"
                                        className="hidden"
                                        id="button-file"
                                        type="file"
                                        onChange={handleFileChange}
                                    />

                                    <Typography className="p-10 font-medium">
                                        + Add
                                    </Typography>
                                </Box>
                            )}
                        </div>
                        {images?.length == 0 && errors?.images && (
                            <FormHelperText className="text-red-600"> {errors?.images?.message} </FormHelperText>
                        )}

                        <div className="mt-10">
                            <FuseInformation content={"You can upload upto 5 images of service."} />
                        </div>

                        <div className="grid gap-10 lg:grid-cols-3 mt-10">
                            <div className="mx-4 mt-8 mb-16">
                                <Controller
                                    name="category_id"
                                    defaultValue={""}
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <DropdownPagination
                                            label={"Category"}
                                            onChange={(event, newValue) => {
                                                onChange(newValue);
                                            }}
                                            value={value}
                                            resource="category"
                                            serviceCategory
                                            errors={errors?.category_id?.id?.message || ""}
                                            helperText={errors?.category_id?.id?.message || ""}
                                        />
                                    )}
                                />
                                <FuseCreateButton title={"Create Category"} url={"/apps/service-category/form"} />
                            </div>

                            <Controller
                                name="name"
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        className="mx-4 mt-8 mb-16"
                                        label="Service Name"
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
                                        label="Additional Service Information (Optional)"
                                        type="text"
                                        variant="outlined"
                                        error={errors?.short_name || ""}
                                        helperText={errors?.short_name?.message || ""}
                                    />
                                )}
                            />

                            <Controller
                                name="hsn_code"
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        className="mx-4 mt-8 mb-16"
                                        label="SAC Code (Optional)"
                                        type="text"
                                        variant="outlined"
                                        error={errors?.hsn_code || ""}
                                        helperText={errors?.hsn_code?.message || ""}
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

export default ServicesForm