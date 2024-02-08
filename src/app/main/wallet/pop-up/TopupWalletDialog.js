import { yupResolver } from "@hookform/resolvers/yup"
import { Button, InputAdornment, TextField, Typography, FormControl, FormControlLabel, Radio, RadioGroup, } from "@mui/material"
import { showMessage } from "app/store/fuse/messageSlice"
import store from "app/store/index"
import { setPaymentMessageData, setShowPaymentMessageModal } from "app/store/paymentMessageSlice"
import { setUser } from "app/store/userSlice"
import React, { useEffect, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"
import apiService from "src/app/services/apiService/apiService"
import JwtService from "src/app/services/jwtService"
import { echo } from "src/app/services/pusher/pusher"
import AppConfig from "src/utils/appConfig"
import * as yup from "yup"
import useRazorpay from "react-razorpay";

const schema = yup.object().shape({
    isOTPSent: yup.boolean(),
    amount: yup.string().when("isOTPSent", {
        is: false,
        then: () => yup.string().required("Please enter amount.")
    }),
    otp: yup.string().when("isOTPSent", {
        is: true,
        then: () => yup.string().required("OTP is required.").min(6, "OTP length should be 6 digits.").max(6, "OTP length should be 6 digits.")
    })
})

const amounts = ['100', '200', '500', '1000']

function TopupWalletDialog(props) {
    const { user } = store.getState()
    const [Razorpay] = useRazorpay()
    const [loading, setLoading] = useState(false)
    const { show, setShow, setRefreshTable } = props
    const [isOtpVerified, setIsOtpVerified] = useState(false)
    const [paymentMethods, setPaymentMethods] = useState([])
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('')
    const [razorpaykey, setRazorpaykey] = useState('')
    const { handleSubmit, control, watch, setValue, formState: { errors } }
        = useForm({ mode: 'onChange', defaultValues: { isOTPSent: false }, resolver: yupResolver(schema) })

    function getPaymentConfigData() {
        apiService.getPaymentConfig(user?.data?.selected_store?.id).then(res => {
            if (res?.code == 200) {
                const tempMethods = []
                res?.data?.forEach(item => {
                    if (item?.slug == "ccavenue" || item?.slug == "razorpay") {
                        tempMethods.push(item)
                    }
                    if (item?.slug == "razorpay") {
                        if (item?.is_test_mode == 1) {
                            setRazorpaykey(item?.test_mode_key)
                        } else {
                            setRazorpaykey(item?.live_mode_key)
                        }
                    }
                })
                setPaymentMethods(tempMethods)
            }
        }).catch(error => console.log(error))
    }

    useEffect(() => {
        getPaymentConfigData()
    }, [])

    function handlePaymentListner(order_id) {
        const channel = echo.channel(`CcavenueStatus.${order_id}`)
        channel.listen("CCAvenue", (ev) => {
            if (ev?.data) {
                setRefreshTable(true)
                store.dispatch(setShowPaymentMessageModal(true))
                store.dispatch(setPaymentMessageData(ev?.data))
                setShow(false)
            }
        })
    }

    const selectAmount = (amount) => {
        setValue("amount", amount)
    }

    function handleCreateOrder(data) {
        const order_create_payload = new FormData()
        order_create_payload.append("item_id", 0)
        order_create_payload.append("price", data?.amount)
        order_create_payload.append("payment_method", selectedPaymentMethod)
        order_create_payload.append("model_type", "wallets")
        apiService.createOrder(order_create_payload).then(orderRes => {
            if (orderRes?.code == 200) {
                handleCreatePaymentOrder(orderRes?.data?.id, data?.amount)
            }
        }).catch(error => {
            console.log(error)
            setLoading(false)
        })
    }

    function handleRazorPay(params, amount) {
        setShow(false)
        const options = {
            key: razorpaykey,
            amount: amount * 100,
            currency: user?.data?.selected_store?.currency_data?.code,
            name: 'Wallet Topup',
            order_id: params?.payment_gateway_order_id,
            handler: function (response) {
                store.dispatch(showMessage({ message: "Payment successfully!", variant: 'success' }))
                // handleOrderComplete(params?.paymentable_id)
                store.dispatch(setShowPaymentMessageModal(true))
                store.dispatch(setPaymentMessageData({ order_status: "Success", tracking_id: response?.razorpay_order_id }))
                setRefreshTable(true)
                setLoading(false)
                setShow(false)
            },
            modal: {
                "ondismiss": function () {
                    setLoading(false)
                    setShow(true)
                }
            },
            theme: {
                color: "#3399cc",
            },
        }
        const rzp1 = new Razorpay(options)
        rzp1.on("payment.failed", function (response) {
            console.log('Razorpay failed -> ', response)
            store.dispatch(setShowPaymentMessageModal(true))
            store.dispatch(setPaymentMessageData({ order_status: "Failure", tracking_id: response?.razorpay_order_id }))
            store.dispatch(showMessage({ message: "Something went wrong!", variant: 'error' }))
            setLoading(false)
        })
        rzp1.open()
    }

    function handleCreatePaymentOrder(paymentable_id, amount) {
        const _payload = new FormData()
        _payload.append("paymentable_id", paymentable_id)
        apiService.createPaymentOrder(_payload).then(res => {
            if (res?.code == 200) {
                if (selectedPaymentMethod == "ccavenue") {
                    const url = AppConfig.apiUrl?.split("api/")
                    window.open(url?.[0] + "payment/" + paymentable_id)
                    handlePaymentListner(paymentable_id)
                    setLoading(false)
                } else {
                    handleRazorPay(res?.data, amount)
                }
            }
        }).catch(error => {
            console.log(error)
            setLoading(false)
        })
    }

    function handleWalletTopUp(data) {
        const _payload = new FormData()
        _payload.append("user_id", user?.data?.id)
        _payload.append("amount", data?.amount)
        apiService.walletTopup(_payload).then(res => {
            if (res?.code == 200) {
                let newUser = { ...user }
                const new_balance = parseFloat(user?.wallet_balance) + parseFloat(data?.amount)
                newUser.wallet_balance = new_balance
                store.dispatch(setUser(newUser))
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
                setRefreshTable(true)
                setShow(false)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    const onSubmit = (data) => {
        setLoading(true)
        if (!isOtpVerified) {
            if (!data?.isOTPSent) {
                const _sendOTP = new FormData()
                _sendOTP.append("user_id", user?.data?.id)
                _sendOTP.append("mobile", user?.data?.mobile)
                apiService.resendOTP(_sendOTP).then(sendOTPres => {
                    if (sendOTPres?.status == 200) {
                        setValue("isOTPSent", true)
                        store.dispatch(showMessage({ message: "OTP has been sent on your mobile.", variant: 'success' }))
                    }
                }).catch(error => console.log(error)).finally(() => setLoading(false))
            } else {
                const _otp = new FormData()
                _otp.append("otp", data?.otp)
                _otp.append("user_id", user?.data?.id)
                apiService.walletOtpVerify(_otp).then(res => {
                    if (res) {
                        setIsOtpVerified(true)
                        setLoading(false)
                        // handleCreateOrder(data)
                        // handleWalletTopUp(data)
                    }
                }).catch(error => {
                    console.log(error)
                    setLoading(false)
                    if (error?.error) {
                        store.dispatch(
                            showMessage({ message: error?.error, variant: 'error' })
                        )
                    } else {
                        store.dispatch(
                            showMessage({ message: error?.message, variant: 'error' })
                        )
                    }
                })
            }
        } else {
            handleCreateOrder(data)
        }
    }

    return (
        <CommonActionModal
            open={show}
            handleClose={() => setShow(false)}
            title={"Wallet Topup"}
            content={
                <div className="min-w-[50%] min-h-[40%]">
                    <Typography className="text-gray-700">Current Balance</Typography>
                    <Typography className="mb-20 font-semibold text-32">
                        {user?.data?.selected_store?.currency_data?.symbol}{user?.wallet_balance}
                    </Typography>

                    {!watch("isOTPSent") && (
                        <>
                            <Typography className="text-gray-800 font-semibold">Instant</Typography>
                            <div className="flex flex-wrap gap-20 mt-10">
                                {amounts?.map((item, index) => (
                                    <div
                                        key={index}
                                        className="p-20 cursor-pointer font-semibold bg-[#4f46e5] hover:bg-[#5f57ec] text-white rounded-md"
                                        onClick={() => selectAmount(item)}
                                    >
                                        {user?.data?.selected_store?.currency_data?.symbol}{item}
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    <div className="mt-20">
                        <Controller
                            name="amount"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Enter Amount"
                                    autoFocus
                                    type="number"
                                    variant="outlined"
                                    error={errors?.amount || ""}
                                    helperText={errors?.amount?.message || ""}
                                    fullWidth
                                    disabled={!!watch("isOTPSent")}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment>
                                                {user?.data?.selected_store?.currency_data?.symbol}
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            )}
                        />

                        {!isOtpVerified && (
                            <React.Fragment>
                                {watch("isOTPSent") && (
                                    <Controller
                                        name="otp"
                                        defaultValue=""
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Enter otp"
                                                autoFocus
                                                type="number"
                                                variant="outlined"
                                                className="mt-10"
                                                error={errors?.otp || ""}
                                                helperText={errors?.otp?.message || ""}
                                                fullWidth
                                            />
                                        )}
                                    />
                                )}
                            </React.Fragment>
                        )}

                        {isOtpVerified && (
                            <div className="font-medium mt-14 text-center">
                                <div>Choose Payment Method</div>
                                <div className="mt-4 grid gap-10 max-w-[70%] my-4 mx-auto">
                                    <FormControl>
                                        {paymentMethods?.map((item, index) => {
                                            return (
                                                <RadioGroup
                                                    key={index}
                                                    aria-labelledby="demo-radio-buttons-group-label"
                                                    name="radio-buttons-group"
                                                    value={selectedPaymentMethod}
                                                    onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                                                >
                                                    <FormControlLabel
                                                        value={item?.slug}
                                                        control={<Radio />}
                                                        label={item?.gateway_name}
                                                    />
                                                </RadioGroup>
                                            )
                                        })}
                                    </FormControl>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            }
            actions={
                <>
                    <Button
                        disabled={loading ? true : false}
                        onClick={() => setShow(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        color="secondary"
                        autoFocus
                        disabled={!!loading || !watch("amount") || (isOtpVerified && !selectedPaymentMethod)}
                        onClick={handleSubmit(onSubmit)}
                    >
                        {loading ? "Please wait" : !isOtpVerified ? "Submit" : "Pay"}
                    </Button>
                </>
            }
        />
    )
}

export default TopupWalletDialog