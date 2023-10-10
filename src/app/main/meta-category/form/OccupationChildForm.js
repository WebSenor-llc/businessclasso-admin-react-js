import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { MetaCategoryScehma } from "./schema";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FuseLoading from "@fuse/core/FuseLoading";
import MetaCategoryFields from "./MetaCategoryFields";
import FusePageCarded from "@fuse/core/FusePageCarded";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { useForm } from "react-hook-form";
import apiService from "src/app/services/apiService/apiService";

const defaultValues = {
    dynamicFields: [
        { name: '', status: { id: "Active", label: "Active" } },
    ]
}

function OccupationChildForm() {
    const { id, type, occ_id, subchild_id, subchild } = useParams()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false)
    const { handleSubmit, setValue, control, formState: { errors } }
        = useForm({
            mode: 'onChange',
            defaultValues,
            resolver: yupResolver(MetaCategoryScehma)
        })

    const getOccupationChildData = () => {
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
        }).catch(error => console.log(error))
            .finally(() => setLoading(false))
    }

    useEffect(() => {
        if (subchild_id) {
            getOccupationChildData()
        }
    }, [])

    const onSubmit = (data) => {
        setLoading(true)
        const _form = new FormData()
        data?.dynamicFields?.map((item, index) => {
            _form.append(`category[${index}][type]`, type)
            _form.append(`category[${index}][name]`, item?.name)
            _form.append(`category[${index}][status]`, item?.status?.id)
            _form.append(`category[${index}][parent_id]`, occ_id)
        })
        if (!subchild_id) {
            apiService.addMetaCategory(_form).then(res => {
                if (res?.code == 200) {
                    navigate(`/apps/meta-category/${type}/${subchild}/${id}/${occ_id}/list`)
                }
            }).catch(error => console.log(error))
                .finally(() => setLoading(false))
        } else {
            _form.append('_method', "PUT")
            apiService.updateMetaCategory(subchild_id, _form).then(res => {
                if (res?.code == 200) {
                    navigate(`/apps/meta-category/${type}/${subchild}/${id}/${occ_id}/list`)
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
                        redirectUrl={`/apps/meta-category/${type}/${subchild}/${id}/${occ_id}/list`}
                        title={"Occupation Sub Category"}
                        loading={loading}
                        id={subchild_id}
                        subTitle={`Under the ${subchild}`}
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

export default OccupationChildForm