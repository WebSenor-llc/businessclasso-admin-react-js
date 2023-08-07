import {
    Button,
    FormControl,
    FormControlLabel,
    Radio,
    RadioGroup,
  } from "@mui/material";
  import { useState } from "react";
  import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
  import PaymentIcon from "./PaymentIcon";
  import { useSelector } from "react-redux";
  import apiService from "src/app/services/apiService/apiService";
  import store from "app/store/index";
  import { showMessage } from "app/store/fuse/messageSlice";
  import { useNavigate } from "react-router-dom";
  
  function PaymentDialog({ show, setShow, data }) {
    const navigate = useNavigate();
    const { user } = useSelector((state) => state?.auth);
    const [paymentMethod, setPaymentMethod] = useState("Wallet");
    const [loading, setLoading] = useState(false);
  
    const handleSubmit = () => {
      setLoading(true);
  
      const order_create_payload = {
        item_id: data?.id,
        price: data?.total_budget,
        payment_method: paymentMethod,
      };
  
      apiService
        .createOrder(order_create_payload)
        .then((res) => {
          if (res?.code == 200) {
            const create_payment_payload = {
              paymentable_id: res?.data?.id,
            };
  
            apiService
              .createPaymentOrder(create_payment_payload)
              .then((pay_res) => {
                if (pay_res?.code == 200) {
                  const order_complete_payload = {
                    order_id: pay_res?.data?.paymentable_id,
                  };
  
                  apiService
                    .orderComplete(order_complete_payload)
                    .then((complete_res) => {
                      if (complete_res?.code == 200) {
                        setLoading(false);
                        store.dispatch(
                          showMessage({
                            message: complete_res?.message,
                            variant: "success",
                          })
                        );
  
                        navigate("/apps/advertisement/list");
                      }
                    })
                    .catch((error) => {
                      console.log("error at order complete -> ", error);
                      setLoading(false);
                    });
                }
              })
              .catch((error) => {
                console.log("error at payment create order -> ", error);
                setLoading(false);
              });
          }
        })
        .catch((error) => {
          console.log("error at order create -> ", error);
          setLoading(false);
        });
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
              <div className="font-medium">
                Wallet Balance :{" "}
                <span className="font-semibold">
                  ₹ {user?.wallet_balance?.replace("₹", "")?.trim()}
                </span>
              </div>
  
              <div className="font-medium mt-4">
                Amount :{" "}
                <span className="font-semibold">
                  ₹ {data?.total_budget} (Prepaid Amount)
                </span>
              </div>
  
              <div className="font-medium mt-4 flex gap-6 items-center justify-center">
                <div>Payment Method :</div>
                <div className="mt-4">
                  <FormControl>
                    <RadioGroup
                      aria-labelledby="demo-radio-buttons-group-label"
                      name="radio-buttons-group"
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    >
                      <FormControlLabel
                        value="Wallet"
                        control={<Radio />}
                        label={"Wallet"}
                      />
                    </RadioGroup>
                  </FormControl>
                </div>
              </div>
  
              {data?.total_budget <
                user?.wallet_balance?.replace("₹", "")?.trim() && (
                <div className="mt-4 text-red-600 text-center">
                  Insufficient Balance
                </div>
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
              color="secondary"
              disabled={
                loading ||
                data?.total_budget <
                  user?.wallet_balance?.replace("₹", "")?.trim()
                  ? true
                  : false
              }
              autoFocus
              onClick={handleSubmit}
            >
              {loading ? "Please wait" : "Pay"}
            </Button>
          </>
        }
      />
    );
  }
  
  export default PaymentDialog;
  