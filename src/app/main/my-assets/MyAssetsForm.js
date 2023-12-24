import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { Autocomplete, TextField, Typography, FormControl, FormLabel, RadioGroup, FormControlLabel, Radio } from "@mui/material";
import { useState } from "react";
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

const assetsTypeOptions = [
  { id: 'current_assets', label: 'Current assets' },
  { id: 'non_current_assets', label: 'Non-current assets', },
]

const nonCurrentAssetsTypeOptions = [
  { id: 'fixed_assets', label: 'Fixed assets' },
  { id: 'non_current_investments', label: 'Non-current investments', },
  { id: 'deferred_tax_assets_net', label: 'Deferred tax assets (Net)', },
  { id: 'long_term_loans_and_advances', label: 'Long-term loans and advances', },
  { id: 'other_non_current_assets', label: 'Other non-current assets', },
]

const currentAssetsTypeOptions = [
  { id: 'current_investments', label: 'Current investments' },
  { id: 'inventories', label: 'Inventories', },
  { id: 'trade_receivables', label: 'Trade receivables', },
  { id: 'cash_and_cash_equivalents', label: 'Cash and cash equivalents', },
  { id: 'short_term_loans_and_advances', label: 'Short-term loans and advances', },
  { id: 'other_current_assets', label: 'Other current assets', },
]

const defaultValues = {
  type: { id: "Fixed", label: "Fixed" },
  assets_type: { id: '', label: '' },
  assets_sub_type: { id: '', label: '' }
};

function MyAssetsForm() {
  const navigate = useNavigate();
  const { user } = store.getState()
  const { assets_id } = useParams();
  const [loading, setLoading] = useState(false);
  const { handleSubmit, control, setValue, clearErrors, watch, formState: { errors } } =
    useForm({
      mode: "onChange", resolver: yupResolver(AssetsSchema), defaultValues,
    });

    const onSubmit = (data) => {
    setLoading(true)
    const _form = new FormData()
    _form.append("store_id", user?.data?.selected_store?.id)
    for (const key in data) {
      if (key == 'type' || key == 'assets_type' || key == 'assets_sub_type') {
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
                  name="assets_type"
                  defaultValue=""
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Autocomplete
                      className="mx-4 mt-8 mb-16"
                      onChange={(event, item) => {
                        onChange(item || "");
                        setValue("assets_sub_type", { id: '', label: '' })
                      }}
                      value={value}
                      options={assetsTypeOptions}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Assets Type"
                          error={errors?.assets_type?.id?.message || ""}
                          helperText={errors?.assets_type?.id?.message || ""}
                        />
                      )}
                    />
                  )}
                />

                <Controller
                  name="assets_sub_type"
                  defaultValue=""
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Autocomplete
                      className="mx-4 mt-8 mb-16"
                      onChange={(event, item) => {
                        onChange(item || "");
                      }}
                      value={value}
                      options={watch("assets_type")?.id == 'current_assets' ? currentAssetsTypeOptions : nonCurrentAssetsTypeOptions}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Assets Sub Type"
                          error={errors?.assets_sub_type?.id?.message || ""}
                          helperText={errors?.assets_sub_type?.id?.message || ""}
                        />
                      )}
                    />
                  )}
                />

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
                      label="Depriciation % (Optional)"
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
              <div>
                <FormControl>
                  <FormLabel component="legend">Choose Ledger Type</FormLabel>
                  <RadioGroup
                    row
                    aria-labelledby="demo-row-radio-buttons-group-label"
                    name="row-radio-buttons-group"
                    onChange={(e) => {
                      clearErrors("ledger_type")
                      setValue("ledger_type", e.target.value)
                    }}
                  >
                    <FormControlLabel
                      value={"Cash"}
                      control={<Radio />}
                      label={"Cash"}
                    />
                    <FormControlLabel
                      value={"Bank"}
                      control={<Radio />}
                      label={"Bank"}
                    />
                  </RadioGroup>
                </FormControl>
                {errors?.ledger_type?.message && <Typography className="text-red-600 text-sm mt-2"> {errors?.ledger_type?.message} </Typography>}
              </div>
            </div>
          )
        }
      />
    </form>
  );
}

export default MyAssetsForm;
