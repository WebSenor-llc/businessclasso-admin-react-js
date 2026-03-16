import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from "@mui/material";
import * as yup from "yup";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { showMessage } from "app/store/fuse/messageSlice";
import apiService from "src/app/services/apiService/apiService";

const schema = yup.object({
  dueAmount: yup.number(),
  amount: yup
    .number()
    .required("Amount is required")
    .typeError("Amount is required")
    .min(1, "Amount must be greater or equal to 1")
    .max(
      yup.ref("dueAmount"),
      "Settle amount cannot be greater than due amount"
    ),
  ledger_types: yup.string().required("Ledger type is required"),
});

const defaultValues = {
  amount: "",
  ledger_types: "Cash",
};

const SettleIncomeAssets = ({ open, refetch, rowData, onClose }) => {
  const [loading, setLoading] = useState(false);

  const {
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (rowData) {
      setValue("amount", rowData?.credit_amount);
      setValue("dueAmount", rowData?.credit_amount);
      setValue("ledger_types", rowData?.ledger_type);
    }
  }, [rowData]);

  const onSubmit = async (data) => {
    const payload = new FormData();
    payload.append("id", rowData?.id);
    payload.append("amount", data?.amount);
    payload.append("ledger_types", data?.ledger_types);

    try {
      setLoading(true);
      await apiService.settleIncomeAssets(payload);
      store.dispatch(
        showMessage({
          variant: "success",
          message: "Settled due amount successfully",
        })
      );
      refetch();
      onClose();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          maxWidth: "600px",
          width: "100%",
        },
      }}
    >
      <DialogTitle>Settle Due Amount</DialogTitle>
      <DialogContent sx={{ padding: 2 }}>
        <form onSubmit={handleSubmit(onSubmit)} className="p-5 grid gap-10">
          <Controller
            name="amount"
            control={control}
            render={({ field }) => (
              <TextField
                autoFocus
                {...field}
                type="number"
                label="Settle Amount"
                placeholder="Settle Amount"
                error={errors?.amount?.message}
                helperText={errors?.amount?.message}
              />
            )}
          />
          <p className="font-medium">
            Due Amount: {Number(rowData?.amount || 0).toFixed(2)}
          </p>

          <div className="mt-10">
            <Controller
              control={control}
              name="ledger_types"
              render={({ field }) => (
                <FormControl error={!!errors?.ledger_types}>
                  <FormLabel component="legend">Choose Ledger Type</FormLabel>
                  <RadioGroup row {...field}>
                    {ledgerOptions.map((option) => (
                      <FormControlLabel
                        key={option}
                        value={option}
                        label={option}
                        control={<Radio />}
                      />
                    ))}
                  </RadioGroup>
                  {errors?.ledger_types?.message && (
                    <Typography className="text-red-600 text-sm mt-2">
                      {errors.ledger_types.message}
                    </Typography>
                  )}
                </FormControl>
              )}
            />
          </div>

          <div className="mt-10 flex justify-end">
            <Button
              type="submit"
              color="secondary"
              disabled={loading}
              variant="contained"
            >
              Submit
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default SettleIncomeAssets;

const ledgerOptions = ["Cash", "Bank"];
