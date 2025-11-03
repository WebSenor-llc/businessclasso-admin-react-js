import { TextField, Typography, Button, FormControl, FormLabel, RadioGroup, FormControlLabel, Radio } from "@mui/material"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"
import apiService from "src/app/services/apiService/apiService";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup"
import { useEffect, useState } from "react";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";

const schema = yup.object().shape({
    currentAmount: yup.string(),
    ledger_type: yup.string().required("Please select ledger type."),
    amount: yup.number().required("Please enter amount.")
        .typeError("Please enter amount.")
        .positive("Amount must be positive.")
        .test("is-less-than-current", "Amount should not be greater than available amount.", function (value) {
            const currentAmount = this.parent.currentAmount;
            return value <= currentAmount;
        }),
})

function CapitalSettleModal({ t, data, showModal, setShowModal, setIsRefresh }) {
    const [loading, setLoading] = useState(false);
    const { handleSubmit, control, setValue, clearErrors, formState: { errors } }
        = useForm({ mode: 'onChange', resolver: yupResolver(schema) })

    useEffect(() => {
        if (data) {
            setValue("currentAmount", data?.amount)
        }
    }, [])

    function onSubmit({ amount, ledger_type }) {
        setLoading(true)
        const _payload = new FormData()
        _payload.append("id", data?.id)
        _payload.append("amount", amount)
        _payload.append("ledger_types", ledger_type)
        apiService.settleCapital(_payload).then(res => {
            if (res?.code == 200) {
                setIsRefresh(true)
                setShowModal(false)
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return (
        <CommonActionModal
            open={showModal}
            handleClose={() => setShowModal(false)}
            title={t("SETTLECAPITAL")}
            content={
                <div className="grid gap-20">
                    <Controller
                        name="amount"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                type="number"
                                label={t("ENTERAMOUNT")}
                                error={errors?.amount?.message || ""}
                                helperText={errors?.amount?.message || ""}
                            />
                        )}
                    />
                    <div>
                        <FormControl>
                            <FormLabel component="legend"> {t("CHOOSELEDGERTYPE")} </FormLabel>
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
                                    label={t("CASH")}
                                />
                                <FormControlLabel
                                    value={"Bank"}
                                    control={<Radio />}
                                    label={t("BANK")}
                                />
                                <FormControlLabel
                                    value={"Asset"}
                                    control={<Radio />}
                                    label={t("Asset")}
                                />
                            </RadioGroup>
                        </FormControl>
                        {errors?.ledger_type?.message && <Typography className="text-red-600 text-sm mt-2"> {errors?.ledger_type?.message} </Typography>}
                    </div>
                </div>
            }
            actions={
                <>
                    <Button
                        disabled={Boolean(loading)}
                        onClick={() => setShowModal(false)}
                    >
                        {t("CANCEL")}
                    </Button>
                    <Button
                        color="secondary"
                        variant="contained"
                        disabled={Boolean(loading)}
                        onClick={handleSubmit(onSubmit)}
                    >
                        {t("SUBMIT")}
                    </Button>
                </>
            }
        />
    )
}

export default CapitalSettleModal