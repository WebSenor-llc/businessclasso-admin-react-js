import {
  Autocomplete,
  CircularProgress,
  Checkbox,
  FormControlLabel,
  TextField,
  FormControl,
  RadioGroup,
  Radio,
  Typography,
  Button,
  InputAdornment,
  Tooltip,
} from "@mui/material";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { Controller, useForm } from "react-hook-form";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import React, { useEffect, useState } from "react";
import FuseLoading from "@fuse/core/FuseLoading";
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
import AppConfig from "src/utils/appConfig";
import ProductVideo from "./ProductVideo";
import {
  calculateExclusivePrice,
  reverseCalculate,
} from "src/utils/calculateGSTPrice";
import CreateHSNCode from "./CreateHSNCode";
import dayjs from "dayjs";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import ProductCatelogue from "./ProductCatelogue";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import { schema } from "./schema";

const defaultValues = {
  type: "Product",
  product_id: "",
  productImages: [],
  productVideos: [],
  name: { id: "", label: "" },
  unit_id: { id: "", label: "" },
  category_id: { id: "", label: "" },
  hsn_code: { id: "", label: "" },
  catalog: null,
  is_online: false,
  tax: {
    id: "",
    label: "",
  },
  tax_type: "exclusive",
  cashback_type: "Fixed",
  is_purchase_required: 1,
};

