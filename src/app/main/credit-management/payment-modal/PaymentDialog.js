import { yupResolver } from "@hookform/resolvers/yup"
import { Autocomplete, Button, TextField } from "@mui/material"
import { useEffect, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"
import apiService from "src/app/services/apiService/apiService"
import * as yup from "yup"
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice"
import { ledger_type_options } from "./options"

const schema = yup.object().shape({
    ledger_type: yup.object().when("type", {
        is: 'sale',
        then: () => yup.object({
            id: yup.string().required("Ledger type is required."),
            label: yup.string().required("Ledger type is required.")
        })
    }),
    amount: yup.number().min(1, "Amount can not be in negative.")
        .typeError("Amount is required.").required("Amount is required.")
        .max(yup.ref("due"), "Amount should not greater than due amount.")
})

function PaymentDialog(props) {
    const [loading, setLoading] = useState(false)
    const { show, setShow, type, setIsRefresh, data, title } = props
    const { handleSubmit, control, setValue, formState: { errors } } = useForm({
        mode: 'onChange',
        defaultValues: {
            ledger_type: { id: '', label: '' }
        },
        resolver: yupResolver(schema)
    })

    useEffect(() => {
        if (data) {
            setValue("type", type)
            setValue("due", type == 'purchase' ? data?.purchase_due : data?.sale_due)
        }
    }, [data])

    const onSubmit = (submittedData) => {
        setLoading(true)
        const _payload = new FormData()
        if (type == 'purchase') {
            _payload.append("purchase_id", data?.id)
        } else {
            _payload.append("ledger_type", submittedData?.ledger_type?.id)
            _payload.append("sale_id", data?.id)
        }
        _payload.append("amount", submittedData?.amount)
        _payload.append('type', type);
        apiService.paymentsAndReceipts(_payload).then(res => {
            if (res?.code == 200) {
                setIsRefresh(true)
                setShow(false)
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return (
        <CommonActionModal
            title={title}
            open={show}
            handleClose={() => setShow(false)}
            content={
                <div className="py-10 grid gap-20">
                    {type == 'sale' && (
                        <Controller
                            name="ledger_type"
                            defaultValue=""
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <Autocomplete
                                    onChange={(event, item) => {
                                        onChange(item);
                                    }}
                                    value={value}
                                    disablePortal
                                    options={ledger_type_options}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label="Ledger Type"
                                            error={!!errors?.ledger_type?.id?.message}
                                            helperText={errors?.ledger_type?.id?.message || ""}
                                        />
                                    )}
                                />
                            )}
                        />
                    )}
                    
                    <Controller
                        name="amount"
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <TextField
                                {...field}
                                type="number"
                                label="Paid Amount"
                                className="w-full"
                                error={!!errors?.amount?.message}
                                helperText={errors?.amount?.message}
                            />
                        )}
                    />
                </div>
            }
            actions={
                <>
                    <Button
                        variant="contained"
                        onClick={() => setShow(false)}
                    >
                        Cancel
                    </Button>

                    <Button
                        color="secondary"
                        variant="contained"
                        disabled={!!loading}
                        onClick={handleSubmit(onSubmit)}
                    >
                        Submit
                    </Button>
                </>
            }
        />
    )
}

export default PaymentDialog
