import { useState } from "react"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"
import { TextField, FormControl, Button, RadioGroup, FormControlLabel, Radio, Typography } from "@mui/material"
import { useForm, Controller } from "react-hook-form"
import store from "app/store/index"
import { showMessage } from "app/store/fuse/messageSlice"
import apiService from "src/app/services/apiService/apiService"
import dayjs from "dayjs"

function UpdateBalance({ t, modal, item, setModal, getOpeningBalanceDetails }) {
    const [loading, setLoading] = useState(false)
    const [editType, setEditType] = useState('incr')
    const { handleSubmit, watch, control, formState: { errors } } = useForm()

    const onSubmit = (data) => {
        let newBalance = 0
        if (editType == 'incr') {
            newBalance = Number(item?.balance) + Number(data?.new_balance)
        } else {
            newBalance = Number(item?.balance) - Number(data?.new_balance)
        }
        setLoading(true)
        const _form = new FormData()
        _form.append("_method", "PUT")
        _form.append("type", "edit")
        _form.append("balance", newBalance)
        _form.append('migration_date', dayjs(item?.migration_date).format('YYYY-MM-DD'))
        _form.append("updated_balance", data?.new_balance)
        _form.append("amount_status", editType == 'incr' ? "increase" : "decrease")
        apiService.updateOpeningBalance(item?.id, _form).then(res => {
            if (res?.code == 200) {
                getOpeningBalanceDetails()
                store.dispatch(
                    showMessage({ message: res?.message, variant: "success" })
                )
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return (
        <CommonActionModal
            open={modal.show}
            title={t("UPDATE") + " " + modal?.data?.ledger_type + " " + t("OPENINGBALANCE")}
            handleClose={() => setModal({ show: false, data: null })}
            content={
                <div className="mx-4 grid gap-10">
                    <Typography className="text-sm font-medium"> {t("CURRENTBALANCE")} : {item?.balance}</Typography>
                    <FormControl disabled={Boolean(loading)}>
                        <RadioGroup
                            row
                            aria-labelledby="demo-row-radio-buttons-group-label"
                            name="row-radio-buttons-group"
                            value={editType}
                            onChange={(e) => setEditType(e.target.value)}
                        >
                            <FormControlLabel value="incr" control={<Radio />} label={t("ADD")} />
                            <FormControlLabel value="dcr" control={<Radio />} label={t("LESS")} />
                        </RadioGroup>
                    </FormControl>

                    <Controller
                        name={`new_balance`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                className="my-8"
                                label={editType == 'incr' ? t("ADD") : t("LESS")}
                                type="number"
                                variant="outlined"
                                error={Boolean(errors?.new_balance)}
                                helperText={
                                    errors?.new_balance?.message
                                }
                            />
                        )}
                    />
                    {watch("new_balance") && (
                        <Typography className="text-sm font-medium">
                            {t("BALANCEAFTERUPDATE")} : {
                                editType == 'incr' ? (Number(modal?.data?.balance) || 0) + (Number(watch("new_balance") || 0))?.toFixed(2)
                                    : (Number(modal?.data?.balance) || 0) - (Number(watch("new_balance") || 0))?.toFixed(2)
                            }
                        </Typography>
                    )}
                </div>
            }
            actions={
                <>
                    <Button
                        className="whitespace-nowrap mx-4 mt-8 mb-16 font-semibold"
                        onClick={() => setModal({ show: false, data: null })}
                    >
                        {t("CANCEL")}
                    </Button>
                    <Button
                        className="whitespace-nowrap mx-4 mt-8 mb-16 font-semibold"
                        variant="contained"
                        color="secondary"
                        disabled={Boolean(!watch("new_balance") || loading)}
                        onClick={handleSubmit(onSubmit)}
                    >
                        {t("UPDATE")}
                    </Button>
                </>
            }
        />
    )
}

export default UpdateBalance