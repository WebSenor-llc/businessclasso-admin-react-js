import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { FuseAutoCompleteFormsy, SelectFormsy, TextFieldFormsy } from "@fuse/core/formsy";
import Formsy from "formsy-react";
import React, { useEffect, useState } from "react";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { category_type } from "./fields_options";
import { MenuItem } from "@mui/material";
import { useForm } from "@fuse/hooks";
import apiService from "src/app/services/apiService/apiService";
import { useLocation, useNavigate, useParams } from "react-router-dom";

function MetaCategoryForm() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState(null);
    const [metaCategory, setMetaCategory] = useState(null);
    const { category_id, type } = useParams();
    const { form, setForm } = useForm({
        name: "",
        parent_id: "",
        type: { id: type || "", name: type || "" },
        status: ""
    });

    const getMetaCategory = () => {
        setLoading(true);
        apiService
            .getMetaCategoryById(category_id)
            .then((res) => {
                if (res.code === 200) {

                    setForm({
                        name: res?.data?.name || "",
                        type: { name: res?.data?.type, id: res?.data?.type } || "",
                        parent_id: { name: res?.data?.parent_data?.name, id: res?.data?.parent_data?.id } || "",
                        status: res?.data?.status,
                    });
                }
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        if (category_id) {
            getMetaCategory();
        }
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const MetaCategory = async (type) => {
        await apiService
            .getAllMetaCategoryData("type=" + type)
            .then((res) => {
                if (res.code === 200) {
                    const temp = [];
                    res?.data?.data?.map(item => {
                        temp.push({ id: item?.id, name: item?.name })
                    })
                    setMetaCategory(temp)
                }
            })
            .catch((error) => console.log(error));
    };

    useEffect(() => {
        MetaCategory(type);
    }, []);

    const handleDropdownChange = (name, data) => {
        if (name === "type") {
            MetaCategory(data?.id)
            return setForm({ ...form, ["type"]: data });
        }
        setForm({ ...form, ["parent_id"]: data });
    }

    const handleSubmit = async () => {
        setLoading(true)

        const _form = new FormData();
        _form.append("name", form?.name)
        _form.append("status", form?.status)
        _form.append("type", form?.type?.id)
        _form.append("parent_id", form?.parent_id?.id || '')

        if (category_id) {
            _form.append("_method", "PUT");

            await apiService
                .updateMetaCategory(category_id, _form)
                .then((res) => {
                    if (res.code === 200) {
                        setForm({})
                        navigate('/apps/meta-category/occupation-list?type=' + type)
                        dispatch(
                            showMessage({
                                message: "Master printing updated successfully",
                                variant: "success",
                            })
                        );
                    }
                })
                .catch((error) => {
                    if (code.error === 422) {
                        setErrors(error.errors);
                    }
                })
                .finally(() => setLoading(false));
        } else {
            await apiService
                .addMetaCategory(_form)
                .then((res) => {
                    if (res.code === 200) {
                        setForm({})
                        navigate('/apps/meta-category/occupation-list?type=' + type)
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

    const handleNavigateBack = () => {
        navigate(-1)
    }

    const formattedHeading = () => {
        let label = type
        if (label?.includes("_")) {
            const replaced = label?.replaceAll("_", " ")
            const capitalized = replaced?.charAt(0)?.toLocaleUpperCase() + replaced?.slice(1)
            return label = capitalized
        } else {
            return label?.charAt(0)?.toLocaleUpperCase() + label?.slice(1)
        }
    }

    return (
        <FusePageCarded
            classes={{
                content: "flex",
                contentCard: "overflow-hidden",
                header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
            }}
            header={
                <CommonFormHeader
                    // redirectUrl={"/apps/meta-category/list"}
                    navigateBack={handleNavigateBack}
                    title={formattedHeading()}
                    id={category_id}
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

                                <FuseAutoCompleteFormsy
                                    label="Type"
                                    className="mx-4 mt-8 mb-16"
                                    name="type"
                                    options={category_type}
                                    variant="outlined"
                                    value={form?.type}
                                    serverError={errors?.type}
                                    required
                                    onSelectValueChange={handleDropdownChange}
                                />

                                <TextFieldFormsy
                                    label="Title"
                                    className="mx-4 mt-8 mb-16"
                                    name="name"
                                    value={form?.name}
                                    onChange={handleChange}
                                    variant="outlined"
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

                                <SelectFormsy
                                    className="mx-4 mt-8 mb-20"
                                    name="status"
                                    label="Master Category"
                                    variant="outlined"
                                    required
                                    onChange={(e) =>
                                        setForm({ ...form, ["parent_id"]: e.target.value })
                                    }
                                    value={form?.parent_id}
                                    serverError={errors?.status}
                                >
                                    {metaCategory?.map((item, index) => (
                                        <MenuItem value={item?.id} key={index}>{item?.name}</MenuItem>
                                    ))}
                                </SelectFormsy>
                            </div>
                        </Formsy>
                    </div>
                )
            }
        />
    );
}

export default MetaCategoryForm;