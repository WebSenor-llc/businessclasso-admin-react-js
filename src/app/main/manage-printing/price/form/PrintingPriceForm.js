import FuseLoading from "@fuse/core/FuseLoading";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import apiService from "src/app/services/apiService/apiService";
import * as yup from "yup"
import PriceFields from "./PriceFields";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import { useTranslation } from "react-i18next";

const schema = yup.object().shape({
    dynamicFields: yup.array().of(
        yup.object().shape({
            price: yup.number().typeError("Price is required.")
                .required("Price is required.").min(1, "Price should not less than 1")
        })
    )
})

function PrintingPriceForm() {
    const { t } = useTranslation("manage-printing")
    const navigate = useNavigate();
    const { category_id } = useParams()
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false);
    const { handleSubmit, control, setValue, formState: { errors } }
        = useForm({
            mode: 'onChange', defaultValues: {
                dynamicFields: [{
                    id: '',
                    feature: '',
                    material: '',
                    quality: '',
                    size: '',
                    price: ''
                }]
            },
            resolver: yupResolver(schema)
        })

    const getPriceDeta = () => {
        setLoading(true)
        apiService.getPrinitngPriceById(category_id).then(res => {
            if (res?.code == 200) {
                if (!res?.data) {
                    setNoDataFound(true)
                }
                const temp = []
                res?.data?.map(item => {
                    temp.push({
                        id: item?.id,
                        feature: item?.feature?.features,
                        material: item?.material?.material,
                        quality: item?.quality?.qualitie,
                        size: item?.size?.size,
                        price: item?.price,
                    })
                })
                setValue("dynamicFields", temp)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        getPriceDeta()
    }, [])

    const onSubmit = (data) => {
        setLoading(true)
        const _payload = new FormData()
        _payload.append("_method", "PUT")
        data?.dynamicFields?.map((item, index) => {
            _payload.append(`price[${index}][id]`, item?.id)
            _payload.append(`price[${index}][price]`, item?.price)
        })
        apiService.updatePrintingPrices(category_id, _payload).then(res => {
            if (res?.code == 200) {
                navigate(`/apps/manage-printing/${category_id}/price/list`)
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
                        redirectUrl={`/apps/manage-printing/category/list`}
                        title={t("PRINTINGPRICE")}
                        id={category_id}
                        loading={loading}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 max-w-3xl">
                            <PriceFields t={t} control={control} errors={errors} />
                        </div>
                    )
                }
            />
        </form>
    )
}

export default PrintingPriceForm