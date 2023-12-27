import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"
import { TextField, Typography, Button, FormControl, FormLabel, RadioGroup, FormControlLabel, Radio } from "@mui/material"
import apiService from "src/app/services/apiService/apiService";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup"
import { useEffect, useState } from "react";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import dayjs from "dayjs";

const schema = yup.object().shape({
    currentAmount: yup.string(),
    ledger_type: yup.string().required("Please select ledger type."),
    amount: yup.number().required("Please enter amount.").typeError("Please enter amount.")
        .min(1, "Amount should not be less than 1."),
})

function SettleAssetsModal({ data, showModal, setShowModal, setIsRefresh }) {
    const [loading, setLoading] = useState(false);
    const [selectedLedger, setSelectedLedger] = useState('')
    const [difference, setDifference] = useState(1)
    const [netProfit, setNetProfit] = useState(0)
    const [netLoss, setNetLoss] = useState(0)
    const { handleSubmit, control, setValue, clearErrors, formState: { errors } }
        = useForm({ mode: 'onChange', resolver: yupResolver(schema) })

    useEffect(() => {
        if (data) {
            setValue("currentAmount", data?.amount)
            setValue("ledger_type", data?.ledger_type)
            setSelectedLedger(data?.ledger_type)
            const today = dayjs()
            const creaedAt = dayjs(data?.date)
            const differenceInDays = today.diff(creaedAt, 'day');
            const amount_after_dep = Number(data?.amount) * ((Number(data?.depreciation) || 0) / 100) * ((differenceInDays || 1) / 365)
            setDifference(differenceInDays)
            const amount = data?.amount - amount_after_dep?.toFixed(2)
            setNetLoss(amount_after_dep)
            setValue("amount", amount)
        }
    }, [data])

    function onSubmit({ amount, ledger_type }) {
        setLoading(true)
        const _payload = new FormData()
        _payload.append("id", data?.id)
        _payload.append("amount", amount)
        _payload.append("ledger_types", ledger_type)
        if (netProfit > 0) {
            _payload.append("income_amount", netProfit)
        }
        if (netLoss > 0) {
            _payload.append("expense_amount", netLoss)
        }
        apiService.settleAssets(_payload).then(res => {
            if (res?.code == 200) {
                setIsRefresh(true)
                setShowModal(false)
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    function handleAmountChange(amount) {
        const orignalAmount = Number(data?.amount)
        if (amount < orignalAmount) {
            setNetLoss(orignalAmount - amount)
            setNetProfit(0)
        } else {
            setNetProfit(amount - orignalAmount)
            setNetLoss(0)
        }
    }

    return (
        <CommonActionModal
            open={showModal}
            handleClose={() => setShowModal(false)}
            title="Assets Settle"
            content={
                <div className="grid gap-20">
                    <Controller
                        name="amount"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                type="number"
                                label="Value After Depreciation"
                                onChange={(e) => {
                                    field.onChange(e)
                                    handleAmountChange(e.target.value)
                                }}
                                value={field?.value}
                                error={errors?.amount?.message || ""}
                                helperText={errors?.amount?.message || ""}
                            />
                        )}
                    />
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
                                    setSelectedLedger(e.target.value)
                                }}
                                value={selectedLedger}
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

                    <div>
                        <Typography className="font-medium">
                            Amount : {data?.amount}
                        </Typography>
                        <Typography className="mt-5 font-medium">
                            Depreciation : {data?.depreciation || 0}%
                        </Typography>
                        <Typography className="mt-5 font-medium">
                            Difference in days : {difference || 1}
                        </Typography>
                        <Typography className="mt-5 font-medium">
                            Value after depreciation : Amount * Depreciation / 100 * Difference Of Days / 365
                        </Typography>
                        {netLoss > 0 && (
                            <Typography className="mt-5 font-medium text-red-600">
                                Net Loss {netLoss?.toFixed(2)}
                            </Typography>
                        )}
                        {netProfit > 0 && (
                            <Typography className="mt-5 font-medium text-green-600">
                                Net Profit {netProfit?.toFixed(2)}
                            </Typography>
                        )}
                    </div>
                </div>
            }
            actions={
                <>
                    <Button
                        variant="contained"
                        disabled={Boolean(loading)}
                        onClick={() => setShowModal(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        color="secondary"
                        variant="contained"
                        disabled={Boolean(loading)}
                        onClick={handleSubmit(onSubmit)}
                    >
                        Submit
                    </Button>
                </>
            }
        />
    )
}

export default SettleAssetsModal