import FuseLoading from "@fuse/core/FuseLoading"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { useEffect, useState } from "react"
import apiService from "src/app/services/apiService/apiService"
import store from "app/store/index"
import Ledger from "./ledger-type/Ledger"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import dayjs from "dayjs"
import { showMessage } from "app/store/fuse/messageSlice"

function OpeningBalanceForm() {
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setLoading] = useState(false)
    const { handleSubmit, control, setValue, watch, formState: { errors } }
        = useForm({ defaultValues: { opening_balance: [] } })

    const getOpeningBalanceDetails = () => {
        setLoading(true)
        apiService.getOpeningBalance(user?.data?.selected_store?.id).then(res => {
            if (res?.code == 200) {
                const filteredData = res?.data?.filter(item => {
                    if (item?.ledger_type != 'Income' && item?.ledger_type != 'Expenses') {
                        return item
                    }
                })
                const updated = filteredData?.map((item) => ({
                    ...item,
                    isEditable: item?.balance ? false : true,
                    migration_date: item?.migration_date ? dayjs(item?.migration_date) : dayjs()
                }))
                setValue("opening_balance", updated)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        getOpeningBalanceDetails()
    }, [])

    function onSubmit(data) {
        setLoading(true)
        const _payload = new FormData()
        _payload.append("_method", "PUT")
        _payload.append("type", "all")
        data?.opening_balance?.map((item, index) => {
            _payload.append(`opening_balance[${index}][balance]`, item?.balance)
            _payload.append(`opening_balance[${index}][opening_balance_id]`, item?.id)
            _payload.append(`opening_balance[${index}][migration_date]`, dayjs(item?.migration_date).format('YYYY-MM-DD'))
        })
        apiService.updateOpeningBalance(1, _payload).then(res => {
            if (res?.code == 200) {
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return (
        <FusePageCarded
            header={
                <CommonListHeader
                    title={"Opening Balance"}
                    navigateBack={() => navigate(-1)}
                    hideActionIcon
                    popupAction={handleSubmit(onSubmit)}
                    disabled={Boolean(loading)}
                    popupActionTitle={"Save"}
                />
            }
            content={
                loading ? (
                    <FuseLoading />
                ) : (
                    <div className="p-16 sm:p-24 max-w-4xl min-h-[80vh]">
                        {watch('opening_balance')?.map((item, index) => (
                            <Ledger
                                item={item}
                                index={index}
                                setLoading={setLoading}
                                control={control}
                                errors={errors}
                                getOpeningBalanceDetails={getOpeningBalanceDetails}
                            />
                        ))}
                    </div>
                )
            }
        />
    )
}

export default OpeningBalanceForm