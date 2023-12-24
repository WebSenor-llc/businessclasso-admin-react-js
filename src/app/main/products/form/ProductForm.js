import FusePageCarded from "@fuse/core/FusePageCarded";
import { Controller, useForm } from "react-hook-form";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { useEffect, useState } from "react";
import FuseLoading from "@fuse/core/FuseLoading";
import { Autocomplete, Box, Button, Checkbox, FormControlLabel, FormHelperText, TextField, lighten } from "@mui/material";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import apiService from "src/app/services/apiService/apiService";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "./schema";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import { useParams } from "react-router-dom";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FuseCreateButton from "src/app/common/common-create-button/FuseCreateButton";
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination";
import FuseInformation from "src/app/common/information/FuseInformation";

const status_options = [
  { id: "Active", label: "Active" },
  { id: "Inactive", label: "Inactive" },
];

const defaultValues = {
  product_id: "",
  productImages: [],
  unit_id: { id: '', label: '' },
  category_id: { id: "", label: "" },
  status: { id: "Active", label: "Active" },
};

function ProductForm() {
  const navigate = useNavigate();
  const { user } = store.getState()
  const { product_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [productData, setProductData] = useState(null)
  const [noDataFound, setNoDataFound] = useState(false);
  const [productImages, setProductImages] = useState([]);
  const [isImageDeleting, setIsImageDeleting] = useState(false)
  const [isBarcode, setIsBarcode] = useState(false)
  const { handleSubmit, control, setValue, formState: { errors } } =
    useForm({ mode: "onChange", resolver: yupResolver(schema), defaultValues, });

  const getProductDetail = () => {
    setLoading(true);
    apiService.getProductById(product_id).then((res) => {
      if (res?.code == 200) {
        if (!res?.data) {
          setNoDataFound(true);
        } else {
          setProductData(res?.data)
          const temp = []
          res?.data?.images?.map(item => {
            temp.push({ url: item?.image_src, primary_key: item?.id })
          })
          setValue("unit_id", { id: res?.data?.unit?.id, label: res?.data?.unit?.name })
          setProductImages(temp)
          setValue("short_name", res?.data?.short_name)
          setValue("hsn_code", res?.data?.hsn_code || '')
          setValue("productImages", temp)
          setValue("category_id", {
            id: res?.data?.category?.id,
            label: res?.data?.category?.name,
          });
          setValue("status", {
            id: res?.data?.status,
            label: res?.data?.status,
          });
          setValue("name", res?.data?.name);
        }
      }
    }).catch((error) => console.log(error)).finally(() => setLoading(false));
  };

  useEffect(() => {
    if (product_id) {
      getProductDetail();
      setValue("product_id", product_id);
    }
  }, [])

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      const file = e.target.files[0]
      const temp = [...productImages]
      if (productImages.length < 5) {
        temp.push({ url: file, primary_key: '' })
        setProductImages(temp)
        setValue("productImages", temp)
      } else {
        store.dispatch(
          showMessage({ message: "You can upload maximum 5 images of product", variant: 'error' })
        )
      }
    }
  };

  const handleRemoveImage = (item, index) => {
    if (!item?.primary_key) {
      const updated = productImages.filter((element, key) => index != key && element)
      setProductImages(updated)
    } else {
      setIsImageDeleting(true)
      apiService.deleteProductImage(item?.primary_key).then(res => {
        if (res?.code == 200) {
          const updated = productImages.filter((element, key) => index != key && element)
          setProductImages(updated)
          store.dispatch(
            showMessage({ message: res?.message, variant: 'success' })
          )
        }
      }).catch(error => console.log(error)).finally(() => setIsImageDeleting(false))
    }
  }

  const onSubmit = (data) => {
    setLoading(true);
    const _form = new FormData();
    _form.append('store_id', user?.data?.selected_store?.id)
    _form.append('is_barcode', isBarcode ? 1 : 0)
    _form.append("type", "Product")
    productImages?.map((item, index) => {
      if (!item?.primary_key) {
        _form.append(`image[${index}]`, item?.url)
      }
    })
    for (const key of Object.keys(data)) {
      if (key === "category_id" || key === "status" || key == 'unit_id') {
        _form.append(key, data[key]?.id);
      } else if (key != 'isUpload' && key !== 'productImages') {
        _form.append(key, data[key]);
      }
    }
    if (!product_id) {
      apiService.createProduct(_form).then((res) => {
        if (res?.code === 200) {
          store.dispatch(
            showMessage({ message: res?.message, variant: "success" })
          );
          navigate(-1);
        }
      }).catch((error) => console.log(error)).finally(() => setLoading(false));
    } else {
      _form.append("_method", "PUT");
      apiService.updateProduct(productData?.id, _form).then((res) => {
        if (res?.code === 200) {
          store.dispatch(
            showMessage({ message: res?.message, variant: "success" })
          );
          navigate(-1);
        }
      }).catch((error) => console.log(error)).finally(() => setIsImageDeleting(false));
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
            title={"Product"}
            loading={loading}
            id={product_id}
          />
        }
        content={
          loading ? (
            <FuseLoading />
          ) : (
            <div className="p-16 sm:p-24 min-h-[80vh]">
              {productImages?.length == 0 && (
                <Box
                  sx={{
                    backgroundColor: (theme) =>
                      theme.palette.mode === "light"
                        ? lighten(theme.palette.background.default, 0.4)
                        : lighten(theme.palette.background.default, 0.02),
                  }}
                  component="label"
                  htmlFor="button-file"
                  className="productImageUpload flex items-center justify-center relative 
                  min-w-128 w-128 h-128 rounded-16 mx-12 overflow-hidden cursor-pointer 
                  shadow hover:shadow-lg"
                >
                  <input
                    accept={"image/*"}
                    className="hidden"
                    id="button-file"
                    type="file"
                    onChange={handleFileChange}
                  />

                  <FuseSvgIcon size={32} color="action">
                    heroicons-outline:upload
                  </FuseSvgIcon>
                </Box>
              )}

              <div className="flex items-center gap-10 flex-wrap">
                {productImages?.map((item, index) => (
                  <div key={index}>
                    <img
                      src={item?.primary_key ? item?.url : URL.createObjectURL(item?.url)}
                      className="h-[160px] w-[160px] object-cover rounded-md ml-4"
                    />

                    <Button
                      color="secondary"
                      disabled={isImageDeleting}
                      onClick={() => handleRemoveImage(item, index)}
                    >
                      Remove
                    </Button>
                  </div>
                ))}

                {productImages?.length > 0 && productImages?.length < 5 && (
                  <Box
                    sx={{
                      backgroundColor: (theme) =>
                        theme.palette.mode === "light"
                          ? lighten(theme.palette.background.default, 0.4)
                          : lighten(theme.palette.background.default, 0.02),
                    }}
                    component="label"
                    htmlFor="button-file"
                    className="productImageUpload flex items-center justify-center relative 
                    rounded-16 overflow-hidden cursor-pointer shadow hover:shadow-lg"
                  >
                    <input
                      accept="image/*"
                      className="hidden"
                      id="button-file"
                      type="file"
                      onChange={handleFileChange}
                    />

                    <div className="p-10 font-medium">
                      + Add
                    </div>
                  </Box>
                )}
              </div>
              {productImages?.length == 0 && errors?.productImages && (
                <FormHelperText className="text-red-600"> {errors?.productImages?.message} </FormHelperText>
              )}

              <div className="grid gap-10 lg:grid-cols-3 mt-6">
                <div className="mx-4 mt-8 mb-16">
                  <Controller
                    name="category_id"
                    defaultValue={""}
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <DropdownPagination
                        label={"Category"}
                        onChange={(event, newValue) => {
                          onChange(newValue);
                        }}
                        value={value}
                        resource="category"
                        errors={errors?.category_id?.id?.message || ""}
                        helperText={errors?.category_id?.id?.message || ""}
                      />
                    )}
                  />

                  <FuseCreateButton title={"Create Category"} url={"/apps/product-category/form"} />
                </div>

                <Controller
                  name="name"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label="Product Name"
                      type="text"
                      variant="outlined"
                      error={errors?.name || ""}
                      helperText={errors?.name?.message || ""}
                    />
                  )}
                />

                <Controller
                  name="short_name"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label="Product Short Name"
                      type="text"
                      variant="outlined"
                      error={errors?.short_name || ""}
                      helperText={errors?.short_name?.message || ""}
                    />
                  )}
                />

                <Controller
                  name="hsn_code"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label="HSN Code"
                      type="text"
                      variant="outlined"
                      error={errors?.hsn_code || ""}
                      helperText={errors?.hsn_code?.message || ""}
                    />
                  )}
                />

                <div className="mx-4 mt-8 mb-16">
                  <Controller
                    name="unit_id"
                    defaultValue={""}
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <DropdownPagination
                        label={"Unit"}
                        onChange={(event, newValue) => {
                          onChange(newValue);
                        }}
                        value={value}
                        resource="unit"
                        errors={errors?.unit_id?.id?.message || ""}
                        helperText={errors?.unit_id?.id?.message || ""}
                      />
                    )}
                  />

                  <FuseCreateButton title={"Create Unit"} url={"/apps/units/form"} />
                </div>

                <Controller
                  name="status"
                  defaultValue=""
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Autocomplete
                      className="mx-4 mt-8 mb-16"
                      disablePortal
                      onChange={(event, item) => {
                        onChange(item);
                        setValue("status", item);
                      }}
                      value={value}
                      options={status_options}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Status"
                          error={errors?.status?.id?.message || ""}
                          helperText={errors?.status?.id?.message || ""}
                        />
                      )}
                    />
                  )}
                />
              </div>

              {!product_id && (
                <FormControlLabel
                  control={<Checkbox value={isBarcode} onChange={(e) => setIsBarcode(e.target.checked)} />}
                  label="Generate Barcode"
                />
              )}

              {!product_id && (
                <FuseInformation
                  content={"Select this option to generate a new barcode for this product. Keep this unselected if the product already have barcode but it is not available with you now, you can attach barcode whenever a product barcode is available with you."}
                />
              )}
            </div>
          )
        }
      />
    </form>
  )
}

export default ProductForm