import { yupResolver } from "@hookform/resolvers/yup";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { schema, defaultValues } from "./options";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FusePageCarded from "@fuse/core/FusePageCarded";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { showMessage } from "app/store/fuse/messageSlice";
import {
  Box,
  Typography,
  FormHelperText,
  TextField,
  Autocomplete,
  Button,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import { lighten } from "@mui/system";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import apiService from "src/app/services/apiService/apiService";
import FuseCreateButton from "src/app/common/common-create-button/FuseCreateButton";
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination";
import FuseInformation from "src/app/common/information/FuseInformation";
import { useTranslation } from "react-i18next";
import {
  calculateExclusivePrice,
  reverseCalculate,
} from "src/utils/calculateGSTPrice";

function ServicesForm() {
  const { t } = useTranslation("manage-service");
  const navigate = useNavigate();
  const { user } = store.getState();
  const { service_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [noDataFound, setNoDataFound] = useState(false);
  const [images, setImages] = useState([]);
  const [isImageDeleting, setIsImageDeleting] = useState(false);
  const [debounceTime, setDebounceTime] = useState(null);
  const [hsnCodeOptions, setHsnCodeOptions] = useState([]);
  const [hsnCodeLoading, setHsnCodeLoading] = useState(false);
  const {
    watch,
    handleSubmit,
    getValues,
    control,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues,
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (service_id) {
      getServiceData();
    }
  }, []);

  function getServiceData() {
    setLoading(true);
    apiService
      .getProductById(service_id)
      .then((res) => {
        if (res?.code == 200) {
          if (!res?.data) {
            setNoDataFound(true);
          } else {
            const temp = [];
            res?.data?.images?.map((item) => {
              temp.push({ url: item?.image_src, primary_key: item?.id });
            });
            setImages(temp);
            setValue("images", temp);
            setValue("name", res?.data?.name);
            setValue("hsn_code", {
              id: res?.data?.hsn_code || "",
              label: res?.data?.hsn_code || "",
            });
            setValue("short_name", res?.data?.short_name);
            setValue("category_id", {
              id: res?.data?.category?.id || "",
              label: res?.data?.category?.name || "",
            });
            setValue("price", res?.data?.price);
            setValue("tax", {
              id: res?.data?.tax_value,
              label: res?.data?.tax_value,
            });
            setValue("tax_type", res?.data?.tax_type);
            setValue("cashback_type", res?.data?.cashback_type);
            setValue("cashback_value", res?.data?.cashback_value);
            calculateServicePrice()
          }
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  }

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      const file = e.target.files[0];
      const temp = [...images];
      if (images.length < 5) {
        temp.push({ url: file, primary_key: "" });
        setImages(temp);
        setValue("images", temp);
      } else {
        store.dispatch(
          showMessage({ message: t("SERVICEIMAGELIMIT"), variant: "error" })
        );
      }
    }
  };

  const handleRemoveImage = (item, index) => {
    if (!item?.primary_key) {
      const updated = images?.filter((element, key) => index != key && element);
      setImages(updated);
    } else {
      setIsImageDeleting(true);
      apiService
        .deleteProductImage(item?.primary_key)
        .then((res) => {
          if (res?.code == 200) {
            const updated = images?.filter(
              (element, key) => index != key && element
            );
            setImages(updated);
            store.dispatch(
              showMessage({ message: res?.message, variant: "success" })
            );
          }
        })
        .catch((error) => console.log(error))
        .finally(() => setIsImageDeleting(false));
    }
  };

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

  function onSubmit(data) {
    setLoading(true);
    const _payload = new FormData();
    images?.map((image, index) => {
      if (!image?.primary_key) {
        _payload.append(`image[${index}]`, image?.url);
      }
    });
    _payload.append("store_id", user?.data?.selected_store?.id);
    _payload.append("type", "Service");
    _payload.append("status", "Active");
    
    for (const key in data) {
      if (key != "images") {
        if (key == "category_id" || key == "hsn_code") {
          _payload.append(key, data?.[key]?.id);
        } else if (key == "tax") {
          _payload.append("tax_value", data?.[key]?.id);
        } else if (
          key != "tax_value" &&
          key != "per_unit_price" &&
          data?.[key]
        ) {
          _payload.append(key, data?.[key]);
        }
      }
    }
    
    if (!service_id) {
      apiService
        .createProduct(_payload)
        .then((res) => {
          if (res?.code == 200) {
            navigate(-1);
            store.dispatch(
              showMessage({ message: res?.message, variant: "success" })
            );
          }
        })
        .catch((error) => console.log(error))
        .finally(() => setLoading(false));
    } else {
      _payload.append("_method", "PUT");
      apiService
        .updateProduct(service_id, _payload)
        .then((res) => {
          if (res?.code == 200) {
            navigate(-1);
            store.dispatch(
              showMessage({ message: res?.message, variant: "success" })
            );
          }
        })
        .catch((error) => console.log(error))
        .finally(() => setLoading(false));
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

  return noDataFound ? (
    <FuseNoDataFound title={"Data"} />
  ) : (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FusePageCarded
        header={
          <CommonFormHeader
            navigateBack={() => navigate(-1)}
            title={t("SERVICE")}
            disabled={loading}
            id={service_id}
          />
        }
        content={
          <div className="p-16 sm:p-24 min-h-[80vh]">
            {images?.length == 0 && (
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
              {images?.map((item, index) => (
                <div key={index}>
                  <img
                    src={
                      item?.primary_key
                        ? item?.url
                        : URL.createObjectURL(item?.url)
                    }
                    className="h-[160px] w-[160px] object-cover rounded-md ml-4"
                  />

                  <Button
                    color="secondary"
                    disabled={isImageDeleting}
                    onClick={() => handleRemoveImage(item, index)}
                  >
                    {t("REMOVE")}
                  </Button>
                </div>
              ))}

              {images?.length > 0 && images?.length < 5 && (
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

                  <Typography className="p-10 font-medium">
                    + {t("ADD")}
                  </Typography>
                </Box>
              )}
            </div>
            {images?.length == 0 && errors?.images && (
              <FormHelperText className="text-red-600">
                {" "}
                {errors?.images?.message}{" "}
              </FormHelperText>
            )}

            <div className="mt-10">
              <FuseInformation
                content={"You can upload upto 5 images of service."}
              />
            </div>

            <div className="grid gap-10 lg:grid-cols-3 mt-10">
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
                      serviceCategory
                      errors={errors?.category_id?.id?.message || ""}
                      helperText={errors?.category_id?.id?.message || ""}
                    />
                  )}
                />
                <FuseCreateButton
                  title={t("CREATECATEGORY")}
                  url={"/apps/service-category/form"}
                />
              </div>

              <Controller
                name="name"
                defaultValue=""
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    className="mx-4 mt-8 mb-16"
                    label={t("SERVICENAME")}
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
                    label={t("ADDITIONALSERVICEINFORMATION")}
                    type="text"
                    variant="outlined"
                    error={errors?.short_name || ""}
                    helperText={errors?.short_name?.message || ""}
                  />
                )}
              />

              <div className="mx-4 mt-8 mb-16 w-full">
                <Controller
                  name="price"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label={t("PRICE")}
                      onChange={(e) => {
                        field.onChange(e);
                        calculateServicePrice();
                      }}
                      fullWidth
                      type="number"
                      variant="outlined"
                      error={Boolean(errors?.price)}
                      helperText={errors?.price?.message}
                    />
                  )}
                />
                {watch("price") && (
                  <Typography className="text-sm font-medium mt-4">
                    {t("PERUNITPRICE")} = {watch("per_unit_price") || 0}
                  </Typography>
                )}
              </div>

              <div className="mx-4 mt-8 mb-16">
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
                    title={t("CREATETAX")}
                    url={"/apps/tax/form"}
                  />
                </div>

                <FormControl>
                  <RadioGroup
                    row
                    className="flex-nowrap"
                    aria-labelledby="demo-row-radio-buttons-group-label"
                    name="row-radio-buttons-group"
                    defaultValue="inclusive"
                    onChange={(e) => {
                      setValue("tax_type", e.target.value);
                      calculateServicePrice();
                    }}
                    value={watch("tax_type")}
                  >
                    <FormControlLabel
                      value="inclusive"
                      control={<Radio />}
                      label={
                        <div className="text-sm"> {t("INCLUSIVEGST")} </div>
                      }
                    />
                    <FormControlLabel
                      value="exclusive"
                      control={<Radio />}
                      label={
                        <div className="text-sm"> {t("EXCLUSIVEGST")} </div>
                      }
                    />
                  </RadioGroup>
                </FormControl>
              </div>

              <div className="mx-4 mt-8 mb-16">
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
                        label={t("SEARCHSACCODE")}
                        fullWidth
                        error={!!errors?.hsn_code?.id}
                        helperText={
                          errors?.hsn_code?.id
                            ? errors?.hsn_code?.id?.message
                            : null
                        }
                      />
                    )}
                  />
                )}
              />
            </div>
          </div>
        }
      />
    </form>
  );
}

export default ServicesForm;
