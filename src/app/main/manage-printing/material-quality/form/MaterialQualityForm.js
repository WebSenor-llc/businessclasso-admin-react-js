import FuseLoading from "@fuse/core/FuseLoading";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import * as yup from "yup"
import MaterialFields from "./MaterialFields";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import { useTranslation } from "react-i18next";

const schema = yup.object().shape({
    dynamicFields: yup.array().of(
        yup.object().shape({
            quality: yup.string().typeError("Quality is required.")
                .required("Quality is required.")
        })
    )
})

function MaterialQualityForm() {
    const { t } = useTranslation("manage-printing")
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const { product_id, category_id, material_id } = useParams()
    const [noDataFound, setNoDataFound] = useState(false);
    const { handleSubmit, control, setValue, watch, formState: { errors } }
        = useForm({
            mode: 'onChange', defaultValues: { dynamicFields: [{ quality: '', }] },
            resolver: yupResolver(schema)
        })

    const getMaterialQualityData = () => {
        setLoading(true)
        apiService.getMaterialQualityById(material_id).then(res => {
            if (res?.code == 200) {
                if (!res?.data) {
                    setNoDataFound(true)
                }
                setValue(`dynamicFields[0].quality`, res?.data?.qualitie)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        if (material_id) {
            getMaterialQualityData()
        }
    }, [])

    const onSubmit = (data) => {
        setLoading(true)
        const _payload = new FormData()
        _payload.append("master_printing_id", category_id)
        data?.dynamicFields?.map((item, index) => {
            if (material_id) {
                _payload.append("_method", "PUT")
                _payload.append("materials_id", product_id)
               /*  _payload.append("id", material_id) */
                _payload.append("qualitie", item?.quality)
            } else {
                _payload.append(`material[${index}][materials_id]`, product_id)
                _payload.append(`material[${index}][qualitie]`, item?.quality)
            }
        })

        apiService.createProductQuality(material_id, _payload).then(res => {
            if (res?.code == 200) {
                navigate(`/apps/manage-printing/${category_id}/${product_id}/material-quality/list`)
                store.dispatch(
                    showMessage({ message: res?.message, variant: 'success' })
                )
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
                        redirectUrl={`/apps/manage-printing/${category_id}/${product_id}/material-quality/list`}
                        title={t("MATERIALQUALITIES")}
                        loading={loading}
                        material_id={material_id}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 max-w-3xl">
                            <MaterialFields t={t} material_id={material_id} control={control} errors={errors} />
                        </div>
                    )
                }
            />
        </form>
    )
}

export default MaterialQualityForm