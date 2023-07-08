import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon/FuseSvgIcon";
import {
    FuseAutoCompleteFormsy,
    SelectFormsy,
    TextFieldFormsy,
} from "@fuse/core/formsy";
import { MenuItem, TextField } from "@mui/material";
import { Box } from "@mui/system";
import { lighten } from "@mui/material/styles";
import Formsy from "formsy-react";
import React, { useEffect, useState } from "react";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { useForm } from "@fuse/hooks";
import apiService from "src/app/services/apiService/apiService";
import { showMessage } from "app/store/fuse/messageSlice";
import { useNavigate, useParams } from "react-router-dom";

function ManagePrintingForm() {
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState(null);
    const { printing_id } = useParams();
    const { form, setForm } = useForm({
        title: "",
        price: "0",
        description: "",
        status: "",
    });
    console.log(printing_id);
    const getMasterPrintingDetails = () => {
        setLoading(true);
        apiService
            .getMasterPrinting(printing_id)
            .then((res) => {
                if (res?.code === 200) {
                    setForm({
                        title: res?.data?.title || "",
                        price: res?.data?.price || "",
                        description: res?.data?.description || "",
                        status: res?.data?.status,
                    });
                }
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        if (printing_id) {
            getMasterPrintingDetails();
        }
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleFileChange = (data) => {
        // console.log(data?.target?.files[0]?.name);
        setForm({ ...form, ["file"]: data?.target?.files[0] });
    };

    const handleSubmit = async () => {
        const _form = new FormData();

        for (const value in form) {

            _form.append(value, form[value]);

        }

        if (printing_id) {
            _form.append("_method", "PUT");

            await apiService
                .updateMasterPrinting(printing_id, _form)
                .then((res) => {
                    if (res.code === 200) {
                        navigate("/apps/manage-printing/list");
                        dispatch(
                            showMessage({
                                message: "Master printing updated successfully",
                                variant: "success",
                            })
                        );
                    }
                })
                .catch((error) => {
                    if (error.code === 422) {
                        setErrors(error.errors);
                    }
                })
                .finally(() => setLoading(false));
        } else {
            await apiService
                .addMasterPrinting(_form)
                .then((res) => {
                    if (res.code === 200) {
                        navigate("/apps/manage-printing/list");
                        dispatch(
                            showMessage({
                                message: "Master printing created successfully",
                                variant: "success",
                            })
                        );
                    }
                })
                .catch((error) => {
                    if (error.code === 422) {
                        setErrors(error.errors);
                    }
                })
                .finally(() => setLoading(false));
        }
    };

    return (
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
                    handleSubmit={handleSubmit}
                />
            }
            content={
                loading ? (
                    <FuseLoading />
                ) : (
                    <div className="p-16 sm:p-24 max-w-3xl">
                        <Formsy
                            onValidSubmit={handleSubmit}
                            className="flex flex-col justify-center w-full"
                        >
                            <div className="grid gap-10 lg:grid-cols-2">
                                <TextFieldFormsy
                                    label="Title"
                                    className="mx-4 mt-8 mb-16"
                                    name="title"
                                    value={form?.title}
                                    onChange={handleChange}
                                    variant="outlined"
                                    required
                                />

                                <TextField
                                    label="Price"
                                    type="number"
                                    className="mx-4 mt-8 mb-16"
                                    name="price"
                                    options={""}
                                    variant="outlined"
                                    value={form?.price}
                                    onChange={handleChange}
                                    required
                                />

                                <SelectFormsy
                                    className="mx-4 mt-8 mb-20"
                                    name="status"
                                    label="Status"
                                    variant="outlined"
                                    required
                                    onChange={(e) =>
                                        setForm({ ...form, ["status"]: e.target.value })
                                    }
                                    value={form?.status}
                                    serverError={errors?.status}
                                >
                                    <MenuItem value="Active">Active</MenuItem>
                                    <MenuItem value="Inactive">Inactive</MenuItem>
                                </SelectFormsy>

                                <TextField
                                    label="Description"
                                    className="mx-4 mt-8 mb-16"
                                    name="description"
                                    options={""}
                                    variant="outlined"
                                    onChange={handleChange}
                                    value={form?.description}
                                    required
                                />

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

                                        className="hidden"
                                        id="button-file"
                                        type="file"
                                        name="file"
                                        onChange={(e) => handleFileChange(e)}
                                    />
                                    <FuseSvgIcon size={32} color="action">
                                        heroicons-outline:upload
                                    </FuseSvgIcon>
                                </Box>
                            </div>
                        </Formsy>
                    </div>
                )
            }
        />
    );
}

export default ManagePrintingForm;
