import { yupResolver } from "@hookform/resolvers/yup"
import { showMessage } from "app/store/fuse/messageSlice"
import store from "app/store/index"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import apiService from "src/app/services/apiService/apiService"
import { PublishAdDialogSchema } from "./schema"
import { Button } from "@mui/material"
import dayjs from "dayjs"
import PauseContent from "./PauseContent"
import TerminateContent from "./TerminateContent"

function DialogForm({ t, actionType, setShowModal, modalData, setTabValue }) {
    const [loading, setLoading] = useState(false)
    const { handleSubmit, control, setValue, watch, formState: { errors } }
        = useForm({
            mode: 'onChange', defaultValues: { date_type: 'do_not_set' },
            resolver: yupResolver(PublishAdDialogSchema)
        })

    useEffect(() => {
        setValue("actionType", actionType)
    }, [actionType])

    const onSubmit = (data) => {
        setLoading(true)
        const _form = new FormData()
        _form.append("status", actionType)
        _form.append("id", modalData?.id)
        if (actionType == 'Pause') {
            _form.append('pause_date', data?.date ? dayjs(data?.date).format("YYYY-MM-DD") : "")
        } else {
            _form.append("backout_reason", data?.reason)
        }
        apiService.updateAdStatus(_form).then(res => {
            if (res?.code == 200) {
                if (actionType == 'Pause') {
                    setTabValue(2)
                } else {
                    setTabValue(3)
                }
                setShowModal(false)
                store.dispatch(
                    showMessage({ message: res?.message, variant: 'success' })
                )
            }
        }).catch(error => console.log(error))
            .finally(() => setLoading(false))
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            {actionType == 'Pause' ? (
                <PauseContent t={t} control={control} watch={watch} setValue={setValue} errors={errors} />
            ) : (
                <TerminateContent t={t} control={control} errors={errors} />
            )}

            <div className="mt-20 flex items-center gap-5 justify-end">
                <Button autoFocus variant="contained" onClick={() => setShowModal(false)}>
                    {t("CANCEL")}
                </Button>
                <Button
                    variant="contained"
                    color="secondary"
                    type="submit"
                    disabled={loading || (actionType == 'Pause' && watch("date_type") == 'resume_on' && !watch('date')) ? true : false}
                >
                    {actionType == 'Pause' ? t("PAUSEADSNOW") : t("TERMINATENOW")}
                </Button>
            </div>
        </form>
    )
}

export default DialogForm