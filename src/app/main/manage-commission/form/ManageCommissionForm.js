import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import Formsy from "formsy-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { banners_option, other_platform_opt, status_otp, type_opt } from "./fields_options";
import apiService from "src/app/services/apiService/apiService";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { ManageCommissionSchema } from "./schema";
import { Autocomplete, TextField } from "@mui/material";
import store from "app/store/index";

const defaultValues = {
  type: { id: "", label: "" },
  action_type: { id: "", label: "" },
  status: { id: "Active", label: "Active" },
}

function ManageCommissionForm() {
  const navigate = useNavigate();
  const { commission_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [noDataFound, setNoDataFound] = useState(false);
  const [actionTypeOptions, setActionTypeOptions] = useState([]);
  const { handleSubmit, setValue, control, formState: { errors } } =
    useForm({
      mode: "onChange",
      defaultValues,
      resolver: yupResolver(ManageCommissionSchema)
    })

  const getMasterCommissionDetails = () => {
    setLoading(true);
    apiService
      .getMasterCommission(commission_id)
      .then((res) => {
        if (res?.code === 200) {
          if (!res?.data) {
            setNoDataFound(true)
          }
          setValue("type", { id: res?.data?.type, label: res?.data?.type })
          setValue("action_type", { id: res?.data?.action_type, label: res?.data?.action_type })
          setValue("status", { id: res?.data?.status, label: res?.data?.status })
          setValue("amount", res?.data?.amount)
          setValue("admin_fee", res?.data?.admin_fee)
          setValue("other_fee", res?.data?.other_fee)
          setValue("commission", res?.data?.commission)
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (commission_id) {
      getMasterCommissionDetails();
    }
  }, []);
  const handleKeyPress = (event) => {
    if (event.key === '-' || event.key === 'e' || event.key === 'E') {
      event.preventDefault();
    }
  };


  const onSubmit = async (data) => {
    setLoading(true)
    const _form = new FormData()

    for (const key in data) {
      if (key == 'status' || key == 'type' || key == 'action_type') {
        _form.append(key, data[key]?.id)
      } else {
        _form.append(key, data[key])
      }
    }

    if (commission_id) {
      _form.append("_method", "PUT");

      await apiService
        .updateMasterCommission(commission_id, _form)
        .then((res) => {
          if (res.code === 200) {
            navigate("/apps/manage-commission/list");
            store.dispatch(
              showMessage({
                message: "Commission Updated Successfully",
                variant: "success",
              })
            )
          }
        })
        .catch((error) => console.log(error))
        .finally(() => setLoading(false));
    } else {
      await apiService
        .addMasterCommission(_form)
        .then((res) => {
          if (res.code === 200) {
            navigate("/apps/manage-commission/list");
            store.dispatch(
              showMessage({
                message: "Commission Created Successfully",
                variant: "success",
              })
            );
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
        classes={{
          content: "flex",
          contentCard: "overflow-hidden",
          header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
        }}
        header={
          <CommonFormHeader
            redirectUrl={"/apps/manage-commission/list"}
            title={"Commission"}
            id={commission_id}
            handleSubmit={handleSubmit}
          />
        }
        content={
          loading ? (
            <FuseLoading />
          ) : (
            <div className="p-16 sm:p-24 max-w-3xl">
              <Formsy
                className="flex flex-col justify-center w-full"
              >
                <div className="grid gap-10 lg:grid-cols-2">
                  <Controller
                    name="type"
                    defaultValue=""
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                          onChange(item);
                          setValue("type", item);
                          if (item?.id == 'Other_platforms') {
                            setActionTypeOptions(other_platform_opt)
                          } else {
                            setActionTypeOptions(banners_option)
                          }
                        }}
                        value={value}
                        options={type_opt}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Type"
                            error={errors?.type || ""}
                            helperText={errors?.type?.id?.message || ""}
                          />
                        )}
                      />
                    )}
                  />

                  <Controller
                    name="action_type"
                    defaultValue=""
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                          onChange(item);
                          setValue("action_type", item);
                        }}
                        value={value}
                        options={actionTypeOptions}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Action Type"
                            error={errors?.action_type || ""}
                            helperText={errors?.action_type?.id?.message || ""}
                          />
                        )}
                      />
                    )}
                  />

                  <Controller
                    name="amount"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="number"
                        InputProps={{
                                    inputProps: {
                                        min: 0,
                                        inputMode: 'numeric',
                                    },
                                    onKeyPress: handleKeyPress,
                                }}
                        label="Amount (Rate seen by Partner)"
                        error={errors?.amount?.message || ""}
                        helperText={errors?.amount?.message || ""}
                      />
                    )}
                  />

                  <Controller
                    name="admin_fee"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="number"
                        InputProps={{
                                    inputProps: {
                                        min: 0,
                                        inputMode: 'numeric',
                                    },
                                    onKeyPress: handleKeyPress,
                                }}
                        label="Admin Fee"
                        error={errors?.admin_fee?.message || ""}
                        helperText={errors?.admin_fee?.message || ""}
                      />
                    )}
                  />

                  <Controller
                    name="commission"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="number"
                        InputProps={{
                                    inputProps: {
                                        min: 0,
                                        inputMode: 'numeric',
                                    },
                                    onKeyPress: handleKeyPress,
                                }}
                        label="Commission"
                        error={errors?.commission?.message || ""}
                        helperText={errors?.commission?.message || ""}
                      />
                    )}
                  />

                  <Controller
                    name="status"
                    defaultValue=""
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                          onChange(item);
                          setValue("status", item);
                        }}
                        value={value}
                        options={status_otp}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Status"
                            error={errors?.status || ""}
                            helperText={errors?.status?.id?.message || ""}
                          />
                        )}
                      />
                    )}
                  />

                  <Controller
                    name="other_fee"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="number"
                        InputProps={{
                                    inputProps: {
                                        min: 0,
                                        inputMode: 'numeric',
                                    },
                                    onKeyPress: handleKeyPress,
                                }}
                        label="Other Fee"
                        error={errors?.other_fee?.message || ""}
                        helperText={errors?.other_fee?.message || ""}
                      />
                    )}
                  />
                </div>
              </Formsy>
            </div>
          )
        }
      />
    </form>
  );
}

export default ManageCommissionForm;
