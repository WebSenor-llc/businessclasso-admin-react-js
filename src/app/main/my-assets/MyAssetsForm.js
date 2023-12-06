import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { Autocomplete, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { AssetsSchema } from "./schema";
import dayjs from "dayjs";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";

const defaultValues = {
  type: { id: "Fixed", label: "Fixed" },
  ledger_type: { id: "", label: "" }
};

function MyAssetsForm() {
  const navigate = useNavigate();
  const { user } = store.getState()
  const { assets_id } = useParams();
  const [loading, setLoading] = useState(false);
  const { handleSubmit, control, setValue, formState: { errors } } =
    useForm({
      mode: "onChange",
      resolver: yupResolver(AssetsSchema),
      defaultValues,
    });

  const onSubmit = (data) => {
    setLoading(true)
    const _form = new FormData()
    _form.append("store_id", user?.data?.selected_store_id)
    for (const key in data) {
      if (key == 'type' || key == 'ledger_type') {
        _form.append(key, data[key]?.id)
      } else if (key == 'date') {
        _form.append(key, dayjs(data[key]).format("YYYY-MM-DD"))
      } else {
        _form.append(key, data[key])
      }
    }
    apiService.ceateAssets(_form).then(res => {
      if (res?.code == 200) {
        store.dispatch(
          showMessage({ message: res?.message, variant: "success" })
        );
        navigate("/apps/my-assets/list");
      }
    }).catch((error) => console.log(error)).finally(() => setLoading(false));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FusePageCarded
        header={
          <CommonFormHeader
            navigateBack={() => navigate(-1)}
            title={"Assets"}
            loading={loading}
            id={assets_id}
          />
        }
        content={
          loading ? (
            <FuseLoading />
          ) : (
            <div className="p-16 sm:p-24 min-h-[80vh]">
              <div className="grid gap-10 lg:grid-cols-3 mt-6">
                <Controller
                  name="type"
                  defaultValue=""
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Autocomplete
                      className="mx-4 mt-8 mb-16"
                      onChange={(event, item) => {
                        onChange(item || "");
                        setValue("type", item);
                      }}
                      value={value}
                      options={[
                        { id: "Fixed", label: "Fixed" },
                        { id: "Moving", label: "Moving" },
                      ]}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Type"
                          error={errors?.type?.id?.message || ""}
                          helperText={errors?.type?.id?.message || ""}
                        />
                      )}
                    />
                  )}
                />

                <Controller
                  name="ledger_type"
                  defaultValue=""
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Autocomplete
                      className="mx-4 mt-8 mb-16"
                      onChange={(event, item) => {
                        onChange(item || "");
                        setValue("ledger_type", item);
                      }}
                      value={value}
                      options={[
                        { id: "Cash", label: "Cash" },
                        { id: "Credit", label: "Credit" },
                        { id: "Bank", label: "Bank" },
                      ]}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Ledger Type"
                          error={errors?.ledger_type?.id?.message || ""}
                          helperText={errors?.ledger_type?.id?.message || ""}
                        />
                      )}
                    />
                  )}
                />

                <Controller
                  name="credit_amount"
                  defaultValue="0"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label="Credit Amount"
                      type="number"
                      variant="outlined"
                      error={Boolean(errors?.credit_amount)}
                      helperText={errors?.credit_amount?.message}
                    />
                  )}
                />

                <Controller
                  name="assets_name"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label="Assets Name"
                      type="text"
                      variant="outlined"
                      error={Boolean(errors?.assets_name)}
                      helperText={errors?.assets_name?.message}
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
                      label="Assets Value"
                      type="number"
                      variant="outlined"
                      error={Boolean(errors?.amount)}
                      helperText={errors?.amount?.message}
                    />
                  )}
                />

                <Controller
                  name="depreciation"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      className="mx-4 mt-8 mb-16"
                      label="Depriciation %"
                      type="number"
                      variant="outlined"
                      error={Boolean(errors?.depreciation)}
                      helperText={errors?.depreciation?.message}
                    />
                  )}
                />

                <Controller
                  name={`date`}
                  control={control}
                  defaultValue={dayjs()}
                  render={({ field }) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DemoContainer components={["DatePicker", "DatePicker"]}>
                        <DatePicker
                          className="w-full"
                          {...field}
                          format="DD-MM-YYYY"
                          label="Migration Date"
                          slotProps={{
                            textField: {
                              helperText: errors?.date?.message || "",
                              error: errors?.date?.message || "",
                            },
                          }}
                        />
                      </DemoContainer>
                    </LocalizationProvider>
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

export default MyAssetsForm;
