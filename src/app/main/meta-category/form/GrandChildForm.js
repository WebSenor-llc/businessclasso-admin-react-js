import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { MetaCategoryScehma } from "./schema";
import { yupResolver } from "@hookform/resolvers/yup";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import FusePageCarded from "@fuse/core/FusePageCarded";
import FuseLoading from "@fuse/core/FuseLoading";
import MetaCategoryFields from "./MetaCategoryFields";
import apiService from "src/app/services/apiService/apiService";
import formateURLName from "../list/formateURLName";

const defaultValues = {
    dynamicFields: [
        { name: '', status: { id: "Active", label: "Active" } },
    ]
}

function GrandChildForm() {
    const navigate = useNavigate()
    const { type, parent_id, child_name, child_id, subchild_id } = useParams()
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false)
    const formattedChildName = child_name?.includes("/") ? formateURLName(child_name) : child_name
    const { handleSubmit, setValue, control, formState: { errors } }
        = useForm({
            mode: 'onChange',
            defaultValues,
            resolver: yupResolver(MetaCategoryScehma)
        })

    const getGrandChildDetails = () => {
        setLoading(true)
        apiService.getMetaCategoryById(subchild_id).then(res => {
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
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        if (subchild_id) {
            getGrandChildDetails()
        }
    }, [])

    const onSubmit = (data) => {
        setLoading(true)
        const _form = new FormData()
        data?.dynamicFields?.forEach((item, index) => {
            _form.append(`category[${index}][type]`, type)
            _form.append(`category[${index}][name]`, item?.name)
            _form.append(`category[${index}][status]`, item?.status?.id)
            _form.append(`category[${index}][parent_id]`, child_id)
        })
        if (!subchild_id) {
            apiService.addMetaCategory(_form).then(res => {
                if (res?.code == 200) {
                    navigate(`/apps/meta-category/${type}/${parent_id}/${formattedChildName}/${child_id}/list`)
                }
            }).catch(error => console.log(error)).finally(() => setLoading(false))
        } else {
            _form.append('_method', "PUT")
            apiService.updateMetaCategory(subchild_id, _form).then(res => {
                if (res?.code == 200) {
                    navigate(`/apps/meta-category/${type}/${parent_id}/${formattedChildName}/${child_id}/list`)
                }
            }).catch(error => console.log(error)).finally(() => setLoading(false))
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
                        redirectUrl={`/apps/meta-category/${type}/${parent_id}/${formattedChildName}/${child_id}/list`}
                        title={"Sub Category"}
                        subTitle={"Under the " + formattedChildName}
                        loading={loading}
                        id={subchild_id}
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
                                meta_category_id={subchild_id}
                            />
                        </div>
                    )
                }
            />
        </form>
    )
}

export default GrandChildForm