import store from "app/store/index";
import React, { useEffect, useState } from "react";
import { Button, FormControl, FormControlLabel, Radio, RadioGroup } from "@mui/material";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import PaymentIcon from "./PaymentIcon";
import apiService from "src/app/services/apiService/apiService";
import { showMessage } from "app/store/fuse/messageSlice";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const payment_methods = ["Cash", "Bank", "Pay by Partner"]

function PaymentDialog({ show, setShow, data, watch }) {
  const { userConfig } = store.getState()
  const { user } = useSelector((state) => state?.auth);
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState(0)

  useEffect(() => {
    const subTotal = (watch('user_view_limit') != 0 || watch("user_view_limit") != '') ?
      (
        parseFloat(watch('user_budget')) + parseFloat(watch("addon_prepaid_budget"))
      ) : (
        parseFloat(watch("total_budget")) + parseFloat(watch("addon_prepaid_budget"))
      )
    const taxAmount = userConfig?.data?.services_tax ? subTotal * userConfig?.data?.services_tax / 100 : 0
    const total = subTotal + (watch("view_ad")?.amount || 0) + taxAmount
    setAmount(total)
  }, [watch("total_budget")])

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

  function handleSendPaymentRequest(){
    apiService.sendAdvertisementRequest(data?.id).then(res => {
      if(res?.code == 200){
        store.dispatch(showMessage({message:res?.message, variant:'success'}))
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

  return (
    <CommonActionModal
      open={show}
      onClose={() => setShow(false)}
      title={"Payment"}
      content={
        <div className="min-w-[50%]">
          <div className="h-[150px] w-[150px] mx-auto">
            <PaymentIcon />
          </div>

          <div className="text-center text-lg mt-20">
            <div className="font-medium mt-4">
              Payable Amount :{" "}
              <span className="font-semibold">
                {user?.data?.selected_store?.currency_data?.symbol} {amount?.toFixed(2)}
              </span>
            </div>

            <div className="font-medium mt-4 text-center">
              <div>Choose Payment Method</div>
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
                          label={item}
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
          <Button autoFocus variant="contained" onClick={() => setShow(false)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            color="secondary"
            disabled={Boolean(loading)}
            autoFocus
            onClick={handleSubmit}
          >
            {loading ? "Please wait" : "Pay " + amount?.toFixed(2)}
          </Button>
        </>
      }
    />
  );
}

export default PaymentDialog;
