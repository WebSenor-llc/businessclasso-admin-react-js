import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import * as yup from "yup"
import CategoryFields from "./CategoryFields";

const schema = yup.object().shape({
    dynamicFields: yup.array().of(
        yup.object().shape({ name: yup.string().required("Name is required.") })
    )
})

const defaultValues = {
    dynamicFields: [
        {
            name: '',
            description: ''
        }
    ]
}

function ProductCategoryForm() {
    const navigate = useNavigate();
    const { user } = store.getState()
    const { category_id } = useParams();
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false);
    const { handleSubmit, control, setValue, formState: { errors } } =
        useForm({ mode: "onChange", defaultValues, resolver: yupResolver(schema) });

    const getProductDetails = () => {
        setLoading(true);
        apiService.getProductCategoryById(category_id).then((res) => {
            if (res.code === 200) {
                if (!res?.data) {
                    setNoDataFound(true);
                } else {
                    const dynamicFields = []
                    dynamicFields.push({ name: res?.data?.name, description: res?.data?.description })
                    setValue("dynamicFields", dynamicFields)
                }
            }
        }).catch((error) => console.log(error)).finally(() => setLoading(false));
    };

    useEffect(() => {
        if (category_id) {
            getProductDetails();
        }
    }, [])

    const onSubmit = (data) => {
        setLoading(true);
        const _form = new FormData();
        _form.append(`type`, "Product")
        data?.dynamicFields?.map((item, index) => {
            if (!category_id) {
                _form.append(`category[${index}][name]`, item?.name)
                _form.append(`category[${index}][description]`, item?.description)
                _form.append(`category[${index}][store_id]`, user?.data?.selected_store?.id)
            } else {
                _form.append(`name`, item?.name)
                if (item?.description) {
                    _form.append(`description`, item?.description)
                }
                _form.append(`store_id`, user?.data?.selected_store?.id)
            }
        })
        if (!category_id) {
            apiService.createProductCategory(_form).then((res) => {
                    if (res?.code == 200) {
                        store.dispatch(
                            showMessage({ message: res?.message, variant: "success" })
                        );
                        navigate(-1);
                    }
                }).catch((error) => console.log(error)).finally(() => setLoading(false));
        } else {
            _form.append("_method", "PUT");
            _form.append("category_id", category_id);
            apiService.updateProductCategory(category_id, _form).then((res) => {
                if (res?.code == 200) {
                    store.dispatch(
                        showMessage({ message: res?.message, variant: "success" })
                    );
                    navigate(-1);
                }
            }).catch((error) => console.log(error)).finally(() => setLoading(false));
        }
    };

    return noDataFound ? (
        <FuseNoDataFound title={"Data"} />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <FusePageCarded
            header={
              <CommonFormHeader
                navigateBack={() => navigate(-1)}
                title={"Product Category"}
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
                    category_id={category_id}
                    control={control}
                    errors={errors}
                  />
                </div>
              )
            }
          />
        </form>
      );
}

export default ProductCategoryForm