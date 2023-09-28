import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import React, { useEffect, useState } from "react";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { useNavigate, useParams } from "react-router-dom";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import { useForm } from "react-hook-form";
import apiService from "src/app/services/apiService/apiService";
import { yupResolver } from "@hookform/resolvers/yup";
import { MetaCategoryScehma } from "./schema";
import MetaCategoryFields from "./MetaCategoryFields";

const defaultValues = {
    dynamicFields: [
        { name: '', status: { id: "Active", label: "Active" } },
    ]
}

function SubCategoryForm() {
    const { parent_id, child_id, type } = useParams();
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false)
    const { handleSubmit, setValue, control, formState: { errors } }
        = useForm({
            mode: 'onChange',
            defaultValues,
            resolver: yupResolver(MetaCategoryScehma)
        })

    const getSubCategoryDetails = () => {
        setLoading(true)
        apiService.getMetaCategoryById(child_id).then(res => {
            if (res?.code == 200) {
                if (!res?.data) {
                    setNoDataFound(true)
                }
                const temp = []
                temp.push({
                    name: res?.data?.name,
                    type: res?.data?.type,
                    status: {
                        id: res?.data?.status, label: res?.data?.status
                    }
                })
                setValue("dynamicFields", temp)
            }
        }).catch(error => console.log(error))
            .finally(() => setLoading(false))
    }

    useEffect(() => {
        if (child_id) {
            getSubCategoryDetails()
        }
    }, [])

    const onSubmit = (data) => {
        setLoading(true)
        const _form = new FormData()
        data?.dynamicFields?.forEach((item, index) => {
            _form.append(`category[${index}][type]`, type)
            _form.append(`category[${index}][name]`, item?.name)
            _form.append(`category[${index}][status]`, item?.status?.id)
            _form.append(`category[${index}][parent_id]`, parent_id)
        })

        if (!child_id) {
            apiService.addMetaCategory(_form).then(res => {
                if (res?.code == 200) {
                    navigate(`/apps/meta-category/${type}/${parent_id}/list`)
                }
            }).catch(error => console.log(error))
                .finally(() => setLoading(false))
        } else {
            _form.append('_method', "PUT")
            apiService.updateMetaCategory(child_id, _form).then(res => {
                if (res?.code == 200) {
                    navigate(`/apps/meta-category/${type}/${parent_id}/list`)
                }
            }).catch(error => console.log(error))
                .finally(() => setLoading(false))
        }
    }

    const formattedTitle = () => {
        let title
        if (type?.includes("_")) {
            title = type?.split("_").map(elem => elem?.charAt(0)?.toUpperCase() + elem?.slice(1))?.join(" ")
        } else {
            title = type?.charAt(0)?.toLocaleUpperCase() + type?.slice(1)
        }
        return `Under the ${title}`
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
                        redirectUrl={`/apps/meta-category/${type}/${parent_id}/list`}
                        title={"Sub Category"}
                        subTitle={formattedTitle()}
                        loading={loading}
                        id={child_id}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 max-w-3xl">
                            <MetaCategoryFields
                                errors={errors}
                                control={control}
                                meta_category_id={child_id}
                            />
                        </div>
                    )
                }
            />
        </form>
    )
}

export default SubCategoryForm