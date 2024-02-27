import FuseLoading from "@fuse/core/FuseLoading";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import * as yup from "yup"
import FeatureFields from "./FeatureFields";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import { useTranslation } from "react-i18next";

const schema = yup.object().shape({
    dynamicFields: yup.array().of(
        yup.object().shape({
            title: yup.string().required("Title is required."),
            image: yup.string().required("Image is required.")
        })
    )
})

function PrintingFeatureForm() {
    const { t } = useTranslation("manage-printing")
    const navigate = useNavigate();
    const { feature_id, category_id } = useParams()
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false);
    const [form, setForm] = useState([])
    const { handleSubmit, control, setValue, watch, formState: { errors } }
        = useForm({
            mode: 'onChange', defaultValues: {
                dynamicFields: [
                    { title: '', image: null, isUpload: false }
                ]
            },
            resolver: yupResolver(schema)
        })

    const getFeatureData = () => {
        setLoading(true)
        apiService.getPrintingFeatureById(feature_id).then(res => {
            if (res?.code == 200) {
                if (!res?.data) {
                    setNoDataFound(true)
                }
                setValue("dynamicFields[0].title", res?.data?.features)
                setValue("dynamicFields[0].image", res?.data?.image_src)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        if (feature_id) {
            getFeatureData()
        }
    }, [])

    useEffect(() => {
        if (watch("dynamicFields").length) {
            setForm(watch("dynamicFields"))
        }
    }, [watch('dynamicFields')])

    const onSubmit = (data) => {
        setLoading(true)
        const _payload = new FormData()
        _payload.append("master_printing_id", category_id)
        form?.map((item, index) => {
            if (feature_id) {
                _payload.append("_method", "PUT")
                _payload.append("id", feature_id)
                _payload.append(`title`, item?.title)
                if (item?.isUpload) {
                    _payload.append(`image`, item?.image)
                }
            } else {
                _payload.append(`features[${index}][title]`, item?.title)
                if (item?.isUpload) {
                    _payload.append(`features[${index}][image]`, item?.image)
                }
            }
        })
        apiService.createPrintingFeature(feature_id, _payload).then(res => {
            if (res?.code == 200) {
                navigate(`/apps/manage-printing/${category_id}/feature/list`)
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
                        redirectUrl={`/apps/manage-printing/${category_id}/feature/list`}
                        title={t("PRINTINGFEATURES")}
                        loading={loading}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 max-w-3xl">
                            <FeatureFields
                                t={t}
                                watch={watch}
                                setValue={setValue}
                                control={control}
                                errors={errors}
                                feature_id={feature_id}
                            />
                        </div>
                    )
                }
            />
        </form>
    )
}

export default PrintingFeatureForm