function ProductForm() {
  const { t } = useTranslation("manage-products");
  const navigate = useNavigate();
  const { user } = store.getState();
  const { product_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [productData, setProductData] = useState(null);
  const [noDataFound, setNoDataFound] = useState(false);
  const [productImages, setProductImages] = useState([]);
  const [productVideos, setProductVideos] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [productOptionsLoad, setProductOptionsLoad] = useState(false);
  const [productOptions, setProductOptions] = useState([]);
  const [debounceTime, setDebounceTime] = useState(null);
  const [isProductSearched, setIsProductSearched] = useState(false);
  const [hsnCodeOptions, setHsnCodeOptions] = useState([]);
  const [hsnCodeLoading, setHsnCodeLoading] = useState(false);
  const [isBarcode, setIsBarcode] = useState(false);
  const [units, setUnits] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isRefresh, setIsRefresh] = useState(false);
  const [unitSuggestion, setUnitSuggestion] = useState(true);
  const [unitCreating, setUnitCreating] = useState(false);
  const [categorySuggestion, setCategorySuggestion] = useState("");
  const [showHsnModal, setShowHsnModal] = useState(false);
  const [catelogue, setCatelogue] = useState(null);
  const {
    handleSubmit,
    watch,
    reset,
    control,
    setValue,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues,
    resolver: yupResolver(schema),
  });

  const storeId = user?.data?.selected_store?.id;

  const getProductDetail = () => {
    setLoading(true);
    apiService
      .getProductById(product_id)
      .then((res) => {
        if (res?.code == 200) {
          if (!res?.data) {
            setNoDataFound(true);
          } else {
            setProductData(res?.data);
            const tempImgs = [];
            const tempVids = [];
            let catlg = null;

            res?.data?.images?.forEach((item) => {
              if (item?.type == "image") {
                tempImgs.push({ url: item?.image_src, primary_key: item?.id });
              }
              if (item?.type == "video") {
                tempVids.push({ url: item?.image_src, primary_key: item?.id });
              }
              if (item?.type == "catalog") {
                catlg = { id: item?.id, url: item?.image_src };
              }
            });
            setProductImages(tempImgs);
            setValue("productImages", tempImgs);
            if (catlg) {
              setValue("catelog", catlg);
              setCatelogue(catlg);
            }

            setProductVideos(tempVids);
            setValue("productVideos", tempVids);

            setValue("type", res?.data?.type);
            setValue("unit_id", {
              id: res?.data?.unit?.id || "",
              label: res?.data?.unit?.name || "",
            });
            setValue("short_name", res?.data?.short_name || "");
            setValue("hsn_code", {
              id: res?.data?.hsn_code || "",
              label: res?.data?.hsn_code || "",
            });
            setValue("category_id", {
              id: res?.data?.category?.id || "",
              label: res?.data?.category?.name || "",
            });
            setValue("name", {
              id: res?.data?.name || "",
              label: res?.data?.name || "",
            });
            if (res?.data?.master_product?.barcode_no) {
              setValue("barcode_no", res?.data?.master_product?.barcode_no);
            }

            setValue("is_online", res?.data?.is_online == 0 ? true : false);

            setValue("is_purchase_required", res?.data?.is_purchase_required);

            if (
              res?.data?.type == "Service" ||
              res?.data?.is_purchase_required === 0
            ) {
              setValue("price", res?.data?.price || "");
              setValue("tax_type", "exclusive");
              setValue("tax", {
                id: res?.data?.tax_value || "",
                label: res?.data?.tax_value || "",
              });
              setValue("cashback_value", res?.data?.cashback_value || "");
              setValue("cashback_type", res?.data?.cashback_type || "Fixed");
              calculateServicePrice();
            }
          }
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => setLoading(false));
  };

  const getUnits = async () => {
    try {
      const response = await apiService.getUnitsStoreId(
        user?.data?.selected_store?.id
      );
      if (response?.code == 200) {
        const temp =
          response?.data?.map((el) => ({
            id: el?.id,
            label: el?.name,
          })) || [];
        setUnits(temp);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleCreateUnit = async () => {
    setUnitCreating(true);
    try {
      const payload = new FormData();
      payload.append(`unit[0][name]`, unitSuggestion);
      payload.append("store_id", user?.data?.selected_store?.id);
      const response = await apiService.createUnits(payload);
      if (response?.data?.code == 200) {
        setIsRefresh(true);
        setUnitSuggestion("");
        setValue("unit_id", {
          id: response?.data?.data?.id,
          label: unitSuggestion,
        });
      }
    } catch (error) {
      console.log(error);
    } finally {
      setUnitCreating(false);
    }
  };

  const handleCreateCategory = async () => {
    setUnitCreating(true);
    try {
      const payload = new FormData();
      payload.append(`category[0][type]`, watch("type"));
      payload.append(`category[0][name]`, categorySuggestion);
      payload.append(`category[0][store_id]`, user?.data?.selected_store?.id);
      const response = await apiService.createProductCategory(payload);
      if (response?.code == 200) {
        setIsRefresh(true);
        setCategorySuggestion("");
        setValue("category_id", {
          id: response?.data?.id,
          label: categorySuggestion,
        });
      }
    } catch (error) {
      console.log(error);
    } finally {
      setUnitCreating(false);
    }
  };

  const onSubmit = (data) => {
    setLoading(true);
    const _form = new FormData();
    _form.append("store_id", user?.data?.selected_store?.id);
    _form.append("type", data?.type);
    _form.append("status", "Active");
    if (data?.type == "Product") {
      _form.append("is_barcode", data?.barcode_no || isBarcode ? 1 : 0);
    }
    _form.append("category_id", data?.category_id?.id);
    _form.append("unit_id", data?.unit_id?.id);
    _form.append("hsn_code", data?.hsn_code?.id);
    _form.append("name", data?.name?.label);
    _form.append("short_name", data?.short_name || "");

    _form.append("is_online", data?.is_online ? 0 : 1);

    if (catelogue && !catelogue?.id) {
      _form.append("catalog", data?.catalog);
    }

    _form.append("is_purchase_required", data?.is_purchase_required);

    if (data?.type == "Service" || data?.is_purchase_required === 0) {
      _form.append("price", data?.price);
      _form.append("tax_type", "exclusive");
      _form.append("tax_value", data?.tax?.id);
      _form.append("cashback_value", data?.cashback_value);
      _form.append("cashback_type", data?.cashback_type);
    }

    if (data?.master_product_id) {
      _form.append("master_product_id", data?.master_product_id);
    }
    if (data?.barcode_no && !product_id && data?.type == "Product") {
      _form.append("barcode_no", data?.barcode_no);
    }

    productImages?.forEach((item, index) => {
      if (!item?.primary_key) {
        _form.append(`image[${index}]`, item?.url);
      }
    });

    productVideos?.forEach((item, index) => {
      if (!item?.primary_key) {
        _form.append(`video[${index}]`, item?.url);
      }
    });

    if (!product_id) {
      apiService
        .createProduct(_form)
        .then((res) => {
          if (res?.code === 200) {
            store.dispatch(
              showMessage({ message: res?.message, variant: "success" })
            );
            navigate(-1);
          }
        })
        .catch((error) => console.log(error))
        .finally(() => setLoading(false));
    } else {
      _form.append("_method", "PUT");
      apiService
        .updateProduct(productData?.id, _form)
        .then((res) => {
          if (res?.code === 200) {
            store.dispatch(
              showMessage({ message: res?.message, variant: "success" })
            );
            navigate(-1);
          }
        })
        .catch((error) => console.log(error))
        .finally(() => setLoading(false));
    }
  };

  function handleSearchProduct(searchedText, type) {
    if (debounceTime) {
      clearTimeout(debounceTime);
    }

    if (searchedText?.length) {
      if (type == "product" || searchedText?.length > 5) {
        if (type == "barcode") {
          setProductsLoading(true);
        } else {
          setProductOptionsLoad(true);
        }
        setDebounceTime(
          setTimeout(() => {
            apiService
              .searchMasterProduct(
                user?.data?.selected_store?.id,
                searchedText,
                watch("type")
              )
              .then((res) => {
                if (res?.code == 200) {
                  if (type == "barcode") {
                    if (res?.data?.length > 0) {
                      setIsProductSearched(true);
                      handleSelectProduct(res?.data?.[0]);
                    } else {
                      setValue("master_product_id", "");
                      store.dispatch(
                        showMessage({
                          message: t("NOPRODUCTFOUND"),
                          variant: "error",
                        })
                      );
                    }
                  } else {
                    if (res?.data?.length > 0) {
                      setIsProductSearched(true);
                      const tempProducts = [];
                      res?.data?.forEach((item) => {
                        tempProducts.push({
                          id: item?.id,
                          label: item?.name,
                          value: item,
                        });
                      });
                      setProductOptions(tempProducts);
                    } else {
                      setValue("master_product_id", "");
                      setValue("name", { id: "", label: searchedText });
                      setProductOptions([]);
                    }
                  }
                }
              })
              .catch((error) => console.log(error))
              .finally(() => {
                setProductsLoading(false);
                setProductOptionsLoad(false);
              });
          }, 1500)
        );
      } else {
        setIsProductSearched(false);
      }
    } else {
      setProductsLoading(false);
      setProductOptionsLoad(false);
      setProductOptions([]);
    }
  }

  function searchHsnCode(searchedText) {
    if (debounceTime) {
      clearTimeout(debounceTime);
    }
    setDebounceTime(
      setTimeout(() => {
        if (!searchedText) {
          setHsnCodeLoading(false);
          setHsnCodeOptions([]);
          return;
        } else if (searchedText?.length >= 3) {
          apiService
            .searchHSNCode(searchedText)
            .then((res) => {
              if (res?.code == 200) {
                const temp = [];
                res?.data?.forEach((item) => {
                  temp.push({ id: item?.code, label: item?.code });
                });
                setHsnCodeOptions(temp);
              }
            })
            .catch((error) => console.log(error))
            .finally(() => setHsnCodeLoading(false));
        }
      }, 1000)
    );
  }

  function handleSelectProduct(product) {
    setValue("name", { id: "", label: product?.name || "" });
    setValue("short_name", product?.short_name || "");
    setValue("hsn_code", {
      id: product?.hsn_code || "",
      label: product?.hsn_code || "",
    });
    setValue("category_id", {
      id: product?.category?.id || "",
      label: product?.category?.name || "",
    });
    const unit =
      product?.store_product?.[0]?.purchase_item_all?.[0]?.unit_data ||
      product?.unit;
    setValue("unit_id", { id: unit?.id || "", label: unit?.name || "" });
    setValue("master_product_id", product?.id);
    setValue("barcode_no", product?.barcode_no || "");

    const tempImgs = [];
    const tempVids = [];
    let catlg = null;

    product?.images?.forEach((item) => {
      if (item?.type == "image") {
        tempImgs.push({ url: item?.image_src, primary_key: item?.id });
      }
      if (item?.type == "video") {
        tempVids.push({ url: item?.image_src, primary_key: item?.id });
      }
      if (item?.type == "catalog") {
        catlg = { id: item?.id, url: item?.image_src };
      }
    });

    if (catlg) {
      setValue("catelog", catlg);
      setCatelogue(catlg);
    }
    setProductImages(tempImgs);
    setValue("productImages", tempImgs);
    setProductVideos(tempVids);
    setValue("productVideos", tempVids);
  }

  const calculateServicePrice = () => {
    const parsedAmount = parseFloat(getValues("price"));
    const parsedTax = parseFloat(getValues("tax.id")) || 0;
    const taxType = getValues("tax_type");

    let per_unit_price = 0;
    let tax_value = 0;

    if (taxType == "exclusive") {
      per_unit_price = isNaN(parsedAmount)
        ? 0
        : calculateExclusivePrice(parsedAmount, parsedTax);
      tax_value = (parsedAmount * parsedTax) / 100;
    } else {
      per_unit_price = isNaN(parsedAmount)
        ? 0
        : reverseCalculate(parsedAmount, parsedTax);
      tax_value = (per_unit_price * parsedTax) / 100;
    }

    setValue("tax_value", tax_value || 0);
    setValue("per_unit_price", parseFloat(per_unit_price)?.toFixed(2));
  };

  const handleSearchCategory = (search) => {
    if (debounceTime) {
      clearTimeout(debounceTime);
    }

    setDebounceTime(
      setTimeout(async () => {
        try {
          const type = watch("type");

          const response = await apiService.searchCategory(
            storeId,
            search ? search?.trim() : "",
            type
          );

          if (response?.code === 200) {
            const temp =
              response?.data?.map((el) => ({
                id: el?.id,
                label: el?.name,
              })) || [];

            if (temp?.length) {
              setCategories(temp);
            } else {
              setCategorySuggestion(search?.trim());
            }
          }
        } catch (error) {
          console.log(error);
        }
      }, 1500)
    );
  };

  useEffect(() => {
    if (product_id) {
      getProductDetail();
      setValue("product_id", product_id);
    }
    getUnits();
    handleSearchCategory("");
  }, []);

  useEffect(() => {
    if (isRefresh) {
      getUnits();
      handleSearchCategory();
      setIsRefresh(false);
    }
  }, [isRefresh]);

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
            helpVideoType={"product_service"}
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

              <ProductVideo
                t={t}
                setValue={setValue}
                productVideos={productVideos}
                setProductVideos={setProductVideos}
              />

              <ProductCatelogue
                t={t}
                setValue={setValue}
                catelogue={catelogue}
                setCatelogue={setCatelogue}
              />

              <div className="mt-10 flex gap-5">
                {!product_id && (
                  <div className="flex gap-10 items-center">
                    <div className="font-medium text-lg">
                      {t("selecttype")} :{" "}
                    </div>
                    <FormControl>
                      <RadioGroup
                        row
                        value={watch("type")}
                        defaultValue="Product"
                        onChange={(ev) => {
                          const newType = ev.target.value;

                          setValue("type", newType);
                          reset({
                            type: newType,
                            cashback_type: "Fixed",
                            tax_type: "exclusive",
                            tax: { id: "", label: "" },
                          });
                          setIsRefresh(true);
                        }}
                      >
                        <FormControlLabel
                          value="Product"
                          label={t("product")}
                          control={<Radio />}
                        />
                        <FormControlLabel
                          value="Service"
                          label={t("service")}
                          control={<Radio />}
                        />
                      </RadioGroup>
                    </FormControl>
                  </div>
                )}

                <div>
                  <Controller
                    name="is_online"
                    defaultValue=""
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <FormControlLabel
                        label={t("hideonline")}
                        control={
                          <Checkbox
                            checked={value}
                            onChange={(ev) => onChange(ev.target.checked)}
                          />
                        }
                      />
                    )}
                  />
                </div>
              </div>

              <div className="grid gap-10 lg:grid-cols-3 mt-10">
                {product_id &&
                  productData?.master_product?.barcode_no &&
                  watch("type") == "Product" && (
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
                            readOnly: true,
                          }}
                        />
                      )}
                    />
                  )}

                {!isBarcode && !product_id && watch("type") == "Product" && (
                  <Controller
                    name="barcode_no"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        onChange={(e) => {
                          field.onChange(e);
                          handleSearchProduct(e.target.value, "barcode");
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
                          ),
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
                      disablePortal={false}
                      forcePopupIcon={true}
                      loading={Boolean(productOptionsLoad)}
                      value={value || null}
                      options={productOptions}
                      filterOptions={(options) => options}
                      isOptionEqualToValue={(option, value) =>
                        option.label === value.label
                      }
                      onChange={(event, item) => {
                        if (item) {
                          onChange(item);
                          handleSelectProduct(item?.value);
                        }
                      }}
                      onInputChange={(event, newInputValue, reason) => {
                        if (reason === "input") {
                          handleSearchProduct(newInputValue, "product");
                          setValue("name", { id: "", label: newInputValue });
                        }
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          className="mx-4 mt-8 mb-16"
                          label={
                            watch("type") == "Product"
                              ? t("PRODUCTNAME")
                              : t("SERVICENAME")
                          }
                          error={errors?.name?.label || ""}
                          helperText={errors?.name?.label?.message || ""}
                          InputProps={{
                            ...params.InputProps,
                            endAdornment:
                              watch("type") == "Product" ? (
                                <InputAdornment position="end">
                                  <Tooltip title="‘First it should be Brand name, then Company name and then its short features’">
                                    <HelpOutlineIcon fontSize="small" />
                                  </Tooltip>
                                </InputAdornment>
                              ) : null,
                          }}
                        />
                      )}
                    />
                  )}
                />

                <div className="mx-4 mt-8 mb-16">
                  <Controller
                    defaultValue=""
                    name="category_id"
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <Autocomplete
                        disablePortal
                        value={value}
                        options={categories}
                        inputValue={categorySuggestion}
                        onChange={(_, val) => onChange(val)}
                        onInputChange={(_, newInputValue) => {
                          setCategorySuggestion(newInputValue);
                          handleSearchCategory(newInputValue);
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label={t("CATEGORY")}
                            error={
                              !watch("category_id")?.label &&
                              Boolean(errors?.category_id?.id?.message)
                            }
                            helperText={
                              !watch("category_id")?.label
                                ? errors?.category_id?.id?.message
                                : ""
                            }
                          />
                        )}
                        noOptionsText={
                          <Button
                            size="small"
                            color="secondary"
                            disabled={unitCreating}
                            onClick={() =>
                              categorySuggestion ? handleCreateCategory() : ""
                            }
                          >
                            {unitCreating ? "Please wait" : "Create"}
                          </Button>
                        }
                      />
                    )}
                  />
                </div>

                <Controller
                  name="short_name"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label={
                        watch("type") == "Product"
                          ? t("ADDITIONALPRODUCTINFORMATION")
                          : t("ADDITIONALSERVICEINFORMATION")
                      }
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
                    defaultValue=""
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <Autocomplete
                        disablePortal
                        options={units}
                        value={value}
                        inputValue={unitSuggestion}
                        onChange={(ev, val) => onChange(val)}
                        onInputChange={(ev, value) => setUnitSuggestion(value)}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label={t("UNIT")}
                            error={errors?.unit_id?.id?.message || ""}
                            helperText={errors?.unit_id?.id?.message || ""}
                          />
                        )}
                        noOptionsText={
                          <Button
                            size="small"
                            color="secondary"
                            disabled={unitCreating}
                            onClick={() =>
                              unitSuggestion ? handleCreateUnit() : ""
                            }
                          >
                            {unitCreating ? "Please wait" : "Create"}
                          </Button>
                        }
                      />
                    )}
                  />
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
                        onChange(item);
                      }}
                      value={value}
                      onInputChange={(event, newInputValue) => {
                        setHsnCodeLoading(true);
                        searchHsnCode(newInputValue);
                      }}
                      className="w-full mx-4 mt-8 mb-16"
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label={
                            watch("type") == "Product"
                              ? t("SEARCHHSNCODEOPTIONAL")
                              : t("SEARCHSACCODEOPTIONAL")
                          }
                          fullWidth
                          error={!!errors?.hsn_code?.id}
                          helperText={
                            errors?.hsn_code?.id
                              ? errors?.hsn_code?.id?.message
                              : null
                          }
                        />
                      )}
                      noOptionsText={
                        <Button
                          size="small"
                          color="secondary"
                          onClick={() => setShowHsnModal(true)}
                        >
                          Create
                        </Button>
                      }
                    />
                  )}
                />
              </div>

              {(watch("type") == "Service" ||
                watch("is_purchase_required") === 0) && (
                <div className="grid gap-10 sm:grid-cols-3 mt-5">
                  <div className="w-full">
                    <Controller
                      name="price"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          type="number"
                          label="Price"
                          onChange={(ev) => {
                            field.onChange(ev);
                            calculateServicePrice();
                          }}
                          fullWidth
                          error={errors?.price?.message}
                          helperText={errors?.price?.message}
                        />
                      )}
                    />
                    {watch("price") && (
                      <Typography className="mt-5 text-sm font-medium">
                        {t("PERUNITPRICE")} = {watch("per_unit_price") || 0}
                      </Typography>
                    )}
                  </div>

                  {user?.data?.selected_store?.is_exempted != 1 &&
                    user?.data?.selected_store?.type_of_ownership ==
                      AppConfig.store_register_id && (
                      <div>
                        <Controller
                          name={"tax"}
                          defaultValue=""
                          control={control}
                          render={({ field: { onChange, value } }) => (
                            <DropdownPagination
                              label={t("TAX")}
                              onChange={(event, item) => {
                                onChange(item);
                                calculateServicePrice();
                              }}
                              value={value}
                              resource={`tax?store_id=${user?.data?.selected_store?.id}`}
                              errors={Boolean(errors?.tax?.id)}
                              helperText={errors?.tax?.id?.message}
                            />
                          )}
                        />
                        <FuseCreateButton
                          title={"Create Tax"}
                          url={"/apps/tax/form"}
                        />
                      </div>
                    )}

                  <div className="w-full">
                    <Controller
                      name={"cashback_value"}
                      defaultValue=""
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          label={
                            watch("cashback_type") == "Fixed"
                              ? t("FIXCASHBACKINFLAT")
                              : t("FIXCASHBACKINPERCENT")
                          }
                          type="number"
                          variant="outlined"
                          className="w-full"
                          error={Boolean(errors?.cashback_value)}
                          helperText={errors?.cashback_value?.message}
                        />
                      )}
                    />

                    <FormControl>
                      <Controller
                        name="cashback_type"
                        control={control}
                        defaultValue={watch("cashback_type")}
                        render={({ field: { onChange, value } }) => (
                          <RadioGroup
                            row
                            className="flex-nowrap"
                            aria-labelledby="demo-row-radio-buttons-group-label"
                            value={value}
                            onChange={(e) => {
                              onChange(e.target.value);
                              setValue("cashback_value", "");
                            }}
                          >
                            <FormControlLabel
                              value="Fixed"
                              control={<Radio />}
                              label={
                                <Typography className="text-sm">
                                  {t("FIXED")}
                                </Typography>
                              }
                            />
                            <FormControlLabel
                              value="Percent"
                              control={<Radio />}
                              label={
                                <Typography className="text-sm">
                                  {t("INPERCENT")}
                                </Typography>
                              }
                            />
                          </RadioGroup>
                        )}
                      />
                    </FormControl>
                  </div>
                </div>
              )}

              {watch("type") == "Product" && (
                <div>
                  <div className="flex items-center gap-10">
                    {!product_id && (
                      <FormControlLabel
                        control={
                          <Checkbox
                            value={isBarcode}
                            onChange={(e) => setIsBarcode(e.target.checked)}
                          />
                        }
                        label={t("GENERATEBARCODE")}
                      />
                    )}

                    <Controller
                      name="is_purchase_required"
                      control={control}
                      render={({ field }) => (
                        <FormControlLabel
                          label="Purchase Not Required"
                          control={
                            <Checkbox
                              checked={Boolean(field.value === 0)}
                              onChange={(e) =>
                                field.onChange(e.target.checked ? 0 : 1)
                              }
                            />
                          }
                        />
                      )}
                    />
                  </div>
                  {!product_id && (
                    <FuseInformation content={t("GENERATEBARCODEMSG")} />
                  )}
                </div>
              )}
            </div>
          )
        }
      />

      {showHsnModal && (
        <CreateHSNCode
          show={showHsnModal}
          setShow={setShowHsnModal}
          setValue={setValue}
          type={watch("type")}
        />
      )}
    </form>
  );
}

export default ProductForm;
