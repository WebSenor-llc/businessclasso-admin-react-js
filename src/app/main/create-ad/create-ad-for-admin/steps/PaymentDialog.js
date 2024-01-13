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

function PaymentDialog({ show, setShow, data, watch }) {
  const navigate = useNavigate();
  const { userConfig } = store.getState()
  const { user } = useSelector((state) => state?.auth);
  const [paymentMethod, setPaymentMethod] = useState("wallet");
  const [paymentMethods, setPaymentMethods] = useState([])
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState(0)
  const [Razorpay] = useRazorpay()
  const [advWalletBalance, setAdvWalletBalance] = useState(0)

  const getPaymentConfigData = () => {
    setLoading(true)
    apiService.getPaymentConfig().then(res => {
      if (res?.code == 200) {
        const filtered = res?.data?.filter(item => item?.slug != 'advertisement_wallet')
        setPaymentMethods(filtered)
      }
    }).catch(error => console.log(error)).finally(() => setLoading(false))
  }

  function getWalletBalance() {
    setLoading(true)
    apiService.getWalletBalance(user?.data?.selected_store?.id).then(res => {
      if (res?.code == 200) {
        setAdvWalletBalance(res?.data?.advertisement_wallet)
      }
    }).catch(error => console.log(error)).finally(() => setLoading(false))
  }

  useEffect(() => {
    getPaymentConfigData()
    getWalletBalance()
  }, [])

  useEffect(() => {
    const subTotal = (watch('user_view_limit') != 0 || watch("user_view_limit") != '') ?
      (
        parseInt(watch('user_budget')) + parseInt(watch("addon_prepaid_budget"))
      ) : (
        parseInt(watch("total_budget")) + parseInt(watch("addon_prepaid_budget"))
      )
    const taxAmount = userConfig?.data?.services_tax ? subTotal * userConfig?.data?.services_tax / 100 : 0
    const total = subTotal + taxAmount
    setAmount(total)
  }, [watch("total_budget")])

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
            } else {
              const url = AppConfig.apiUrl?.split("api/")
              window.open(url?.[0] + "payment/" + res?.data?.id)
              handlePaymentListner(res?.data?.id)

              // handleRazorPay(pay_res, amount)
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
        store.dispatch(
          showMessage({
            message: complete_res?.message,
            variant: "success",
          })
        );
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
      key: AppConfig.razorPayKey,
      amount: amount * 100,
      currency: user?.data?.selected_store?.currency_data?.code,
      name: 'Advertisement Razorpay Test',
      order_id: params?.data?.payment_gateway_order_id,
      handler: function (response) {
        store.dispatch(showMessage({ message: "Payment successfully!", variant: 'success' }))
        handleOrderComplete(params?.data?.paymentable_id)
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
      setLoading(false)
      store.dispatch(showMessage({ message: "Something went wrong!", variant: 'error' }))
    })
    rzp1.open()
  }

  return (
    <CommonActionModal
      open={show}
      handleClose={() => setShow(false)}
      title={"Payment"}
      content={
        <div className="min-w-[50%]">
          <div className="h-[150px] w-[150px] mx-auto">
            <PaymentIcon />
          </div>

          <div className="text-center text-lg mt-20">
            {(paymentMethod == 'wallet' || paymentMethod == 'advertisement_wallet') && (
              <React.Fragment>
                <div className="font-medium">
                  Wallet Balance :{" "}
                  <span className="font-semibold">
                    {user?.data?.selected_store?.currency_data?.symbol} {user?.wallet_balance}
                  </span>
                </div>
                <div className="font-medium mt-4">
                  Advertisement Wallet Balance :{" "}
                  <span className="font-semibold">
                    {user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(advWalletBalance)).toFixed(2) || 0}
                  </span>
                </div>
              </React.Fragment>
            )}
            <div className="font-medium mt-4">
              Payable Amount :{" "}
              <span className="font-semibold">
                ₹ {amount}
              </span>
            </div>

            <div className="font-medium mt-4 text-center">
              <div>Choose Payment Method</div>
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

            {(paymentMethod == 'wallet' || paymentMethod == 'advertisement_wallet') && (
              <>
                {(paymentMethod == 'wallet' && parseFloat(amount) > parseFloat(user?.wallet_balance)) || (paymentMethod == 'advertisement_wallet' && parseFloat(amount) > parseFloat(advWalletBalance)) && (
                  <div className="mt-4 text-red-600 text-center">
                    Insufficient Balance
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      }
      actions={
        <>
          <Button autoFocus variant="contained" onClick={() => setShow(false)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            className="primary-color"
            disabled={
              loading || (paymentMethod == 'wallet' && parseFloat(amount) > parseFloat(user?.wallet_balance)) ||
              (paymentMethod == 'advertisement_wallet' && parseFloat(amount) > parseFloat(advWalletBalance))
            }
            autoFocus
            onClick={handleSubmit}
          >
            {loading ? "Please wait" : ("Pay " + amount?.toFixed(2))}
          </Button>
        </>
      }
    />
  );
}

export default PaymentDialog;
