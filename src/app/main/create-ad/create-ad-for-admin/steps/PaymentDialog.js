import { Button, FormControl, FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import { setPaymentMessageData, setPaymentNavigation, setShowPaymentMessageModal } from "app/store/paymentMessageSlice";
import React, { useEffect, useState } from "react";
import useRazorpay from "react-razorpay";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import apiService from "src/app/services/apiService/apiService";
import { echo } from "src/app/services/pusher/pusher";
import AppConfig from "src/utils/appConfig";
import PaymentIcon from "./PaymentIcon";

function PaymentDialog({ t, adv_id, show, setShow, data, watch }) {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state?.auth);
  const { userConfig } = store.getState()
  const userRole = localStorage.getItem(AppConfig.localRoleKey)
  const [paymentMethod, setPaymentMethod] = useState("wallet");
  const [paymentMethods, setPaymentMethods] = useState([])
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState(0)
  const [Razorpay] = useRazorpay()
  const [razorpaykey, setRazorpaykey] = useState('')

  const getPaymentConfigData = () => {
    setLoading(true)
    apiService.getPaymentConfig(user?.data?.selected_store?.id).then(res => {
      if (res?.code == 200) {
        const temp = []
        res?.data?.forEach(item => {
          if (item?.slug != "advertisement_wallet") {
            temp.push(item)
          }
          if (item?.slug == "razorpay") {
            if (item?.is_test_mode == 1) {
              setRazorpaykey(item?.test_mode_key)
            } else {
              setRazorpaykey(item?.live_mode_key)
            }
          }
        })
        setPaymentMethods(temp)
      }
    }).catch(error => console.log(error)).finally(() => setLoading(false))
  }

  useEffect(() => {
    getPaymentConfigData()
  }, [])

  useEffect(() => {
    const temp = [
      watch("action_one"),
      watch("action_two"),
      watch("action_three"),
    ];

    const postpaid_amount = watch("view_ad.amount") ? Number(watch("view_ad.amount")) : 0
    const share_amount = watch("share_ad.amount") ? Number(watch("share_ad.amount")) : 0
    let total_budget = watch("total_budget") ? Number(watch("total_budget")) : 0

    temp?.forEach(item => {
      total_budget += item?.amount ? Number(item?.amount) : 0
    })
    const sub_total = total_budget + postpaid_amount + share_amount
    const tax_amount = userConfig?.data?.services_tax ? sub_total * userConfig?.data?.services_tax / 100 : 0
    const total_amount = Number(sub_total) + Number(tax_amount)
    setAmount(total_amount)
  }, [])

  function handlePaymentListner(order_id) {
    const channel = echo.channel(`CcavenueStatus.${order_id}`)
    channel.listen("CCAvenue", (ev) => {
      if (ev?.data) {
        store.dispatch(setShowPaymentMessageModal(true))
        store.dispatch(setPaymentMessageData(ev?.data))
        store.dispatch(setPaymentNavigation("/apps/advertisement/admin/list"))
        setShow(false)
      }
    })
  }

  const handleSubmit = () => {
    setLoading(true);
    const order_create_payload = new FormData()
    order_create_payload.append("item_id", data?.id)
    order_create_payload.append("price", amount)
    order_create_payload.append("payment_method", paymentMethod)
    order_create_payload.append("model_type", "advertisements")

    apiService.createOrder(order_create_payload).then((res) => {
      if (res?.code == 200) {
        const create_payment_payload = new FormData()
        create_payment_payload.append('paymentable_id', res?.data?.id)
        apiService.createPaymentOrder(create_payment_payload).then((pay_res) => {
          if (pay_res?.code == 200) {
            if (paymentMethod == 'wallet') {
              handleOrderComplete(pay_res?.data?.paymentable_id, amount)
            } else if (paymentMethod == "ccavenue") {
              const url = AppConfig.apiUrl?.split("api/")
              window.open(url?.[0] + "payment/" + res?.data?.id + "?type=web")
              handlePaymentListner(res?.data?.id)
              setLoading(false)
            } else {
              handleRazorPay(pay_res?.data, amount)
            }
          }
        }).catch((error) => {
          console.log("error at payment create order -> ", error);
          setLoading(false);
        });
      }
    }).catch((error) => {
      console.log("error at order create -> ", error);
      setLoading(false);
    });
  };

  const handleOrderComplete = (order_id) => {
    const order_complete_payload = new FormData()
    order_complete_payload.append("order_id", order_id)
    apiService.orderComplete(order_complete_payload).then((complete_res) => {
      if (complete_res?.code == 200) {
        setLoading(false);
        if (userRole != 'super-admin' && (watch('action_one.type') == 'visit_website' || watch('action_one.type') == 'buy_now') && watch('action_one.link')) {
          store.dispatch(
            showMessage({
              message: t("ADAPPROVALMSG"),
              variant: "success",
            })
          );
        } else {
          store.dispatch(
            showMessage({
              message: complete_res?.message,
              variant: "success",
            })
          );
        }
        navigate("/apps/advertisement/admin/list");
      }
    }).catch((error) => {
      console.log("error at order complete -> ", error);
      setLoading(false);
    });
  }

  const handleRazorPay = (params, amount) => {
    setShow(false)
    const options = {
      key: razorpaykey,
      amount: amount * 100,
      currency: user?.data?.selected_store?.currency_data?.code,
      name: t("ADVERTISEMENTPAYMENT"),
      order_id: params?.payment_gateway_order_id,
      handler: function (response) {
        store.dispatch(showMessage({ message: "Payment successfully!", variant: 'success' }))
        store.dispatch(setShowPaymentMessageModal(true))
        store.dispatch(setPaymentMessageData({ order_status: "Success", tracking_id: response?.razorpay_order_id }))
        navigate("/apps/advertisement/admin/list");
        setLoading(false)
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
      store.dispatch(showMessage({ message: t("SOMETHINGWENTWRONG"), variant: 'error' }))
      store.dispatch(setShowPaymentMessageModal(true))
      store.dispatch(setPaymentMessageData({ order_status: "Failure", tracking_id: response?.razorpay_order_id }))
      setLoading(false)
    })
    rzp1.open()
  }

  function handleCancel() {
    if (adv_id) {
      setLoading(false)
      setShow(false)
    } else {
      store.dispatch(showMessage({ message: t("CANCELADMSG"), variant: "success" }))
      navigate("/apps/advertisement/admin/list")
    }
  }

  return (
    <CommonActionModal
      open={show}
      handleClose={handleCancel}
      title={t("PAYMENT")}
      content={
        <div className="min-w-[50%]">
          <div className="h-[150px] w-[150px] mx-auto">
            <PaymentIcon />
          </div>

          <div className="text-center text-lg mt-20">
            {paymentMethod == 'wallet' && (
              <div className="font-medium">
                {t("WALLETBALANCE")} :{" "}
                <span className="font-semibold">
                  {user?.data?.selected_store?.currency_data?.symbol} {user?.wallet_balance}
                </span>
              </div>
            )}
            <div className="font-medium mt-4">
              {t("PAYABLEAMOUNT")} :{" "}
              <span className="font-semibold">
                {user?.data?.selected_store?.currency_data?.symbol} {Number(amount)?.toFixed(2)}
              </span>
            </div>

            <div className="font-medium mt-4 text-center">
              <div>{t("CHOOSEPAYMENTMETHOD")}</div>
              <div className="mt-4 grid gap-10 max-w-[70%] my-4 mx-auto">
                <FormControl>
                  {paymentMethods?.map((item, index) => {
                    return (
                      <RadioGroup
                        key={index}
                        aria-labelledby="demo-radio-buttons-group-label"
                        name="radio-buttons-group"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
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

            {paymentMethod == 'wallet' && (
              <>
                {(paymentMethod == 'wallet' && parseFloat(amount) > parseFloat(user?.wallet_balance)) && (
                  <div className="mt-4 text-red-600 text-center">
                    {t("INSUFFICIENTBALANCE")}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      }
      actions={
        <>
          <Button autoFocus variant="contained" onClick={handleCancel}>
            {t("CANCEL")}
          </Button>
          <Button
            variant="contained"
            className="primary-color"
            disabled={
              loading || (paymentMethod == 'wallet' && parseFloat(amount) > parseFloat(user?.wallet_balance))
            }
            autoFocus
            onClick={handleSubmit}
          >
            {loading ? t("PLEASEWAIT") : (t("PAY") + " " + Number(amount)?.toFixed(2))}
          </Button>
        </>
      }
    />
  );
}

export default PaymentDialog;
