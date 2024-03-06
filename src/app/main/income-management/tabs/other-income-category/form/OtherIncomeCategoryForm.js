import { Button, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, TextField, Typography } from "@mui/material";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import { useState } from "react";
import * as yup from "yup"
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import apiService from "src/app/services/apiService/apiService";

export const AddExpensesHeadSchema = yup.object().shape({
    expense_name: yup.string().required("Income name is required."),
    expense_type: yup.string().required("Income type is required."),
    amount: yup.number().typeError("Amount is required.").required("Amount is required.")
        .min(1, "Amount must not be less than 1."),
});

function OtherIncomeCategoryForm({ t, setRefreshTable, setExpanded }) {
    const { user } = store.getState()
    const [loading, setLoading] = useState(false);
    const { handleSubmit, watch, control, reset, setValue, formState: { errors } }
        = useForm({
            mode: "onChange",
            defaultValues: { expense_type: 'Monthly' },
            resolver: yupResolver(AddExpensesHeadSchema),
        });

    const onSubmit = (data) => {
        setLoading(true)
        const _form = new FormData();
        _form.append("store_id", user?.data?.selected_store?.id)
        _form.append("type", "Income")
        for (const key in data) {
            _form.append(key, data[key]);
        }
        apiService.createExpensesHead(_form).then((res) => {
            if (res?.status == 200) {
                reset();
                setRefreshTable(true)
                setExpanded(false)
                store.dispatch(
                    showMessage({ message: res?.message, variant: "success" })
                );
            }
        }).catch((error) => console.log(error)).finally(() => setLoading(false));
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid">
                <Controller
                    name="expense_name"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            label={t("INCOMECATEGORYNAME")}
                            type="text"
                            variant="outlined"
                            error={errors?.expense_name || ""}
                            helperText={errors?.expense_name?.message || ""}
                        />
                    )}
                />

                <FormControl>
                    <FormLabel id="demo-row-radio-buttons-group-label">
                        {t("SELECTINCOMETYPE")}
                    </FormLabel>
                    <Controller
                        name="expense_type"
                        defaultValue=""
                        control={control}
                        render={({ field: { onChange } }) => (
                            <RadioGroup
                                row
                                aria-labelledby="demo-row-radio-buttons-group-label"
                                name="row-radio-buttons-group"
                                defaultValue="Monthly"
                                onChange={(event, item) => {
                                    onChange(item);
                                    setValue('expense_type', item);
                                }}
                            >
                                <FormControlLabel
                                    value="Monthly"
                                    control={<Radio />}
                                    label={t("MONTHLYINCOME")}
                                />
                                <FormControlLabel
                                    value="Annually"
                                    control={<Radio />}
                                    label={t("ANNUALLYINCOME")}
                                />
                            </RadioGroup>
                        )}
                    />
                    {errors?.expense_type?.message && (
                        <Typography className="mt-2 text-red-600"> {errors?.expense_type?.message} </Typography>
                    )}
                </FormControl>

                <Controller
                    name="amount"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            label={`${watch("expense_type") == "Monthly"
                                ? t("MONTHLYINCOME")
                                : t("ANNUALLYINCOME")
                                }`}
                            type="number"
                            variant="outlined"
                            error={errors?.amount || ""}
                            helperText={errors?.amount?.message || ""}
                        />
                    )}
                />
            </div>

            <div className="mt-4 flex justify-end w-full">
                <Button
                    variant="contained"
                    color="secondary"
                    type="submit"
                    disabled={loading ? true : false}
                >
                    {t("SUBMIT")}
                </Button>
            </div>
        </form>
    )
}

export default OtherIncomeCategoryForm