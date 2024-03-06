import { Button, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, TextField, Typography } from "@mui/material";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import * as yup from "yup"
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import apiService from "src/app/services/apiService/apiService";

const expenses_type_options = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Half-Year', 'Annually']

export const AddExpensesHeadSchema = yup.object().shape({
    expense_name: yup.string().required("Expenses name is required."),
    expense_type: yup.string().required("Expenses type is required."),
    amount: yup.number().typeError("Amount is required.").required("Amount is required.")
        .min(1, "Amount must not be less than 1."),
});

function ExpensesCategoryForm({ t, setExpanded, setRefreshTable, editData, setEditData, user }) {
    const [loading, setLoading] = useState(false);
    const { handleSubmit, watch, control, reset, setValue, formState: { errors } }
        = useForm({
            mode: "onChange",
            defaultValues: { expense_type: 'Monthly' },
            resolver: yupResolver(AddExpensesHeadSchema),
        });

    useEffect(() => {
        if (editData) {
            setValue("expense_name", editData?.expense_name)
            setValue("expense_type", editData?.type)
            setValue("amount", editData?.amount)
        }
    }, [editData])

    const onSubmit = (data) => {
        setLoading(true)
        const _form = new FormData();
        _form.append("store_id", user?.data?.selected_store?.id)
        _form.append("type", "Expenses")
        for (const key in data) {
            _form.append(key, data[key]);
        }
        if(!editData){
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
        } else {
            _form.append("id", editData?.id)
            apiService.updateExpensesHead(_form).then(res => {
                if (res?.status == 200) {
                    reset();
                    setRefreshTable(true)
                    setExpanded(false)
                    setEditData(null)
                    store.dispatch(
                        showMessage({ message: res?.message, variant: "success" })
                    );
                }  
            }).catch((error) => console.log(error)).finally(() => setLoading(false));
        }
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
                            label={t("EXPENSESCATEGORYNAME")}
                            type="text"
                            variant="outlined"
                            error={errors?.expense_name || ""}
                            helperText={errors?.expense_name?.message || ""}
                        />
                    )}
                />

                <FormControl>
                    <FormLabel id="demo-row-radio-buttons-group-label">
                        {t("SELECTEXPENSESTYPE")}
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
                                {expenses_type_options?.map((item, index) => (
                                    <FormControlLabel
                                        key={index}
                                        value={item}
                                        control={<Radio />}
                                        label={item + " " + t("EXPENSES")}
                                    />
                                ))}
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
                            label={`${t("ENTER")} ${watch("expense_type")} ${t("EXPENSEAMOUNT")}`}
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

export default ExpensesCategoryForm