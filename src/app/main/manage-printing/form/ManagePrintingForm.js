import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon/FuseSvgIcon";
import React, { useEffect, useState } from "react";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import apiService from "src/app/services/apiService/apiService";
import { showMessage } from "app/store/fuse/messageSlice";
import { useNavigate, useParams } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { ManagePrintingSchema } from "./schema";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import { Autocomplete, Box, TextField, Typography, lighten } from "@mui/material";
import store from "app/store/index";

const statusOptions = [{ id: 'Active', label: 'Active' }, { id: 'Inactive', label: 'Inactive' }]

function ManagePrintingForm() {
    const navigate = useNavigate()
    const { printing_id } = useParams();
    const [banners, setBanners] = useState(null)
    const [loading, setLoading] = useState(false);
    const [isUpload, setIsUpload] = useState(false)
    const [noDataFound, setNoDataFound] = useState(false)
    const { handleSubmit, setValue, control, formState: { errors } }
        = useForm({
            mode: 'onChange',
            defaultValues: {
                banners: null,
                status: { id: "Active", label: 'Active' }
            },
            resolver: yupResolver(ManagePrintingSchema)
        })

    const getMasterPrintingDetails = () => {
        setLoading(true);
        apiService
            .getMasterPrinting(printing_id)
            .then((res) => {
                if (res?.code === 200) {
                    if (!res?.data) {
                        setNoDataFound(true)
                    }
                    setBanners(res?.data?.image_src)
                    setValue('title', res?.data?.title)
                    setValue("price", res?.data?.price)
                    setValue("banners", res?.data?.image_src)
                    setValue("description", res?.data?.description)
                    setValue("status", { id: res?.data?.status, label: res?.data?.status })
                }
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        if (printing_id) {
            getMasterPrintingDetails();
        }
    }, []);

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            const file = e.target.files[0]
            setBanners(file)
            setIsUpload(true)
            setValue("banners", file)
        }
    }

    const onSubmit = (data) => {
        setLoading(true)
        const _form = new FormData();
        _form.append('title', data?.title)
        _form.append('price', data?.price)
        _form.append('status', data?.status?.id)
        if (isUpload) {
            _form.append('file', banners)
        }
        if (data?.description) {
            _form.append('description', data?.description)
        }
        if (printing_id) {
            _form.append("_method", "PUT");
            apiService
                .updateMasterPrinting(printing_id, _form)
                .then((res) => {
                    if (res?.code == 200) {
                        navigate("/apps/manage-printing/list");
                        store.dispatch(
                            showMessage({
                                message: res?.message,
                                variant: "success",
                            })
                        );
                    }
                })
                .catch((error) => console.log(error))
                .finally(() => setLoading(false));
        } else {
            apiService
                .addMasterPrinting(_form)
                .then((res) => {
                    if (res?.code == 200) {
                        navigate("/apps/manage-printing/list");
                        store.dispatch(
                            showMessage({
                                message: res?.message,
                                variant: "success",
                            })
                        );
                    }
                })
                .catch((error) => console.log(error))
                .finally(() => setLoading(false));
        }
    };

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
                        redirectUrl={"/apps/manage-printing/list"}
                        title={"Printing"}
                        id={printing_id}
                        loading={loading}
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
                                            label="Title"
                                            error={errors?.title?.message || ""}
                                            helperText={errors?.title?.message || ""}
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
                                            className="mx-4 mt-8 mb-16 w-full"
                                            type="number"
                                            label="Price"
                                            error={errors?.price?.message || ""}
                                            helperText={errors?.price?.message || ""}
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
                                                    label="Status"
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
                                            label="Description"
                                            error={errors?.description?.message || ""}
                                            helperText={errors?.description?.message || ""}
                                        />
                                    )}
                                />
                            </div>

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
                                    accept="image/*"
                                    className="hidden"
                                    id="button-file"
                                    type="file"
                                    onChange={handleFileChange}
                                />
                                <FuseSvgIcon size={32} color="action">
                                    heroicons-outline:upload
                                </FuseSvgIcon>
                            </Box>

                            {banners && (
                                <div className="h-[250px] w-[250px]">
                                    <img
                                        src={printing_id ? banners : URL.createObjectURL(banners)}
                                        className="w-full h-full rounded-md"
                                    />
                                </div>
                            )}

                            {!banners && errors?.banners && (
                                <Typography className="mt-2 text-sm text-red-600">
                                    {errors?.banners?.message}
                                </Typography>
                            )}
                        </div>
                    )
                }
            />
        </form>
    );
}

export default ManagePrintingForm;
