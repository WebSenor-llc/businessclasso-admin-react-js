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

function MetaCategoryForm() {
    const { id } = useParams();
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false)
    const { handleSubmit, setValue, control, formState: { errors } }
        = useForm({
            mode: 'onChange',
            defaultValues,
            resolver: yupResolver(MetaCategoryScehma)
        })

    const getMetaCategoryDetails = () => {
        setLoading(true)
        apiService.getMetaCategoryById(id).then(res => {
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
        if (id) {
            getMetaCategoryDetails()
        }
    }, [])

    const onSubmit = (data) => {
        setLoading(true)
        const _form = new FormData()
        data?.dynamicFields?.forEach((item, index) => {
            let type
            if (/[A-Z ]/.test(item?.name)) {
                type = item?.name?.split(" ")?.map((ele) =>
                    ele?.toLowerCase())?.join("_")
            } else {
                type = item?.name
            }
            _form.append(`category[${index}][type]`, type)
            _form.append(`category[${index}][name]`, item?.name)
            _form.append(`category[${index}][status]`, item?.status?.id)
        })

        if (!id) {
            apiService.addMetaCategory(_form).then(res => {
                if (res?.code == 200) {
                    navigate('/apps/meta-category/list')
                }
            }).catch(error => console.log(error))
                .finally(() => setLoading(false))
        } else {
            _form.append('_method', "PUT")
            apiService.updateMetaCategory(id, _form).then(res => {
                if (res?.code == 200) {
                    navigate('/apps/meta-category/list')
                }
            }).catch(error => console.log(error))
                .finally(() => setLoading(false))
        }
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
                        redirectUrl={"/apps/meta-category/list"}
                        title={"Meta Category"}
                        id={id}
                        loading={loading}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 max-w-3xl">
                            <MetaCategoryFields
                                meta_category_id={id}
                                errors={errors}
                                control={control}
                            />
                        </div>
                    )
                }
            />
        </form>
    );
}

export default MetaCategoryForm;