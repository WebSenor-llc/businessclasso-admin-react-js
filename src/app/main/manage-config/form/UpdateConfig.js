import { yupResolver } from "@hookform/resolvers/yup"
import { useEffect, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import * as yup from "yup"
import { TextField, Button } from "@mui/material";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";

const schema = yup.object().shape({
    value: yup.string().required("Value is required.")
})

function UpdateConfig({ t, setShow, data, setRefresh }) {
    const [loading, setLoading] = useState(false)
    const { handleSubmit, control, setValue, formState: { errors } } =
        useForm({ mode: 'onChange', resolver: yupResolver(schema) })

    useEffect(() => {
        if (data) {
            setValue("id", data?.id)
            setValue("attr_key", data?.attr_key)
            setValue("value", data?.attr_value)
        }
    }, [data])

    const onSubmit = (form) => {
        setLoading(true)
        const _payload = new FormData()
        _payload.append("value", form?.value)
        _payload.append("id", form?.id)
        apiService.updateAppConfigs(_payload).then(res => {
            if (res?.code == 200) {
                setRefresh(true)
                setShow(false)
                store.dispatch(showMessage({ message: res?.message, variant: "success" }))
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-20">
                <Controller
                    name="attr_key"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label={t("ATTRIBUTEKEY")}
                            variant="outlined"
                            disabled
                        />
                    )}
                />
                <Controller
                    name="value"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label={t("ATTRIBUTEVALUE")}
                            variant="outlined"
                            error={Boolean(errors?.value)}
                            helperText={errors?.value?.message}
                        />
                    )}
                />
            </div>

            <div className="mt-20 flex gap-10 justify-end">
                <Button
                    variant="contained"
                    onClick={() => setShow(false)}
                >
                    {t("CANCEL")}
                </Button>
                <Button
                    color="secondary"
                    variant="contained"
                    type="submit"
                    disabled={Boolean(loading)}
                >
                    {t("UPDATE")}
                </Button>
            </div>
        </form >
    )
}

export default UpdateConfig