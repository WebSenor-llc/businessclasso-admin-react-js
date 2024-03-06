import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import { yupResolver } from "@hookform/resolvers/yup";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom"
import * as yup from "yup"
import CategoryFields from "./CategoryFields";
import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import apiService from "src/app/services/apiService/apiService";
import { showMessage } from "app/store/fuse/messageSlice";
import { useTranslation } from "react-i18next";

const schema = yup.object().shape({
    dynamicFields: yup.array().of(
        yup.object().shape({ name: yup.string().required("Name is required.") })
    )
})

function ServiceCategoryForm() {
    const { t } = useTranslation("manage-services")
    const navigate = useNavigate();
    const { user } = store.getState()
    const { category_id } = useParams();
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false);
    const { handleSubmit, control, setValue, formState: { errors } } =
        useForm({
            mode: 'onChange', defaultValues: {
                dynamicFields: [{ name: '', description: '' }]
            }, resolver: yupResolver(schema)
        })

    useEffect(() => {
        if (category_id) {
            getCategoryData();
        }
    }, []);

    function getCategoryData() {
        setLoading(true)
        apiService.getProductCategoryById(category_id).then(res => {
            if (!res?.data) {
                setNoDataFound(true);
            } else {
                const dynamicFields = []
                dynamicFields.push({ name: res?.data?.name, description: res?.data?.description })
                setValue("dynamicFields", dynamicFields)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    function onSubmit(data) {
        setLoading(true)
        const _payload = new FormData()
        data?.dynamicFields?.map((item, index) => {
            if (!category_id) {
                _payload.append(`category[${index}][name]`, item?.name)
                _payload.append(`category[${index}][description]`, item?.description)
                _payload.append(`category[${index}][store_id]`, user?.data?.selected_store?.id)
                _payload.append(`category[${index}][type]`, "Service")
            } else {
                _payload.append(`name`, item?.name)
                if (item?.description) {
                    _payload.append(`description`, item?.description)
                }
                _payload.append(`store_id`, user?.data?.selected_store?.id)
                _payload.append(`type`, "Service")
            }
        })
        if (!category_id) {
            apiService.createProductCategory(_payload).then(res => {
                if (res?.code == 200) {
                    store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
                    navigate(-1)
                }
            }).catch(error => console.log(error)).finally(() => setLoading(false))
        } else {
            _payload.append("_method", "PUT");
            _payload.append("category_id", category_id);
            apiService.updateProductCategory(category_id, _payload).then((res) => {
                if (res?.code == 200) {
                    store.dispatch(showMessage({ message: res?.message, variant: "success" }));
                    navigate(-1);
                }
            }).catch((error) => console.log(error)).finally(() => setLoading(false));
        }
    }

    return noDataFound ? (
        <FuseNoDataFound title={"Data"} />
    ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
            <FusePageCarded
                header={
                    <CommonFormHeader
                        navigateBack={() => navigate(-1)}
                        title={t("SERVICECATEGORY")}
                        disabled={loading}
                        id={category_id}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 max-w-6xl min-h-[80vh]">
                            <CategoryFields
                                t={t}
                                category_id={category_id}
                                control={control}
                                errors={errors}
                            />
                        </div>
                    )
                }
            />
        </form>
    )
}

export default ServiceCategoryForm