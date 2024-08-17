import FusePageCarded from "@fuse/core/FusePageCarded";
import { Controller, useForm } from "react-hook-form";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import React, { useEffect, useState } from "react";
import FuseLoading from "@fuse/core/FuseLoading";
import { Autocomplete, CircularProgress, Checkbox, FormControlLabel, TextField, } from "@mui/material";
import apiService from "src/app/services/apiService/apiService";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import { useParams } from "react-router-dom";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FuseCreateButton from "src/app/common/common-create-button/FuseCreateButton";
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination";
import FuseInformation from "src/app/common/information/FuseInformation";
import ProductImages from "./ProductImages";
import { useTranslation } from "react-i18next";
import { ProductSchema } from "../../schema";

const defaultValues = {
  product_id: "",
  productImages: [],
  name: { id: '', label: '' },
  unit_id: { id: '', label: '' },
  category_id: { id: "", label: "" },
  hsn_code: { id: "", label: "" },
};

function ProductForm() {
  const { t } = useTranslation("manage-products")
  const navigate = useNavigate();
  const { user } = store.getState()
  const { product_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [productData, setProductData] = useState(null)
  const [noDataFound, setNoDataFound] = useState(false);
  const [productImages, setProductImages] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false)
  const [productOptionsLoad, setProductOptionsLoad] = useState(false)
  const [productOptions, setProductOptions] = useState([])
  const [debounceTime, setDebounceTime] = useState(null)
  const [isProductSearched, setIsProductSearched] = useState(false)
  const [hsnCodeOptions, setHsnCodeOptions] = useState([])
  const [hsnCodeLoading, setHsnCodeLoading] = useState(false)
  const [isBarcode, setIsBarcode] = useState(false)
  const { handleSubmit, control, setValue, formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues,
    resolver: yupResolver(ProductSchema),
  });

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
          setValue("unit_id", { id: res?.data?.unit?.id || "", label: res?.data?.unit?.name || "" })
          setProductImages(temp)
          setValue("short_name", res?.data?.short_name || "")
          setValue("hsn_code", { id: res?.data?.hsn_code || '', label: res?.data?.hsn_code || '' })
          setValue("productImages", temp)
          setValue("category_id", {
            id: res?.data?.category?.id || "",
            label: res?.data?.category?.name || "",
          });
          setValue("name", {id: res?.data?.name || "", label: res?.data?.name || "",});
          if (res?.data?.master_product?.barcode_no) {
            setValue("barcode_no", res?.data?.master_product?.barcode_no)
          }
        }
      }
    }).catch((error) => {
      console.log(error);
    }).finally(() => setLoading(false));
  };

  useEffect(() => {
    if (product_id) {
      getProductDetail();
      setValue("product_id", product_id);
    }
  }, []);

  const onSubmit = (data) => {
    setLoading(true);
    const _form = new FormData();
    _form.append('store_id', user?.data?.selected_store?.id)
    _form.append("type", "Product")
    _form.append("status", "Active")
    _form.append('is_barcode', (data?.barcode_no || isBarcode) ? 1 : 0)
    _form.append("category_id", data?.category_id?.id)
    _form.append("unit_id", data?.unit_id?.id)
    _form.append("hsn_code", data?.hsn_code?.id)
    _form.append("name", data?.name?.label)
    _form.append("short_name", data?.short_name || "")
    if (data?.master_product_id) {
      _form.append("master_product_id", data?.master_product_id)
    }
    if (data?.barcode_no && !product_id) {
      _form.append("barcode_no", data?.barcode_no)
    }
    productImages?.map((item, index) => {
      if (!item?.primary_key) {
        _form.append(`image[${index}]`, item?.url)
      }
    })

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
      }).catch((error) => console.log(error)).finally(() => setLoading(false));
    }
  };

  function handleSearchProduct(searchedText, type) {
    if (debounceTime) {
      clearTimeout(debounceTime)
    }
    if (type == "product" || searchedText?.length > 5) {
      if (type == "barcode") {
        setProductsLoading(true)
      } else {
        setProductOptionsLoad(true)
      }
      setDebounceTime(
        setTimeout(() => {
          apiService.searchMasterProduct(user?.data?.selected_store?.id, searchedText, "Product").then(res => {
            if (res?.code == 200) {
              if (type == "barcode") {
                if (res?.data?.length > 0) {
                  setIsProductSearched(true)
                  handleSelectProduct(res?.data?.[0])
                } else {
                  setValue("master_product_id", "")
                  store.dispatch(showMessage({ message: t("NOPRODUCTFOUND"), variant: 'error' }))
                }
              } else {
                if (res?.data?.length > 0) {
                  setIsProductSearched(true)
                  const tempProducts = []
                  res?.data?.forEach(item => {
                    tempProducts.push({
                      id: item?.id,
                      label: item?.name,
                      value: item,
                    })
                  })
                  setProductOptions(tempProducts)
                } else {
                  setValue("master_product_id", "")
                  setValue("name", { id: "", label: searchedText })
                  setProductOptions([])
                }
              }
            }
          }).catch(error => console.log(error)).finally(() => {
            setProductsLoading(false)
            setProductOptionsLoad(false)
          })
        }, 1500)
      )
    } else {
      setIsProductSearched(false)
    }
  }

  function searchHsnCode(searchedText) {
    if (debounceTime) {
      clearTimeout(debounceTime)
    }
    setDebounceTime(
      setTimeout(() => {
        if (!searchedText) {
          setHsnCodeLoading(false)
          setHsnCodeOptions([])
          return
        } else if (searchedText?.length >= 3) {
          apiService.searchHSNCode(searchedText).then(res => {
            if (res?.code == 200) {
              const temp = []
              res?.data?.forEach(item => {
                temp.push({ id: item?.code, label: item?.code })
              })
              setHsnCodeOptions(temp)
            }
          }).catch(error => console.log(error)).finally(() => setHsnCodeLoading(false))
        }
      }, 1000)
    )
  }

  function handleSelectProduct(product) {
    setValue("name", { id: "", label: product?.name })
    setValue("short_name", product?.short_name || '')
    setValue("hsn_code", { id: product?.hsn_code || '', label: product?.hsn_code || '' })
    const unit = product?.store_product?.[0]?.purchase_item_all?.[0]?.unit_data
    setValue("unit_id", { id: unit?.id || '', label: unit?.name || '' })
    setValue("master_product_id", product?.id)
    setValue("barcode_no", product?.barcode_no || '')
  }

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
              <ProductImages
                t={t}
                errors={errors}
                setValue={setValue}
                productImages={productImages}
                setProductImages={setProductImages}
              />

              <div className="grid gap-10 lg:grid-cols-3 mt-10">
                {product_id && productData?.master_product?.barcode_no && (
                  <Controller
                    name="barcode_no"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        label={t("BARCODENUMBER")}
                        type="text"
                        variant="outlined"
                        InputProps={{
                          readOnly: true
                        }}
                      />
                    )}
                  />
                )}

                {!product_id && (
                  <Controller
                    name="barcode_no"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        onChange={(e) => {
                          field.onChange(e)
                          handleSearchProduct(e.target.value, "barcode")
                        }}
                        className="mx-4 mt-8 mb-16"
                        label={t("SEARCHPRODUCTBYBARCODE")}
                        type="text"
                        variant="outlined"
                        autoFocus
                        error={errors?.barcode_no || ""}
                        helperText={errors?.barcode_no?.message || ""}
                        InputProps={{
                          endAdornment: (
                            <React.Fragment>
                              {productsLoading ? (
                                <CircularProgress color="inherit" size={20} />
                              ) : null}
                            </React.Fragment>
                          )
                        }}
                      />
                    )}
                  />
                )}

                <Controller
                  name="name"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Autocomplete
                      freeSolo
                      disablePortal
                      value={value}
                      loading={Boolean(productOptionsLoad)}
                      options={productOptions}
                      filterOptions={(option) => option}
                      onChange={(event, item) => {
                        onChange(item)
                        handleSelectProduct(item?.value)
                      }}
                      onInputChange={(event, newInputValue) => {
                        if (newInputValue?.length > 0 && event?.target?.value === newInputValue) {
                          handleSearchProduct(newInputValue, "product")
                          setValue("name", { id: "", label: newInputValue })
                        }
                        //  else {
                        //   setValue("name", { id: "", label: "" })
                        // }
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          className="mx-4 mt-8 mb-16"
                          label={t("PRODUCTNAME")}
                          error={errors?.name?.label || ""}
                          helperText={errors?.name?.label?.message || ""}
                        />
                      )}
                    />
                  )}
                />

                <div className="mx-4 mt-8 mb-16">
                  <Controller
                    name="category_id"
                    defaultValue={""}
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <DropdownPagination
                        label={t("CATEGORY")}
                        onChange={(event, newValue) => {
                          onChange(newValue);
                        }}
                        value={value}
                        resource="category"
                        productCategory
                        errors={errors?.category_id?.id?.message || ""}
                        helperText={errors?.category_id?.id?.message || ""}
                      />
                    )}
                  />
                  <FuseCreateButton title={"Create Category"} url={"/apps/product-category/form"} />
                </div>

                <Controller
                  name="short_name"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label={t("ADDITIONALPRODUCTINFORMATION")}
                      type="text"
                      variant="outlined"
                      error={errors?.short_name || ""}
                      helperText={errors?.short_name?.message || ""}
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
                        label={t("UNIT")}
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

                  <FuseCreateButton title={t("CREATEUNIT")} url={"/apps/units/form"} />
                </div>

                <Controller
                  name="hsn_code"
                  defaultValue=""
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Autocomplete
                      loading={hsnCodeLoading}
                      options={hsnCodeOptions}
                      onChange={(event, item) => {
                        onChange(item)
                      }}
                      value={value}
                      onInputChange={(event, newInputValue) => {
                        setHsnCodeLoading(true)
                        searchHsnCode(newInputValue)
                      }}
                      className="w-full mx-4 mt-8 mb-16"
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label={t("SEARCHHSNCODEOPTIONAL")}
                          fullWidth
                          error={!!errors?.hsn_code?.id}
                          helperText={errors?.hsn_code?.id ? errors?.hsn_code?.id?.message : null}
                        />
                      )}
                    />
                  )}
                />
              </div>

              {!isProductSearched && !product_id && (
                <FormControlLabel
                  control={<Checkbox value={isBarcode} onChange={(e) => setIsBarcode(e.target.checked)} />}
                  label={t("GENERATEBARCODE")}
                />
              )}

              {!product_id && (
                <FuseInformation
                  content={t("GENERATEBARCODEMSG")}
                />
              )}
            </div>
          )
        }
      />
    </form>
  );
}

export default ProductForm;
