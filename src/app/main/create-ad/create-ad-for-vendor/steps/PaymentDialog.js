import store from "app/store/index";
import React, { useEffect, useState } from "react";
import { Button, FormControl, FormControlLabel, Radio, RadioGroup } from "@mui/material";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import PaymentIcon from "./PaymentIcon";
import apiService from "src/app/services/apiService/apiService";
import { showMessage } from "app/store/fuse/messageSlice";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { setPaymentMessageData, setShowPaymentMessageModal } from "app/store/paymentMessageSlice";

const payment_methods = ["Cash", "Bank", "Pay by Partner"]

function PaymentDialog({ t, adv_id, show, setShow, data, watch }) {
  const { user } = useSelector((state) => state?.auth);
  const navigate = useNavigate();
  const { userConfig } = store.getState()
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState(0)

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

  function handleCreatePaymentOrder(res) {
    const _payload = new FormData()
    _payload.append("paymentable_id", res?.data?.id)
    apiService.createPaymentOrder(_payload).then((pay_res) => {
      if (pay_res?.code == 200) {
        handleOrderComplete(pay_res)
      }
    }).catch((error) => {
      console.log("error at payment create order -> ", error);
      setLoading(false);
    });
  }

  function handleOrderComplete(pay_res) {
    const _payload = new FormData()
    _payload.append("order_id", pay_res?.data?.paymentable_id)
    apiService.orderComplete(_payload).then((complete_res) => {
      if (complete_res?.code == 200) {
        setLoading(false);
        store.dispatch(
          showMessage({
            message: complete_res?.message,
            variant: "success",
          })
        );

        navigate("/apps/advertisement/partner/list")
      }
    }).catch((error) => {
      console.log("error at order complete -> ", error);
      setLoading(false);
    });
  }

  function handleSendPaymentRequest() {
    apiService.sendAdvertisementRequest(data?.id).then(res => {
      if (res?.code == 200) {
        if (paymentMethod == 'Cash' || paymentMethod == 'Bank') {
          store.dispatch(setShowPaymentMessageModal(true))
          store.dispatch(setPaymentMessageData({ order_status: "Success" }))
        }
        store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
        navigate("/apps/advertisement/partner/list")
      }
    }).catch(error => console.log(error)).finally(() => setLoading(false))
  }

  const handleSubmit = () => {
    setLoading(true);
    if (paymentMethod == 'Cash' || paymentMethod == 'Bank') {
      const _payload = new FormData()
      _payload.append("item_id", data?.id)
      _payload.append("price", amount)
      _payload.append("payment_method", paymentMethod)
      _payload.append("model_type", "advertisements")
      apiService.createOrder(_payload).then((res) => {
        if (res?.code == 200) {
          handleCreatePaymentOrder(res)
        }
      })
        .catch((error) => {
          console.log("error at order create -> ", error);
          setLoading(false);
        });
    } else {
      handleSendPaymentRequest()
    }
  };

  function handleCancel() {
    if (adv_id) {
      setLoading(false)
      setShow(false)
    } else {
      store.dispatch(showMessage({ message: t("CANCELADMSG"), variant: "success" }))
      navigate("/apps/advertisement/partner/list")
    }
  }

  return (
    <CommonActionModal
      open={show}
      onClose={handleCancel}
      title={t("PAYMENT")}
      content={
        <div className="min-w-[50%]">
          <div className="h-[150px] w-[150px] mx-auto">
            <PaymentIcon />
          </div>

          <div className="text-center text-lg mt-20">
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
                  {payment_methods?.map((item, index) => {
                    return (
                      <RadioGroup
                        key={index}
                        aria-labelledby="demo-radio-buttons-group-label"
                        name="radio-buttons-group"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      >
                        <FormControlLabel
                          value={item}
                          control={<Radio />}
                          label={t(item)}
                        />
                      </RadioGroup>
                    )
                  })}
                </FormControl>
              </div>
            </div>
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
            color="secondary"
            disabled={Boolean(loading)}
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
