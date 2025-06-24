import React, { useEffect, useState } from "react";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import {
  Autocomplete,
  Button,
  Card,
  CardContent,
  CardHeader,
  CircularProgress,
  TextField,
  Typography,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import ApiService from "src/app/services/apiService";
import apiService from "src/app/services/apiService/apiService";
import { other_platform_opt, status_otp, type_opt } from "./fields_options";
import store from "app/store/index";
import AdsClickIcon from "@mui/icons-material/AdsClick";
import hasActionPermission from "src/utils/hasActionPermission";
import { useSelector } from "react-redux";
import { showMessage } from "app/store/fuse/messageSlice";
import { useTranslation } from "react-i18next";
import DigitalScreenBannerCommission from "./DigitalScreenBannerCommission";
import DigitalScreenVideoCommission from "./DigitalScreenVideoCommission";

const defaultValues = {
  type: { id: "", label: "" },
  action_type: { id: "", label: "" },
  status: { id: "Active", label: "Active" },
};

function ManageCommission() {
  const { t } = useTranslation("manage-commission");
  const allPermissions = useSelector(({ auth }) => auth.permissions);
  const [currenType, setCurrentType] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [actionType, setActionType] = useState({
    other_platform: false,
    multiple_banner: false,
    banner: true,
    video: false,
    digital_banner: false,
    digital_video: false
  });
  const [selected, setSelected] = useState("");
  const [form, setForm] = useState({
    Other_platforms: {
      view: {},
      share: {},
      follow_twitter: {},
      follow_insta: {},
      follow_fb: {},
      linkedin: {},
      subscribe: {},
      install_app: {},
      buy_now: {},
      visit_website: {},
    },
    Banners: { view: {}, share: {} },
    Banner: { view: {}, share: {} },
    Video: { view: {}, share: {} },
  });
  const [errors, setErrors] = useState({
    Other_platforms: {},
    Banners: {},
    Banner: {},
    Video: {},
    Digital_Video: {},
    Digital_Banner: {},
  });

  const [digitalBannerForm, setDigitalFormBanner] = useState([]);
  const [digitalVideoForm, setDigitalFormVideo] = useState([]);

  const { handleSubmit, setValue, control } = useForm({
    mode: "onChange",
    defaultValues,
    /*  resolver: yupResolver(ManageCommissionSchema) */
  });

  const handleKeyPress = (event) => {
    if (event.key === "-" || event.key === "e" || event.key === "E") {
      event.preventDefault();
    }
  };

  const onSubmit = async (data, action_type, type) => {
    const adminCommission = (
      (Number(data?.amount) * Number(data?.admin_fee)) /
      100
    ).toFixed(2);

    const userCommission = (
      (Number(data?.amount) * Number(data?.customer_fee)) /
      100
    ).toFixed(2);

    setLoading(true);
    const _form = new FormData();
    if (data === undefined || data === "") {
      setLoading(false);
      setErrors({
        ...errors,
        [`${type}`]: {
          ...errors[`${type}`],
          [`${action_type}`]: {
            amount: "Rate is required.",
            admin_fee: "Admin Commission is required.",
            status: "Status is required.",
            customer_fee: "User Commission is required",
          },
        },
      });
    } else if (
      data !== undefined &&
      (data?.customer_fee === undefined ||
        data?.admin_fee === undefined ||
        data?.amount === undefined ||
        data?.status === undefined)
    ) {
      setLoading(false);
      const err = { ...errors };
      if (action_type == "share" && data?.other_fee === undefined) {
        err[`${type}`] = {
          ...err[`${type}`],
          [`${action_type}`]: {
            ...err[`${type}`][`${action_type}`],
            other_fee: "Other Fee is required.",
          },
        };
      }
      if (data?.amount === undefined) {
        err[`${type}`] = {
          ...err[`${type}`],
          [`${action_type}`]: {
            ...err[`${type}`][`${action_type}`],
            amount: "Rate is required.",
          },
        };
      }
      if (data?.admin_fee === undefined) {
        err[`${type}`] = {
          ...err[`${type}`],
          [`${action_type}`]: {
            ...err[`${type}`][`${action_type}`],
            admin_fee: "Admin Commission is required.",
          },
        };
      }
      if (data?.customer_fee === undefined) {
        err[`${type}`] = {
          ...err[`${type}`],
          [`${action_type}`]: {
            ...err[`${type}`][`${action_type}`],
            customer_fee: "User Commission is required.",
          },
        };
      }
      if (data?.status === undefined) {
        err[`${type}`] = {
          ...err[`${type}`],
          [`${action_type}`]: {
            ...err[`${type}`][`${action_type}`],
            status: "Status is required.",
          },
        };
      }
      setErrors(err);
    } else if (
      (errors[type][action_type] &&
        Object.keys(errors[type][action_type]).length === 0) ||
      (errors[type] && Object.keys(errors[type]).length === 0)
    ) {
      _form.append("customer_fee", userCommission);
      _form.append("admin_fee", adminCommission);
      _form.append("amount", data?.amount);
      _form.append("status", data?.status);
      _form.append("action_type", action_type);
      _form.append("type", type);
      if (action_type == "share") {
        _form.append("other_fee", data?.other_fee);
      }
      if (data.id) {
        _form.append("_method", "PUT");

        await ApiService.updateMasterCommission(data.id, _form)
          .then((res) => {
            if (res.code === 200) {
              store.dispatch(
                showMessage({
                  message: "Commission Updated Successfully",
                  variant: "success",
                })
              );
              setSelected("");
            }
          })
          .catch((error) => {
            console.log(error);
            setSelected("");
          })
          .finally(() => setLoading(false));
      } else {
        await apiService
          .addMasterCommission(_form)
          .then((res) => {
            if (res.code === 200) {
              store.dispatch(
                showMessage({
                  message: "Commission Created Successfully",
                  variant: "success",
                })
              );
              setSelected("");
            } else {
              setSelected("");
              setLoading(false);
            }
          })
          .catch((error) => {
            console.log(error);
            setSelected("");
          })
          .finally(() => setLoading(false));
      }
    }
  };

  const getData = () => {
    apiService.getCommissionData().then((res) => {
      if (res.code === 200) {
        if (res.data.length > 0) {
          let option = { ...form };
          res.data.map((item) => {
            option[item.type] = {
              ...option[item.type],
              [`${item.action_type}`]: {
                ...item,
                admin_fee: Number(
                  (Number(item?.admin_fee) * 100) / Number(item?.amount)
                ).toFixed(2),
                customer_fee: Number(
                  (Number(item?.customer_fee) * 100) / Number(item?.amount)
                ).toFixed(2),
                other_fee: Number(
                  Number((item?.other_fee / item?.customer_fee) * 100)
                ).toFixed(2),
              },
            };
          });
          setForm(option);

          const digitalBannerForm = res?.data?.filter(
            (e) => e?.type === "Digital_Banner"
          );

          const formattedDigitalBannerForm = digitalBannerForm?.map((item) => {
            const label = item?.action_type
              ?.replace(/^view_/, "")
              ?.replace(/_/g, " ")
              ?.replace(/\b\w/g, (c) => c?.toUpperCase());

            return {
              ...item,
              label,
              admin_fee: (Number(item?.admin_fee) * 100) / Number(item?.amount),
              customer_fee:
                (Number(item?.customer_fee) * 100) / Number(item?.amount),
            };
          });
          setDigitalFormBanner(formattedDigitalBannerForm);

          const digitalVideoForm = res?.data?.filter(
            (e) => e?.type === "Digital_Video"
          );

          const formattedDigitalVideoForm = digitalVideoForm?.map((item) => {
            const label = item?.action_type
              ?.replace(/^view_/, "")
              ?.replace(/_/g, " ")
              ?.replace(/\b\w/g, (c) => c?.toUpperCase());

            return {
              ...item,
              label,
              admin_fee: (Number(item?.admin_fee) * 100) / Number(item?.amount),
              customer_fee:
                (Number(item?.customer_fee) * 100) / Number(item?.amount),
            };
          });
          setDigitalFormVideo(formattedDigitalVideoForm);
        }
      }
    });
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <React.Fragment>
      <FusePageCarded
        classes={{
          content: "flex",
          contentCard: "overflow-hidden",
          header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
        }}
        header={
          <CommonListHeader
            navigateBack={() => {
              navigate(-1);
            }}
            title={t("COMMISSIONMANAGEMENT")}
          />
        }
        content={
          <div className="py-20 px-24 gap-10 flex flex-col">
            {/* *************************Multiple Banner/Banner/Video******************************* */}
            {type_opt.map((child, index) => (
              <>
                <div
                  onClick={() => {
                    setActionType({
                      ...actionType,
                      [child.id.toLowerCase()]:
                        !actionType[child.id.toLowerCase()],
                    });
                  }}
                  className="bg-[#838383] text-white p-14 py-20 text-15 rounded cursor-pointer"
                >
                  <AdsClickIcon className="mx-4" />
                  {t(child.label)}
                </div>
                <div className="grid md:grid-cols-2 gap-28 grid-cols-1 bg-grey-200 px-14 -mt-10">
                  {actionType[child.id.toLowerCase()] === true && (
                    <>
                      <Card className="my-14">
                        <CardHeader
                          title={t("VIEW")}
                          sx={{ fontSize: "18px" }}
                          className="bg-primary-color  text-white text-md"
                        ></CardHeader>
                        <CardContent>
                          <div className="grid md:grid-cols-2 grid-cols-1">
                            <Controller
                              name="amount"
                              defaultValue=""
                              control={control}
                              render={({ field }) => (
                                <TextField
                                  {...field}
                                  value={
                                    form[child.id]
                                      ? form[child.id]["view"]?.amount
                                      : ""
                                  }
                                  onChange={(e) => {
                                    delete errors[child.id]["view"]?.amount;
                                    delete errors[child.id]["view"]
                                      ?.customer_fee;
                                    let tempValue = { ...form };
                                    const isValidInput =
                                      /^\d+(\.\d{0,2})?$/.test(e.target.value);
                                    if (
                                      isValidInput ||
                                      e.target.value === "" ||
                                      e.target.value === "."
                                    ) {
                                      console.log(tempValue);
                                      tempValue[child.id]["view"].amount =
                                        e.target.value;
                                      // tempValue[child.id]['view'].customer_fee = Math.abs(e.target.value - tempValue[child.id]['view'].admin_fee);
                                      setForm(tempValue);
                                    }
                                  }}
                                  InputLabelProps={{
                                    shrink: true,
                                  }}
                                  className="mx-4 mt-8 mb-16"
                                  type="number"
                                  InputProps={{
                                    inputProps: {
                                      min: 0,
                                      inputMode: "numeric",
                                    },
                                    onKeyPress: handleKeyPress,
                                  }}
                                  variant="outlined"
                                  label={t("RATEFORPARTNERS")}
                                  error={
                                    errors[child.id] && errors[child.id]["view"]
                                      ? errors[child.id]["view"]?.amount
                                      : ""
                                  }
                                  helperText={
                                    errors[child.id] && errors[child.id]["view"]
                                      ? errors[child.id]["view"]?.amount
                                      : ""
                                  }
                                />
                              )}
                            />

                            <div className="mx-4 mt-8 mb-16">
                              <Controller
                                name="admin_fee"
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                  <TextField
                                    {...field}
                                    className="w-full"
                                    value={
                                      form[child.id]
                                        ? form[child.id]["view"]?.admin_fee
                                        : ""
                                    }
                                    onChange={(e) => {
                                      delete errors[child.id]["view"]
                                        ?.admin_fee;
                                      delete errors[child.id]["view"]
                                        ?.customer_fee;
                                      const isValidInput =
                                        /^\d+(\.\d{0,2})?$/.test(
                                          e.target.value
                                        );
                                      let tempValue = { ...form };
                                      if (
                                        Number(e.target.value) <= 100 &&
                                        (e.target.value === "" ||
                                          e.target.value === "." ||
                                          isValidInput)
                                      ) {
                                        tempValue[child.id]["view"].admin_fee =
                                          e.target.value;
                                        tempValue[child.id][
                                          "view"
                                        ].customer_fee = (
                                          100 - Number(e.target.value)
                                        ).toFixed(2);
                                        setForm(tempValue);
                                      }
                                    }}
                                    InputProps={{
                                      inputProps: {
                                        min: 0,
                                        inputMode: "numeric",
                                      },
                                      onKeyPress: handleKeyPress,
                                    }}
                                    InputLabelProps={{
                                      shrink: true,
                                    }}
                                    type="number"
                                    variant="outlined"
                                    label={t("ADMINCOMMISSION")}
                                    error={
                                      errors[child.id] &&
                                      errors[child.id]["view"]
                                        ? errors[child.id]["view"]?.admin_fee
                                        : ""
                                    }
                                    helperText={
                                      errors[child.id] &&
                                      errors[child.id]["view"]
                                        ? errors[child.id]["view"]?.admin_fee
                                        : ""
                                    }
                                  />
                                )}
                              />
                              <Typography className="text-sm mt-2">
                                {(
                                  (Number(form?.[child.id]?.["view"]?.amount) *
                                    Number(
                                      form?.[child?.id]?.["view"]?.admin_fee
                                    )) /
                                  100
                                ).toFixed(2)}
                                &nbsp;
                                {t("RS")} (
                                {Number(
                                  form?.[child?.id]?.["view"]?.admin_fee
                                ).toFixed(2)}
                                % of {form?.[child.id]?.["view"]?.amount}{" "}
                                {t("RS")})
                              </Typography>
                            </div>

                            <div className="mx-4 mt-8 mb-16">
                              <Controller
                                name="customer_fee"
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                  <TextField
                                    {...field}
                                    type="number"
                                    className="w-full"
                                    value={
                                      form[child.id]
                                        ? form[child.id]["view"]?.customer_fee
                                        : ""
                                    }
                                    InputProps={{
                                      inputProps: {
                                        min: 0,
                                        inputMode: "numeric",
                                      },
                                      onKeyPress: handleKeyPress,
                                    }}
                                    InputLabelProps={{
                                      shrink: true,
                                    }}
                                    variant="outlined"
                                    disabled={true}
                                    label={t("USERCOMMISSION")}
                                    error={
                                      errors[child.id] &&
                                      errors[child.id]["view"]
                                        ? errors[child.id]["view"]?.customer_fee
                                        : ""
                                    }
                                    helperText={
                                      errors[child.id] &&
                                      errors[child.id]["view"]
                                        ? errors[child.id]["view"]?.customer_fee
                                        : ""
                                    }
                                  />
                                )}
                              />
                              <Typography className="text-sm mt-2">
                                {(
                                  (Number(form?.[child?.id]?.["view"]?.amount) *
                                    Number(
                                      form?.[child?.id]?.["view"]?.customer_fee
                                    )) /
                                  100
                                ).toFixed(2)}
                                &nbsp;
                                {t("RS")} (
                                {Number(
                                  form?.[child?.id]?.["view"]?.customer_fee
                                )?.toFixed(2)}
                                % of {form?.[child.id]?.["view"]?.amount}{" "}
                                {t("RS")})
                              </Typography>
                            </div>

                            <Controller
                              name="status"
                              defaultValue=""
                              control={control}
                              render={({ field: { onChange, value } }) => (
                                <Autocomplete
                                  className="mx-4 mt-8 mb-16"
                                  onChange={(event, el) => {
                                    onChange(el);
                                    setValue("status", el);
                                    delete errors[child.id]["view"]?.status;
                                    const isValidInput =
                                      /^\d+(\.\d{0,2})?$/.test(e.target.value);
                                    if (
                                      isValidInput ||
                                      e.target.value === "" ||
                                      e.target.value === "."
                                    )
                                      if (
                                        form[child.id] &&
                                        form[child.id]["view"]
                                      ) {
                                        setForm({
                                          ...form,
                                          [child.id]: {
                                            ...form[child.id],
                                            ["view"]: {
                                              ...form[child.id]["view"],
                                              status: el.id,
                                            },
                                          },
                                        });
                                      } else {
                                        setForm({
                                          ...form,
                                          [child.id]: {
                                            ...form[child.id],
                                            ["view"]: {
                                              ...form[child.id]["view"],
                                              status: el.id,
                                            },
                                          },
                                        });
                                      }
                                  }}
                                  InputProps={{
                                    inputProps: {
                                      min: 0,
                                      inputMode: "numeric",
                                    },
                                    onKeyPress: handleKeyPress,
                                  }}
                                  value={
                                    form[child.id] &&
                                    form[child.id]["view"] &&
                                    form[child.id]["view"].status
                                      ? {
                                          id: form[child.id]
                                            ? form[child.id]["view"]?.status
                                            : "",
                                          label: form[child.id]
                                            ? form[child.id]["view"]?.status
                                            : "",
                                        }
                                      : ""
                                  }
                                  options={status_otp}
                                  variant="outlined"
                                  renderInput={(params) => (
                                    <TextField
                                      {...params}
                                      label={t("STATUS")}
                                      error={
                                        errors[child.id] &&
                                        errors[child.id]["view"]
                                          ? errors[child.id]["view"]?.status
                                          : ""
                                      }
                                      helperText={
                                        errors[child.id] &&
                                        errors[child.id]["view"]
                                          ? errors[child.id]["view"]?.status
                                          : ""
                                      }
                                    />
                                  )}
                                />
                              )}
                            />
                          </div>

                          <Button
                            type="submit"
                            disabled={
                              selected !== ""
                                ? child.id !== selected
                                  ? true
                                  : loading
                                : false
                            }
                            onClick={() => {
                              setSelected(child.id + "view");
                              onSubmit(
                                form[child.id] ? form[child.id]["view"] : "",
                                "view",
                                child.id
                              );
                              setCurrentType(child.id);
                            }}
                            variant="contained"
                            className="text-white w-fit flex items-center float-right mb-10"
                            color="secondary"
                          >
                            {selected === child.id + "view" ? (
                              loading ? (
                                <CircularProgress
                                  size={18}
                                  style={{ height: 18, width: 18 }}
                                />
                              ) : (
                                "Submit"
                              )
                            ) : (
                              "Submit"
                            )}
                          </Button>
                        </CardContent>
                      </Card>
                      <Card className="my-14">
                        <CardHeader
                          title={t("SHARE")}
                          color="primary"
                          sx={{ fontSize: "18px" }}
                          className="bg-primary-color  text-white text-md"
                        ></CardHeader>
                        <CardContent>
                          <div className="grid md:grid-cols-2 grid-cols-1">
                            <Controller
                              name="amount"
                              defaultValue=""
                              control={control}
                              render={({ field }) => (
                                <TextField
                                  {...field}
                                  value={
                                    form[child.id]
                                      ? form[child.id]["share"]?.amount
                                      : ""
                                  }
                                  onChange={(e) => {
                                    delete errors[child.id]["share"]?.amount;
                                    delete errors[child.id]["share"]
                                      ?.customer_fee;
                                    let tempValue = { ...form };
                                    const isValidInput =
                                      /^\d+(\.\d{0,2})?$/.test(e.target.value);
                                    if (
                                      isValidInput ||
                                      e.target.value === "" ||
                                      e.target.value === "."
                                    ) {
                                      tempValue[child.id]["share"].amount =
                                        e.target.value;
                                      // tempValue[child.id]['share'].customer_fee = Math.abs(e.target.value - tempValue[child.id]['share'].admin_fee);
                                      setForm(tempValue);
                                    }
                                  }}
                                  InputLabelProps={{
                                    shrink: true,
                                  }}
                                  InputProps={{
                                    inputProps: {
                                      min: 0,
                                      inputMode: "numeric",
                                    },
                                    onKeyPress: handleKeyPress,
                                  }}
                                  className="mx-4 mt-8 mb-16"
                                  type="number"
                                  variant="outlined"
                                  label={t("RATEFORPARTNERS")}
                                  error={
                                    errors[child.id] &&
                                    errors[child.id]["share"]
                                      ? errors[child.id]["share"]?.amount
                                      : ""
                                  }
                                  helperText={
                                    errors[child.id] &&
                                    errors[child.id]["share"]
                                      ? errors[child.id]["share"]?.amount
                                      : ""
                                  }
                                />
                              )}
                            />

                            <div className="mx-4 mt-8 mb-16">
                              <Controller
                                name="admin_fee"
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                  <TextField
                                    {...field}
                                    className="w-full"
                                    value={
                                      form[child.id]
                                        ? form[child.id]["share"]?.admin_fee
                                        : ""
                                    }
                                    onChange={(e) => {
                                      delete errors[child.id]["share"]
                                        ?.admin_fee;
                                      delete errors[child.id]["share"]
                                        ?.customer_fee;
                                      let tempValue = { ...form };
                                      const isValidInput =
                                        /^\d+(\.\d{0,2})?$/.test(
                                          e.target.value
                                        );
                                      if (
                                        Number(e.target.value) <= 100 &&
                                        (isValidInput ||
                                          e.target.value === "" ||
                                          e.target.value === ".")
                                      ) {
                                        tempValue[child.id]["share"].admin_fee =
                                          e.target.value;
                                        tempValue[child.id][
                                          "share"
                                        ].customer_fee = (
                                          100 - Number(e.target.value)
                                        ).toFixed(2);
                                        setForm(tempValue);
                                      }
                                    }}
                                    InputLabelProps={{
                                      shrink: true,
                                    }}
                                    InputProps={{
                                      inputProps: {
                                        min: 0,
                                        inputMode: "numeric",
                                      },
                                      onKeyPress: handleKeyPress,
                                    }}
                                    type="number"
                                    variant="outlined"
                                    label={t("ADMINCOMMISSION")}
                                    error={
                                      errors[child.id] &&
                                      errors[child.id]["share"]
                                        ? errors[child.id]["share"]?.admin_fee
                                        : ""
                                    }
                                    helperText={
                                      errors[child.id] &&
                                      errors[child.id]["share"]
                                        ? errors[child.id]["share"]?.admin_fee
                                        : ""
                                    }
                                  />
                                )}
                              />
                              <Typography className="text-sm mt-2">
                                {(
                                  (Number(
                                    form?.[child?.id]?.["share"]?.amount
                                  ) *
                                    Number(
                                      form?.[child?.id]?.["share"]?.admin_fee
                                    )) /
                                  100
                                ).toFixed(2)}
                                &nbsp;
                                {t("RS")} (
                                {Number(
                                  form?.[child?.id]?.["share"]?.admin_fee
                                )?.toFixed(2)}
                                % of {form?.[child?.id]?.["share"]?.amount}{" "}
                                {t("RS")})
                              </Typography>
                            </div>

                            <div className="mx-4 mt-8 mb-16">
                              <Controller
                                name="customer_fee"
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                  <TextField
                                    {...field}
                                    className="w-full"
                                    type="number"
                                    value={
                                      form[child.id]
                                        ? form[child.id]["share"]?.customer_fee
                                        : ""
                                    }
                                    InputProps={{
                                      inputProps: {
                                        min: 0,
                                        inputMode: "numeric",
                                      },
                                      onKeyPress: handleKeyPress,
                                    }}
                                    InputLabelProps={{
                                      shrink: true,
                                    }}
                                    disabled={true}
                                    label={t("USERCOMMISSION")}
                                    variant="outlined"
                                    error={
                                      errors[child.id] &&
                                      errors[child.id]["share"]
                                        ? errors[child.id]["share"]
                                            ?.customer_fee
                                        : ""
                                    }
                                    helperText={
                                      errors[child.id] &&
                                      errors[child.id]["share"]
                                        ? errors[child.id]["share"]
                                            ?.customer_fee
                                        : ""
                                    }
                                  />
                                )}
                              />
                              <Typography className="text-sm mt-2">
                                {(
                                  (Number(
                                    form?.[child?.id]?.["share"]?.amount
                                  ) *
                                    Number(
                                      form?.[child?.id]?.["share"]?.customer_fee
                                    )) /
                                  100
                                ).toFixed(2)}
                                &nbsp;
                                {t("RS")} (
                                {Number(
                                  form?.[child?.id]?.["share"]?.customer_fee
                                )?.toFixed(2)}
                                % of {form?.[child?.id]?.["share"]?.amount}{" "}
                                {t("RS")})
                              </Typography>
                            </div>

                            <div className="mx-4 mt-8 mb-16">
                              <Controller
                                name="other_fee"
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                  <TextField
                                    {...field}
                                    value={
                                      form[child.id]
                                        ? form[child.id]["share"]?.other_fee
                                        : ""
                                    }
                                    onChange={(e) => {
                                      delete errors[child.id]["share"]
                                        ?.other_fee;
                                      const isValidInput =
                                        /^\d+(\.\d{0,2})?$/.test(
                                          e.target.value
                                        );
                                      if (
                                        Number(e.target.value <= 100) &&
                                        (isValidInput ||
                                          e.target.value === "" ||
                                          e.target.value === ".")
                                      ) {
                                        if (
                                          form[child.id] &&
                                          form[child.id]["share"]
                                        ) {
                                          setForm({
                                            ...form,
                                            [child.id]: {
                                              ...form[child.id],
                                              ["share"]: {
                                                ...form[child.id]["share"],
                                                other_fee: e.target.value,
                                              },
                                            },
                                          });
                                        } else {
                                          setForm({
                                            ...form,
                                            [child.id]: {
                                              ...form[child.id],
                                              ["share"]: {
                                                other_fee: e.target.value,
                                              },
                                            },
                                          });
                                        }
                                      }
                                    }}
                                    InputLabelProps={{
                                      shrink: true,
                                    }}
                                    className="w-full"
                                    type="number"
                                    variant="outlined"
                                    InputProps={{
                                      inputProps: {
                                        min: 0,
                                        inputMode: "numeric",
                                      },
                                      onKeyPress: handleKeyPress,
                                    }}
                                    label={t("SHARABLEFEE")}
                                    error={
                                      errors[child.id] &&
                                      errors[child.id]["share"]
                                        ? errors[child.id]["share"]?.other_fee
                                        : ""
                                    }
                                    helperText={
                                      errors[child.id] &&
                                      errors[child.id]["share"]
                                        ? errors[child.id]["share"]?.other_fee
                                        : ""
                                    }
                                  />
                                )}
                              />
                              <Typography className="mt-2 text-sm">
                                {Number(
                                  (((form?.[child?.id]?.["share"]?.amount *
                                    form?.[child?.id]?.["share"]
                                      ?.customer_fee) /
                                    100) *
                                    Number(
                                      form?.[child?.id]?.["share"]?.other_fee
                                    )) /
                                    100
                                ).toFixed(2)}
                                &nbsp;
                                {t("RS")} (
                                {Number(
                                  form?.[child?.id]?.["share"]?.other_fee
                                )?.toFixed(2)}
                                % of User commission.)
                              </Typography>
                            </div>

                            <Controller
                              name="status"
                              defaultValue=""
                              control={control}
                              render={({ field: { onChange, value } }) => (
                                <Autocomplete
                                  className="mx-4 mt-8 mb-16"
                                  onChange={(event, el) => {
                                    onChange(el);
                                    setValue("status", el);
                                    delete errors[child.id]["share"].status;
                                    const isValidInput =
                                      /^\d+(\.\d{0,2})?$/.test(e.target.value);
                                    if (
                                      isValidInput ||
                                      e.target.value === "" ||
                                      e.target.value === "."
                                    ) {
                                      if (
                                        form[child.id] &&
                                        form[child.id]["share"]
                                      ) {
                                        setForm({
                                          ...form,
                                          [child.id]: {
                                            ...form[child.id],
                                            ["share"]: {
                                              ...form[child.id]["share"],
                                              status: el.id,
                                            },
                                          },
                                        });
                                      } else {
                                        setForm({
                                          ...form,
                                          [child.id]: {
                                            ...form[child.id],
                                            ["share"]: { status: el.id },
                                          },
                                        });
                                      }
                                    }
                                  }}
                                  value={
                                    form[child.id] &&
                                    form[child.id]["share"] &&
                                    form[child.id]["share"].status
                                      ? {
                                          id: form[child.id]
                                            ? form[child.id]["share"]?.status
                                            : "",
                                          label: form[child.id]
                                            ? form[child.id]["share"]?.status
                                            : "",
                                        }
                                      : ""
                                  }
                                  variant="outlined"
                                  options={status_otp}
                                  renderInput={(params) => (
                                    <TextField
                                      {...params}
                                      label={t("STATUS")}
                                      error={
                                        errors[child.id] &&
                                        errors[child.id]["share"]
                                          ? errors[child.id]["share"]?.status
                                          : ""
                                      }
                                      helperText={
                                        errors[child.id] &&
                                        errors[child.id]["share"]
                                          ? errors[child.id]["share"]?.status
                                          : ""
                                      }
                                    />
                                  )}
                                />
                              )}
                            />
                          </div>

                          <Button
                            type="submit"
                            disabled={
                              selected !== ""
                                ? child.id !== selected
                                  ? true
                                  : loading
                                : false
                            }
                            onClick={() => {
                              setSelected(child.id + "share");
                              onSubmit(
                                form[child.id] ? form[child.id]["share"] : "",
                                "share",
                                child.id
                              );
                              setCurrentType("multiple_banner");
                            }}
                            variant="contained"
                            className="text-white w-fit flex items-center float-right mb-10"
                            color="secondary"
                          >
                            {selected === child.id + "share" ? (
                              loading ? (
                                <CircularProgress
                                  size={18}
                                  style={{ height: 18, width: 18 }}
                                />
                              ) : (
                                "Submit"
                              )
                            ) : (
                              "Submit"
                            )}
                          </Button>
                        </CardContent>
                      </Card>
                    </>
                  )}
                </div>
              </>
            ))}

            {/* *********************Other Platforms************************ */}
            <div
              onClick={() => {
                setActionType({
                  ...actionType,
                  other_platform: !actionType.other_platform,
                });
              }}
              className="bg-[#838383] text-white p-14 py-20 text-15 rounded cursor-pointer"
            >
              <AdsClickIcon className="mx-4" />
              {t("OTHERADSACTIONS")}
            </div>
            <div className="grid md:grid-cols-2 gap-28 grid-cols-1  bg-grey-200 -mt-10 px-14">
              {actionType.other_platform === true &&
                other_platform_opt.map((item, index) => (
                  <Card key={index} className="my-14 ">
                    <CardHeader
                      title={t(item.label)}
                      color="primary"
                      sx={{ fontSize: "18px" }}
                      className="bg-primary-color  text-white text-md"
                    ></CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 grid-cols-1">
                        <Controller
                          name="amount"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              value={
                                form?.Other_platforms
                                  ? form?.Other_platforms[item.id]?.amount
                                  : ""
                              }
                              onChange={(e) => {
                                delete errors?.Other_platforms[item.id]?.amount;
                                delete errors?.Other_platforms[item.id]
                                  ?.customer_fee;
                                const isValidInput = /^\d+(\.\d{0,2})?$/.test(
                                  e.target.value
                                );
                                let tempValue = { ...form };
                                if (
                                  isValidInput ||
                                  e.target.value === "" ||
                                  e.target.value === "."
                                ) {
                                  tempValue.Other_platforms[item.id].amount =
                                    e.target.value;
                                  setForm(tempValue);
                                }
                              }}
                              className="mx-4 mt-8 mb-16"
                              type="number"
                              InputProps={{
                                inputProps: {
                                  min: 0,
                                  inputMode: "numeric",
                                },
                                onKeyPress: handleKeyPress,
                              }}
                              label={t("RATEFORPARTNERS")}
                              variant="outlined"
                              InputLabelProps={{
                                shrink: true,
                              }}
                              error={
                                errors?.Other_platforms
                                  ? errors?.Other_platforms[item.id]?.amount
                                  : ""
                              }
                              helperText={
                                errors?.Other_platforms
                                  ? errors?.Other_platforms[item.id]?.amount
                                  : ""
                              }
                            />
                          )}
                        />

                        <div className="mx-4 mt-8 mb-16">
                          <Controller
                            name="admin_fee"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                              <TextField
                                {...field}
                                value={
                                  form?.Other_platforms
                                    ? form?.Other_platforms[item.id]?.admin_fee
                                    : ""
                                }
                                onChange={(e) => {
                                  delete errors?.Other_platforms[item.id]
                                    ?.admin_fee;
                                  delete errors?.Other_platforms[item.id]
                                    ?.customer_fee;
                                  const isValidInput = /^\d+(\.\d{0,2})?$/.test(
                                    e.target.value
                                  );
                                  let tempValue = { ...form };
                                  if (
                                    Number(e.target.value) <= 100 &&
                                    (isValidInput ||
                                      e.target.value === "" ||
                                      e.target.value === ".")
                                  ) {
                                    tempValue.Other_platforms[
                                      item.id
                                    ].admin_fee = e.target.value;
                                    tempValue.Other_platforms[
                                      item.id
                                    ].customer_fee = (
                                      100 - Number(e.target.value)
                                    ).toFixed(2);
                                    setForm(tempValue);
                                  }
                                }}
                                className="w-full"
                                type="number"
                                InputProps={{
                                  inputProps: {
                                    min: 0,
                                    inputMode: "numeric",
                                  },
                                  onKeyPress: handleKeyPress,
                                }}
                                variant="outlined"
                                label={t("ADMINCOMMISSION")}
                                InputLabelProps={{
                                  shrink: true,
                                }}
                                error={
                                  errors?.Other_platforms
                                    ? errors?.Other_platforms[item.id]
                                        ?.admin_fee
                                    : ""
                                }
                                helperText={
                                  errors?.Other_platforms
                                    ? errors?.Other_platforms[item.id]
                                        ?.admin_fee
                                    : ""
                                }
                              />
                            )}
                          />
                          <Typography className="mt-2 text-sm">
                            {(
                              (Number(form?.Other_platforms[item.id]?.amount) *
                                Number(
                                  form?.Other_platforms[item.id]?.admin_fee
                                )) /
                              100
                            ).toFixed(2)}
                            &nbsp;
                            {t("RS")} (
                            {Number(
                              form?.Other_platforms[item.id]?.admin_fee
                            )?.toFixed(2)}
                            % of {form?.Other_platforms[item.id]?.amount}{" "}
                            {t("RS")})
                          </Typography>
                        </div>

                        <div className="mx-4 mt-8 mb-16">
                          <Controller
                            name="customer_fee"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                              <TextField
                                {...field}
                                value={
                                  form?.Other_platforms
                                    ? form?.Other_platforms[item.id]
                                        ?.customer_fee
                                    : ""
                                }
                                disabled={true}
                                className="w-full"
                                type="number"
                                variant="outlined"
                                InputProps={{
                                  inputProps: {
                                    min: 0,
                                    inputMode: "numeric",
                                  },
                                  onKeyPress: handleKeyPress,
                                }}
                                label={t("USERCOMMISSION")}
                                InputLabelProps={{
                                  shrink: true,
                                }}
                                error={
                                  errors?.Other_platforms
                                    ? errors?.Other_platforms[item.id]
                                        ?.customer_fee
                                    : ""
                                }
                                helperText={
                                  errors?.Other_platforms
                                    ? errors?.Other_platforms[item.id]
                                        ?.customer_fee
                                    : ""
                                }
                              />
                            )}
                          />
                          <Typography className="mt-2 text-sm">
                            {(
                              (Number(
                                form?.Other_platforms?.[item?.id]?.amount
                              ) *
                                Number(
                                  form?.Other_platforms?.[item?.id]
                                    ?.customer_fee
                                )) /
                              100
                            ).toFixed(2)}
                            &nbsp;
                            {t("RS")} (
                            {Number(
                              form?.Other_platforms?.[item?.id]?.customer_fee
                            )?.toFixed(2)}
                            % of {form?.Other_platforms?.[item?.id]?.amount}{" "}
                            {t("RS")})
                          </Typography>
                        </div>
                        {item.id === "share" && (
                          <div className="mx-4 mt-8 mb-16">
                            <Controller
                              name="other_fee"
                              defaultValue=""
                              control={control}
                              render={({ field }) => (
                                <TextField
                                  {...field}
                                  value={
                                    form.Other_platforms[item.id]
                                      ? form.Other_platforms[item.id]?.other_fee
                                      : ""
                                  }
                                  onChange={(e) => {
                                    delete errors?.Other_platforms[item.id]
                                      ?.other_fee;
                                    const isValidInput =
                                      /^\d+(\.\d{0,2})?$/.test(e.target.value);
                                    let tempValue = { ...form };
                                    if (
                                      Number(e.target.value) <= 100 &&
                                      (isValidInput ||
                                        e.target.value === "" ||
                                        e.target.value === ".")
                                    ) {
                                      tempValue.Other_platforms[
                                        item.id
                                      ].other_fee = e.target.value;
                                      setForm(tempValue);
                                    }
                                  }}
                                  InputLabelProps={{
                                    shrink: true,
                                  }}
                                  className="w-full"
                                  type="number"
                                  variant="outlined"
                                  InputProps={{
                                    inputProps: {
                                      min: 0,
                                      inputMode: "numeric",
                                    },
                                    onKeyPress: handleKeyPress,
                                  }}
                                  label={t("SHARABLEFEE")}
                                  error={
                                    errors.Other_platforms[item.id] &&
                                    errors.Other_platforms[item.id]
                                      ? errors.Other_platforms[item.id]
                                          ?.other_fee
                                      : ""
                                  }
                                  helperText={
                                    errors.Other_platforms[item.id] &&
                                    errors.Other_platforms[item.id]
                                      ? errors.Other_platforms[item.id]
                                          ?.other_fee
                                      : ""
                                  }
                                />
                              )}
                            />
                            <Typography className="mt-2 text-sm">
                              {Number(
                                (((form?.Other_platforms[item.id]?.amount *
                                  form?.Other_platforms[item.id]
                                    ?.customer_fee) /
                                  100) *
                                  Number(
                                    form?.Other_platforms[item.id]?.other_fee
                                  )) /
                                  100
                              ).toFixed(2)}
                              &nbsp;
                              {t("RS")} (
                              {Number(
                                form?.Other_platforms[item.id]?.other_fee
                              )?.toFixed(2)}
                              % of User commission.)
                            </Typography>
                          </div>
                        )}
                        <Controller
                          name="status"
                          defaultValue=""
                          control={control}
                          render={({ field: { onChange, value } }) => (
                            <Autocomplete
                              className="mx-4 mt-8 mb-16"
                              onChange={(event, el) => {
                                onChange(el);
                                console.log(el);
                                setValue("status", el);
                                delete errors?.Other_platforms[item.id]?.status;
                                setForm({
                                  ...form,
                                  Other_platforms: {
                                    ...form.Other_platforms,
                                    [item.id]: {
                                      ...form.Other_platforms[item.id],
                                      status: el.id,
                                    },
                                  },
                                });
                              }}
                              value={
                                form?.Other_platforms[item.id] &&
                                form?.Other_platforms[item.id].status
                                  ? {
                                      id: form?.Other_platforms
                                        ? form?.Other_platforms[item.id]?.status
                                        : "",
                                      label: form?.Other_platforms
                                        ? form?.Other_platforms[item.id]?.status
                                        : "",
                                    }
                                  : ""
                              }
                              options={status_otp}
                              variant="outlined"
                              renderInput={(params) => (
                                <TextField
                                  {...params}
                                  label={t("STATUS")}
                                  error={
                                    errors?.Other_platforms
                                      ? errors?.Other_platforms[item.id]?.status
                                      : ""
                                  }
                                  helperText={
                                    errors?.Other_platforms
                                      ? errors?.Other_platforms[item.id]?.status
                                      : ""
                                  }
                                />
                              )}
                            />
                          )}
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={
                          selected !== ""
                            ? item.id !== selected
                              ? true
                              : loading
                            : false
                        }
                        onClick={() => {
                          setSelected(item.id);
                          setCurrentType(item?.id);
                          onSubmit(
                            form?.Other_platforms
                              ? form?.Other_platforms[item.id]
                              : "",
                            item?.id,
                            "Other_platforms"
                          );
                        }}
                        variant="contained"
                        className="text-white w-fit flex items-center float-right mb-10"
                        color="secondary"
                      >
                        {item.id === selected ? (
                          loading ? (
                            <CircularProgress
                              size={18}
                              style={{ height: 18, width: 18 }}
                            />
                          ) : (
                            "Submit"
                          )
                        ) : (
                          "Submit"
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
            </div>
            {/* ****************************************************************** */}

            <DigitalScreenBannerCommission
              loading={loading}
              onSubmit={onSubmit}
              actionType={actionType}
              form={digitalBannerForm}
              setActionType={setActionType}
              setForm={setDigitalFormBanner}
            />

            <DigitalScreenVideoCommission
              loading={loading}
              onSubmit={onSubmit}
              actionType={actionType}
              form={digitalVideoForm}
              setActionType={setActionType}
              setForm={setDigitalFormVideo}
            />
          </div>
        }
      />
    </React.Fragment>
  );
}

export default ManageCommission;
