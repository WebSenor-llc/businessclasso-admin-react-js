import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { Autocomplete, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { MySupplierSchema } from "../schema";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import AppConfig from "src/utils/appConfig";
import { useTranslation } from "react-i18next";

function MySupplierForm() {
  const { t } = useTranslation("supplier");
  const navigate = useNavigate();
  const { user } = store.getState();
  const { supplier_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [noDataFound, setNoDataFound] = useState(false);
  const [areasOptions, setAreasOptions] = useState([]);
  const [addressData, setAddressData] = useState([]);
  const {
    handleSubmit,
    setValue,
    control,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(MySupplierSchema),
  });

  const getPincodes = () => {
    const pincode = watch("pincode");
    if (pincode) {
      apiService
        .getPincodeData(pincode)
        .then((res) => {
          if (res?.code === 200) {
            const temp = [];
            res?.data[0]?.PostOffice?.map((item) => {
              temp.push({ id: item?.Name, label: item?.Name });
            });
            setAreasOptions(temp);
            setAddressData(res?.data[0]?.PostOffice);
          }
        })
        .catch((error) => console.log(error));
    }
  };

  useEffect(() => {
    const getPincodeData = setTimeout(() => {
      getPincodes();
    }, 500);

    return () => clearTimeout(getPincodeData);
  }, [watch("pincode")]);

  const getAdrress = (pincode) => {
    const selected = addressData?.find((item) => item?.Name === pincode?.id);
    setValue("state", selected?.State);
    setValue("city", selected?.District);
    setValue("country", selected?.Country);
    setValue("tehsil", selected?.Block);
  };

  const getSupplierDetails = () => {
    setLoading(true);
    apiService
      .getSupplierById(supplier_id)
      .then((res) => {
        if (res?.code == 200) {
          if (!res?.data) {
            setNoDataFound(true);
          } else {
            setValue("area", {
              id: res?.data?.area ?? "",
              label: res?.data?.area ?? "",
            });
            setValue("name", res?.data?.name ?? "");
            setValue("city", res?.data?.city ?? "");
            setValue("email", res?.data?.email ?? "");
            setValue("phone", res?.data?.phone ?? "");
            setValue("state", res?.data?.state ?? "");
            setValue("gst_no", res?.data?.gst_no ?? "");
            setValue("tehsil", res?.data?.tehsil ?? "");
            setValue("country", res?.data?.country ?? "");
            setValue("pincode", res?.data?.pincode ?? "");
            setValue("ward_no", res?.data?.ward_no ?? "");
            setValue("shop_no", res?.data?.shop_no ?? "");
            setValue("sector_no", res?.data?.sector_no ?? "");
            setValue("street_no", res?.data?.street_no ?? "");
            setValue("street_name", res?.data?.street_name ?? "");
          }
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (
      user?.data?.selected_store?.is_exempted != 1 &&
      user?.data?.selected_store?.type_of_ownership ==
        AppConfig.store_register_id
    ) {
      setValue("is_gst_required", true);
    }
    if (supplier_id) {
      getSupplierDetails();
    }
  }, []);

  const onSubmit = (data) => {
    setLoading(true);
    const _form = new FormData();

    _form.append("address", data?.area);
    _form.append("store_id", user?.data?.selected_store?.id);

    for (const key of Object.keys(data)) {
      if (data?.[key] && key !== "address") {
        if (key == "area") {
          _form.append(key, data[key]?.id);
        } else {
          _form.append(key, data[key]);
        }
      }
    }

    if (!supplier_id) {
      apiService
        .createSupplier(_form)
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
      _form.append("supplier_id", supplier_id);
      apiService
        .updateSupplier(supplier_id, _form)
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

  return noDataFound ? (
    <FuseNoDataFound title={"Data"} />
  ) : (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FusePageCarded
        header={
          <CommonFormHeader
            navigateBack={() => navigate(-1)}
            title={t("SUPPLIER")}
            loading={loading}
            id={supplier_id}
          />
        }
        content={
          loading ? (
            <FuseLoading />
          ) : (
            <div className="p-16 sm:p-24 min-h-[80vh]">
              <div className="grid gap-10 lg:grid-cols-3 mt-6">
                <Controller
                  name="name"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label={t("NAME")}
                      type="text"
                      variant="outlined"
                      error={errors?.name || ""}
                      helperText={errors?.name?.message || ""}
                    />
                  )}
                />

                <Controller
                  name="email"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label={t("EMAILOPTIONAL")}
                      type="text"
                      variant="outlined"
                      error={errors?.email || ""}
                      helperText={errors?.email?.message || ""}
                    />
                  )}
                />

                <Controller
                  name="phone"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label={t("PHONENUMBER")}
                      type="number"
                      variant="outlined"
                      error={errors?.phone || ""}
                      helperText={errors?.phone?.message || ""}
                    />
                  )}
                />

                {user?.data?.selected_store?.is_exempted != 1 &&
                  user?.data?.selected_store?.type_of_ownership ==
                    AppConfig.store_register_id && (
                    <Controller
                      name="gst_no"
                      defaultValue=""
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          type="text"
                          variant="outlined"
                          className="mx-4 mt-8 mb-16"
                          error={errors?.gst_no || ""}
                          label={t("GSTNUMBEROPTIONAL")}
                          onChange={(e) => {
                            field.onChange(e);
                            if (e.target.value) {
                              setValue("gst_no", e.target.value?.toUpperCase());
                            }
                          }}
                          helperText={errors?.gst_no?.message || ""}
                        />
                      )}
                    />
                  )}

                <Controller
                  name="pincode"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label={t("PINCODE")}
                      type="number"
                      variant="outlined"
                      error={errors?.pincode || ""}
                      helperText={errors?.pincode?.message || ""}
                      fullWidth
                    />
                  )}
                />

                <Controller
                  name="area"
                  defaultValue=""
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Autocomplete
                      onChange={(event, item) => {
                        onChange(item);
                        getAdrress(item);
                      }}
                      value={value}
                      className="mx-4 mt-8 mb-16"
                      disablePortal
                      options={areasOptions}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label={t("AREA")}
                          error={errors?.area?.id?.message || ""}
                          helperText={errors?.area?.id?.message || ""}
                        />
                      )}
                    />
                  )}
                />

                <Controller
                  name="country"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label={t("COUNTRY")}
                      type="text"
                      variant="outlined"
                      disabled
                      fullWidth
                    />
                  )}
                />

                <Controller
                  name="state"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label={t("STATE")}
                      type="text"
                      variant="outlined"
                      disabled
                      fullWidth
                    />
                  )}
                />

                <Controller
                  name="city"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label={t("CITY")}
                      type="text"
                      variant="outlined"
                      disabled
                      fullWidth
                    />
                  )}
                />

                <Controller
                  name="tehsil"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      fullWidth
                      {...field}
                      type="text"
                      label="Tehsil"
                      variant="outlined"
                      className="mx-4 mt-8 mb-16"
                      error={errors?.tehsil?.message}
                    />
                  )}
                />

                <Controller
                  name="ward_no"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      fullWidth
                      {...field}
                      type="number"
                      variant="outlined"
                      label="Ward No. (Optional)"
                      className="mx-4 mt-8 mb-16"
                    />
                  )}
                />

                <Controller
                  name="sector_no"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      fullWidth
                      {...field}
                      type="number"
                      variant="outlined"
                      className="mx-4 mt-8 mb-16"
                      label="Sector No. (Optional)"
                    />
                  )}
                />

                <Controller
                  name="shop_no"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      fullWidth
                      {...field}
                      type="number"
                      variant="outlined"
                      label="Shop No. (Optional)"
                      className="mx-4 mt-8 mb-16"
                    />
                  )}
                />

                <Controller
                  control={control}
                  name="street_name"
                  render={({ field }) => (
                    <TextField
                      fullWidth
                      {...field}
                      type="text"
                      variant="outlined"
                      className="mx-4 mt-8 mb-16"
                      label="Street Name (Optional)"
                    />
                  )}
                />

                <Controller
                  name="street_no"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      fullWidth
                      {...field}
                      type="number"
                      variant="outlined"
                      className="mx-4 mt-8 mb-16"
                      label="Street No. (Optional)"
                    />
                  )}
                />
              </div>
            </div>
          )
        }
      />
    </form>
  );
}

export default MySupplierForm;
