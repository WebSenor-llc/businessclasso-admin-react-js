import { yupResolver } from "@hookform/resolvers/yup";
import { Button, TextField } from "@mui/material";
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
        id: yup.string().required("Expenses category is required."),
        label: yup.string().required("Expenses category is required."),
    }),
    amount: yup.number().typeError("Amount is required.").required("Amount is required.")
        .min(1, "Amount must not be less than 1."),
});

function ExpensesForm({ setRefreshTable, setExpanded }) {
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setLoading] = useState(false);
    const { handleSubmit, reset, control, formState: { errors }, }
        = useForm({
            mode: "onChange",
            resolver: yupResolver(AddExpensesSchema),
            defaultValues: {
                expenses_id: { id: "", label: "" },
            },
        });

    const onSubmit = (data) => {
        setLoading(true);
        const _form = new FormData();
        _form.append("expenses_id", data?.expenses_id?.id);
        _form.append("amount", data?.amount);
        _form.append('credit_amount', data?.credit_amount)
        _form.append('store_id', user?.data?.selected_store?.id)
        _form.append("type", "Expenses")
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
                            label={"Select Expense Category"}
                            onChange={(event, item) => {
                                onChange(item)
                            }}
                            value={value}
                            resource="get-all-expenses"
                            item_type="Expenses"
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
                            label={"Enter Amount"}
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
                            label={"Credit Amount"}
                            type="number"
                            variant="outlined"
                            error={errors?.credit_amount || ""}
                            helperText={errors?.credit_amount?.message || ""}
                        />
                    )}
                />
            </div>

            <div className="mt-10 w-full flex justify-end">
                <Button
                    variant="contained"
                    color="secondary"
                    type="submit"
                    disabled={loading ? true : false}
                >
                    Save
                </Button>
            </div>
        </form>
    )
}

export default ExpensesForm