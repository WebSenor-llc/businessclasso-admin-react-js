import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import * as yup from "yup"
import SizeFields from "./SizeFields";
import apiService from "src/app/services/apiService/apiService";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import { useTranslation } from "react-i18next";

const schema = yup.object().shape({
    dynamicFields: yup.array().of(
        yup.object().shape({
            size: yup.string().required("Size is required.")
        })
    )
})

function PrintingSizeForm() {
    const { t } = useTranslation("manage-printing")
    const navigate = useNavigate();
    const { category_id, size_id } = useParams()
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false);
    const { handleSubmit, control, setValue, formState: { errors } }
        = useForm({
            mode: 'onChange', defaultValues: {
                dynamicFields: [{
                    size: ''
                }]
            },
            resolver: yupResolver(schema)
        })

    const getSizeData = () => {
        setLoading(true)
        apiService.getPrintingSizeById(size_id).then(res => {
            if (res?.code == 200) {
                if(!res?.data){
                    setNoDataFound(true)
                }
                setValue("dynamicFields[0].size", res?.data?.size)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        if (size_id) {
            getSizeData()
        }
    }, [])

    const onSubmit = (data) => {
        setLoading(true)
        const _payload = new FormData()
        _payload.append('master_printing_id', category_id)
        data?.dynamicFields?.map((item, index) => {
            if (size_id) {
                _payload.append('_method', "PUT")
                _payload.append("size", item?.size)
                _payload.append("size_id", size_id)
            } else {
                _payload.append(`size[${index}]`, item?.size)
            }
        })
        apiService.createPrintingSize(size_id || '', _payload).then(res => {
            if (res?.code == 200) {
                navigate(`/apps/manage-printing/${category_id}/size/list`)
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
                        redirectUrl={`/apps/manage-printing/${category_id}/size/list`}
                        title={t("PRINTINGSIZES")}
                        loading={loading}
                        id={size_id}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 max-w-3xl">
                            <SizeFields t={t} size_id={size_id} control={control} errors={errors} />
                        </div>
                    )
                }
            />
        </form>
    )
}

export default PrintingSizeForm