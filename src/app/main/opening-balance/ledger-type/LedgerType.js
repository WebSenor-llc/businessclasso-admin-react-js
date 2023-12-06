import { Button, TextField, Typography } from "@mui/material"
import { Controller, useForm } from "react-hook-form"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup";
import dayjs from "dayjs";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import { useEffect } from "react";

const schema = yup.object().shape({
    balance: yup.string().required('Balance is required.')
})

function Ledger({ item, index, setLoading, setData }) {
    const { handleSubmit, control, setValue, formState: { errors } } = useForm({
        mode: 'onChange',
        resolver: yupResolver(schema)
    })

    useEffect(() => {
        setValue("balance", item?.balance || '')
        setValue('migration_date', item?.migration_date ? dayjs(item?.migration_date) : dayjs())
    }, [item])

    const onSubmit = (data) => {
        setLoading(true)
        const _form = new FormData()
        _form.append("_method", "PUT")
        _form.append("balance", data?.balance)
        _form.append('migration_date', dayjs(data?.migration_date).format('YYYY-MM-DD'))
        apiService.updateOpeningBalance(item?.id, _form).then(res => {
            if (res?.code == 200) {
                setData(res?.data)
                store.dispatch(
                    showMessage({ message: res?.message, variant: "success" })
                )
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} key={index}>
            <div className="flex items-center gap-5 px-5">
                <Typography className="font-semibold text-lg">
                    {item?.ledger_type}
                </Typography>
            </div>

            <div className="flex items-center gap-5">
                <div className="grid gap-10 lg:grid-cols-2 mt-6">
                    <Controller
                        name={`balance`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                className="mx-4 mt-8 mb-16"
                                label="Balance"
                                type="number"
                                variant="outlined"
                                disabled={item?.balance != 0 ? true : false}
                                error={Boolean(errors?.balance)}
                                helperText={
                                    errors?.balance?.message
                                }
                            />
                        )}
                    />

                    <Controller
                        name={`migration_date`}
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DemoContainer components={["DatePicker", "DatePicker"]}>
                                    <DatePicker
                                        className="w-full"
                                        {...field}
                                        format="DD-MM-YYYY"
                                        label="Migration Date"
                                        disabled={item?.balance != 0 ? true : false}
                                        disableFuture
                                        slotProps={{
                                            textField: {
                                                helperText:
                                                    errors?.migration_date
                                                        ?.message || "",
                                                error:
                                                    errors?.migration_date
                                                        ?.message || "",
                                            },
                                        }}
                                    />
                                </DemoContainer>
                            </LocalizationProvider>
                        )}
                    />
                </div>

                {item?.balance == 0 && (
                    <div>
                        <Button
                            className="whitespace-nowrap mx-4 mt-8 mb-16 font-semibold"
                            variant="contained"
                            color="secondary"
                            type="submit"
                        >
                            Save
                        </Button>
                    </div>
                )}
            </div>
        </form>
    )
}

export default Ledger