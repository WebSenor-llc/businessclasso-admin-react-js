import { yupResolver } from "@hookform/resolvers/yup";
import { Button, TextField, FormControl, FormLabel, RadioGroup, FormControlLabel, Radio, } from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination";
import apiService from "src/app/services/apiService/apiService";
import * as yup from "yup"

export const AddExpensesSchema = yup.object().shape({
    expenses_id: yup.object({
        id: yup.string().required("Income category is required."),
        label: yup.string().required("Income category is required."),
    }),
    amount: yup.number().typeError("Amount is required.").required("Amount is required.")
        .min(1, "Amount must not be less than 1."),
});

const ledger_types = ["Cash", "Bank"]

function OtherIncomeForm({ t, setRefreshTable, setExpanded }) {
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setLoading] = useState(false);
    const { handleSubmit, reset, control, watch, setValue, formState: { errors }, }
        = useForm({
            mode: "onChange",
            resolver: yupResolver(AddExpensesSchema),
            defaultValues: {
                expenses_id: { id: "", label: "" },
                ledger_type: "Cash",
            },
        });

    const onSubmit = (data) => {
        setLoading(true);
        const _form = new FormData();
        _form.append("expenses_id", data?.expenses_id?.id);
        _form.append("amount", data?.amount);
        _form.append('credit_amount', data?.credit_amount)
        _form.append('store_id', user?.data?.selected_store?.id)
        _form.append("ledger_type", data?.ledger_type)
        _form.append("type", "Income")
        apiService.createExpenses(_form).then((res) => {
            if (res?.code === 200) {
                reset()
                setExpanded(false)
                setRefreshTable(true)
                store.dispatch(showMessage({ message: res?.message, variant: "success" }));
            }
        }).catch((error) => console.log(error)).finally(() => setLoading(false));
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid lg:grid-cols-3 gap-20">
                <Controller
                    name="expenses_id"
                    defaultValue=""
                    control={control}
                    render={({ field: { onChange, value } }) => (
                        <DropdownPagination
                            label={t("SELECTINCOMECATEGORY")}
                            onChange={(event, item) => {
                                onChange(item)
                            }}
                            value={value}
                            resource="get-all-expenses"
                            item_type="Income"
                            errors={errors?.expenses_id?.id?.message}
                            helperText={errors?.expenses_id?.id?.message}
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
                            label={t("ENTERAMOUNT")}
                            type="number"
                            variant="outlined"
                            error={errors?.amount || ""}
                            helperText={errors?.amount?.message || ""}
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
                            className="mx-4"
                            label={t("DUEAMOUNT")}
                            type="number"
                            variant="outlined"
                            error={errors?.credit_amount || ""}
                            helperText={errors?.credit_amount?.message || ""}
                        />
                    )}
                />
            </div>

            <div className="mt-10">
                <FormControl>
                    <FormLabel component="legend"> {t("CHOOSELEDGERTYPE")} </FormLabel>
                    <RadioGroup
                        row
                        aria-labelledby="demo-row-radio-buttons-group-label"
                        name="row-radio-buttons-group"
                        value={watch("ledger_type")}
                        onChange={(e) => setValue("ledger_type", e.target.value)}
                    >
                        {ledger_types.map((ledger, index) => {
                            return (
                                <FormControlLabel
                                    key={index}
                                    control={<Radio />}
                                    label={ledger}
                                    value={ledger}
                                />
                            )
                        })}
                    </RadioGroup>
                </FormControl>
            </div>

            <div className="mt-10 w-full flex justify-end">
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

export default OtherIncomeForm