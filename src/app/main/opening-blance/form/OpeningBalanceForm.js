import FuseLoading from "@fuse/core/FuseLoading"
import FusePageCarded from "@fuse/core/FusePageCarded"
import React, { useEffect, useState } from "react"
import apiService from "src/app/services/apiService/apiService"
import store from "app/store/index"
import Ledger from "./ledger-type/Ledger"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import dayjs from "dayjs"
import { showMessage } from "app/store/fuse/messageSlice"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"
import { Button } from "@mui/material"
import { useSelector } from "react-redux"
import hasActionPermission from "src/utils/hasActionPermission"
import { useTranslation } from "react-i18next"

function OpeningBalanceForm() {
    const { t } = useTranslation("opening-balance")
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setLoading] = useState(false)
    const [showAlert, setShowAlert] = useState(false)
    const [submittedData, setSubmittedData] = useState(null)
    const [permission, setPermission] = useState(false);
    const allPermissions = useSelector(({ auth }) => auth.permissions);
    const { handleSubmit, control, setValue, watch, formState: { errors, isDirty } }
        = useForm({ defaultValues: { opening_balance: [] } })

    const checkPermission = (childData) => {
        setPermission(childData);
    };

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
        setSubmittedData(data)
        setShowAlert(true)
    }

    function handleUpdateOpeningBalance() {
        setLoading(true)
        const _payload = new FormData()
        _payload.append("_method", "PUT")
        _payload.append("type", "all")
        submittedData?.opening_balance?.map((item, index) => {
            if (item?.isEdited) {
                _payload.append(`opening_balance[${index}][balance]`, item?.balance)
                _payload.append(`opening_balance[${index}][opening_balance_id]`, item?.id)
                if (item?.migration_date != 'Invalid Date' && item?.migration_date != "") {
                    _payload.append(`opening_balance[${index}][migration_date]`, dayjs(item?.migration_date).format('YYYY-MM-DD'))
                } else {
                    _payload.append(`opening_balance[${index}][migration_date]`, '')
                }
            }
        })
        apiService.updateOpeningBalance(1, _payload).then(res => {
            if (res?.code == 200) {
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
                getOpeningBalanceDetails()
                setShowAlert(false)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return (
        <React.Fragment>
            <FusePageCarded
                header={
                    <CommonListHeader
                        title={t("OPENINGBALANCE")}
                        navigateBack={() => navigate(-1)}
                        hideActionIcon
                        popupAction={permission ? handleSubmit(onSubmit) : ""}
                        disabled={Boolean(loading) || !isDirty}
                        popupActionTitle={t("SUBMIT")}
                        checkPermission={checkPermission}
                        permission={"partner_opening_balance_update"}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 max-w-4xl min-h-[80vh]">
                            {watch('opening_balance')?.map((item, index) => (
                                <Ledger
                                    t={t}
                                    item={item}
                                    index={index}
                                    setLoading={setLoading}
                                    control={control}
                                    errors={errors}
                                    setValue={setValue}
                                    getOpeningBalanceDetails={getOpeningBalanceDetails}
                                    hasPermissions={hasActionPermission("partner_opening_balance_update", allPermissions) ? true : false}
                                />
                            ))}
                        </div>
                    )
                }
            />

            {showAlert && (
                <CommonActionModal
                    open={showAlert}
                    handleClose={() => setShowAlert(false)}
                    title={t("WARNING")}
                    content={
                        <div className="font-medium">
                            {t("WARNINGMSG")}
                        </div>
                    }
                    actions={
                        <>
                            <Button
                                disabled={Boolean(loading)}
                                onClick={() => setShowAlert(false)}
                            >
                                {t("NO")}
                            </Button>
                            <Button
                                color="secondary"
                                variant="contained"
                                disabled={Boolean(loading)}
                                onClick={handleUpdateOpeningBalance}
                            >
                                {t("YES")}
                            </Button>
                        </>
                    }
                />
            )}
        </React.Fragment>
    )
}

export default OpeningBalanceForm