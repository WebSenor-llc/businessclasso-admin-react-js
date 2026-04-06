import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import apiService from "src/app/services/apiService/apiService";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  Typography,
  Box,
  CircularProgress,
  IconButton,
  Card,
  CardContent,
  Stack,
  Alert,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import {
  Close,
  AccountBalanceWallet,
  Payment,
  VerifiedUser,
} from "@mui/icons-material";
import AppConfig from "src/utils/appConfig";
import { echo } from "src/app/services/pusher/pusher";
import store from "app/store/index";
import {
  setPaymentMessageData,
  setPaymentNavigation,
  setShowPaymentMessageModal,
} from "app/store/paymentMessageSlice";
import { useNavigate } from "react-router-dom";
import { showMessage } from "app/store/fuse/messageSlice";
import useRazorpay from "react-razorpay";

const DigitalAdPaymentModal = ({ show, setShow, onClose, advertisement }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [Razorpay] = useRazorpay();
  const [loading, setLoading] = useState(false);
  const [razorpaykey, setRazorpaykey] = useState("");
  const { user } = useSelector((state) => state?.auth);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");

  const isInsufficientWalletBalance =
    selectedPaymentMethod === "wallet" &&
    Number(user?.wallet_balance) < Number(advertisement?.total_budget);

  const getPaymentConfigs = async () => {
    try {
      setLoading(true);
      const response = await apiService.getPaymentConfig(
        user?.data?.selected_store?.id,
      );
      if (response?.code === 200) {
        const temp = [];
        response?.data?.forEach((item) => {
          if (item?.slug !== "advertisement_wallet") {
            temp.push(item);
          }

          if (item?.slug === "razorpay") {
            if (item?.is_test_mode === 1) {
              setRazorpaykey(item?.test_mode_key);
            } else {
              setRazorpaykey(item?.live_mode_key);
            }
          }
        });
        setPaymentMethods(temp);
        if (temp.length > 0) {
          setSelectedPaymentMethod(temp[0].slug);
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (show) {
      getPaymentConfigs();
    }
  }, [show]);

  const handlePaymentMethodChange = (event) => {
    setSelectedPaymentMethod(event.target.value);
  };

  function handlePaymentListner(order_id) {
    const channel = echo.channel(`CcavenueStatus.${order_id}`);
    channel.listen("CCAvenue", (ev) => {
      if (ev?.data) {
        store.dispatch(setShowPaymentMessageModal(true));
        store.dispatch(setPaymentMessageData(ev?.data));
        store.dispatch(
          setPaymentNavigation(
            "/apps/advertisement/list?defaultParent=1&defaultChild=0",
          ),
        );
        setShow(false);
      }
    });
  }

  const createOrder = async () => {
    const payload = new FormData();
    payload.append("item_id", advertisement?.id);
    payload.append("model_type", "advertisements");
    payload.append("price", advertisement?.total_budget);
    payload.append("payment_method", selectedPaymentMethod);
    payload.append("store_id", user?.data?.selected_store?.id);

    try {
      setLoading(true);
      const response = await apiService.createOrder(payload);
      createPaymentOrder(response?.data?.id);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const createPaymentOrder = async (paymentable_id) => {
    const payload = new FormData();
    payload.append("paymentable_id", paymentable_id);

    try {
      const response = await apiService.createPaymentOrder(payload);

      if (selectedPaymentMethod === "ccavenue") {
        window.open(
          AppConfig.apiUrl?.split("api/")?.[0] +
            "payment/" +
            paymentable_id +
            "?type=web",
        );
        setLoading(false);
        handlePaymentListner(paymentable_id);
      } else if (selectedPaymentMethod === "wallet") {
        handleOrderComplete(response?.data?.paymentable_id);
      } else {
        handleRazorPay(response?.data?.payment_gateway_order_id);
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const handleOrderComplete = async (order_id) => {
    const payload = new FormData();
    payload.append("order_id", order_id);

    try {
      await apiService.orderComplete(payload);
      store.dispatch(
        showMessage({
          message: "Payment completed successfully",
          variant: "success",
        }),
      );
      navigate("/apps/advertisement/list?defaultParent=1&defaultChild=0");
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  const handleRazorPay = async (payment_gateway_order_id) => {
    setShow(false);

    const options = {
      key: razorpaykey,
      name: "Advertisement Payment",
      order_id: payment_gateway_order_id,
      amount: advertisement?.total_budget * 100,
      currency: user?.data?.selected_store?.currency_data?.code,
      handler: function (response) {
        store.dispatch(
          showMessage({
            message: "Payment completed successfully",
            variant: "success",
          }),
        );
        setLoading(false);

        store.dispatch(setShowPaymentMessageModal(true));
        store.dispatch(
          setPaymentMessageData({
            order_status: "Success",
            tracking_id: response?.razorpay_order_id,
          }),
        );
        navigate("/apps/advertisement/list?defaultParent=1&defaultChild=3");
        setShow(false);
      },
      modal: {
        ondismiss: function () {
          setLoading(false);
          setShow(true);
        },
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp1 = new Razorpay(options);
    rzp1.on("payment.failed", function (response) {
      console.log("Razorpay failed -> ", response);
      setLoading(false);
      store.dispatch(
        showMessage({ message: "Something went wrong", variant: "error" }),
      );
      store.dispatch(setShowPaymentMessageModal(true));
      store.dispatch(
        setPaymentMessageData({
          order_status: "Failure",
          tracking_id: response?.razorpay_order_id,
        }),
      );
    });
    rzp1.open();
  };

  return (
    <Dialog
      open={show}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
        },
      }}
    >
      <DialogTitle
        sx={{
          m: 0,
          p: 2.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          bgcolor: alpha(theme.palette.primary.main, 0.03),
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 32,
              height: 32,
              borderRadius: "8px",
              bgcolor: "primary.main",
              color: "white",
            }}
          >
            <VerifiedUser sx={{ fontSize: 20 }} />
          </Box>
          <Typography variant="h6" fontWeight="700" color="text.primary">
            Payment Method
          </Typography>
        </Stack>
        <IconButton
          onClick={onClose}
          size="small"
          sx={{ color: "text.secondary" }}
        >
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ p: 4 }}>
        <Box
          sx={{
            background: `linear-gradient(135deg, ${alpha(
              theme.palette.primary.main,
              0.08,
            )} 0%, ${alpha(theme.palette.primary.dark, 0.02)} 100%)`,
            borderRadius: "16px",
            p: 3,
            mb: 4,
            border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
            textAlign: "center",
          }}
        >
          <Typography
            variant="overline"
            color="text.secondary"
            sx={{ letterSpacing: 1.2, fontWeight: 700 }}
          >
            Total Amount Due
          </Typography>
          <Typography
            variant="h3"
            fontWeight="900"
            color="primary.main"
            sx={{ mt: 0.5, textShadow: "0 2px 4px rgba(0,0,0,0.05)" }}
          >
            ₹{Number(advertisement?.total_budget || 0).toLocaleString("en-IN")}
          </Typography>
        </Box>

        <Typography
          variant="subtitle2"
          fontWeight="700"
          color="text.secondary"
          sx={{ mb: 2, textTransform: "uppercase", letterSpacing: 1 }}
        >
          Choose a payment option
        </Typography>

        {loading ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              py: 6,
              gap: 2,
            }}
          >
            <CircularProgress size={44} thickness={4} />
            <Typography variant="body2" color="text.secondary">
              Fetching secure gateways...
            </Typography>
          </Box>
        ) : (
          <RadioGroup
            value={selectedPaymentMethod}
            onChange={handlePaymentMethodChange}
          >
            {paymentMethods.map((method) => (
              <Card
                key={method.slug}
                variant="outlined"
                sx={{
                  mb: 2,
                  cursor: "pointer",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  borderWidth: "2px",
                  borderColor:
                    selectedPaymentMethod === method.slug
                      ? "primary.main"
                      : alpha(theme.palette.divider, 0.8),
                  bgcolor:
                    selectedPaymentMethod === method.slug
                      ? alpha(theme.palette.primary.main, 0.04)
                      : "transparent",
                  transform:
                    selectedPaymentMethod === method.slug
                      ? "scale(1.01)"
                      : "scale(1)",
                  "&:hover": {
                    borderColor:
                      selectedPaymentMethod === method.slug
                        ? "primary.main"
                        : theme.palette.primary.light,
                    bgcolor: alpha(theme.palette.primary.main, 0.02),
                  },
                }}
                onClick={() => setSelectedPaymentMethod(method.slug)}
              >
                <CardContent sx={{ p: "16px !important" }}>
                  <FormControlLabel
                    value={method.slug}
                    control={<Radio color="primary" sx={{ display: "none" }} />}
                    label={
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          width: "100%",
                        }}
                      >
                        <Box
                          sx={{
                            width: 48,
                            height: 48,
                            borderRadius: "12px",
                            bgcolor: "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            mr: 2.5,
                            border: `1px solid ${alpha(
                              theme.palette.divider,
                              0.1,
                            )}`,
                            boxShadow: "0 4px 10px rgba(0,0,0,0.04)",
                          }}
                        >
                          {method.slug === "wallet" ? (
                            <AccountBalanceWallet
                              color="primary"
                              sx={{ fontSize: 28 }}
                            />
                          ) : (
                            <Payment color="primary" sx={{ fontSize: 28 }} />
                          )}
                        </Box>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography
                            variant="body1"
                            fontWeight="700"
                            color="text.primary"
                          >
                            {method.gateway_name}
                          </Typography>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: "block", mt: 0.2 }}
                          >
                            Fast & Secure {method.gateway_name} Gateway
                          </Typography>
                          {method?.slug === "wallet" && (
                            <Typography
                              variant="caption"
                              sx={{
                                display: "inline-block",
                                bgcolor: alpha(theme.palette.success.main, 0.1),
                                color: "success.main",
                                px: 1,
                                borderRadius: "4px",
                                fontWeight: "700",
                                mt: 0.5,
                                border: `1px solid ${alpha(
                                  theme.palette.success.main,
                                  0.2,
                                )}`,
                              }}
                            >
                              Balance: ₹
                              {Number(
                                method?.wallet_balance || 0,
                              ).toLocaleString("en-IN")}
                            </Typography>
                          )}
                        </Box>

                        <Radio
                          checked={selectedPaymentMethod === method.slug}
                          color="primary"
                          sx={{ p: 0.5 }}
                        />
                      </Box>
                    }
                    sx={{ width: "100%", m: 0 }}
                  />
                </CardContent>
              </Card>
            ))}
          </RadioGroup>
        )}

        {isInsufficientWalletBalance && (
          <Alert severity="error">
            Insufficient wallet balance. Please select another payment method.
          </Alert>
        )}
      </DialogContent>

      <DialogActions
        sx={{ p: 4, pt: 2, bgcolor: alpha(theme.palette.primary.main, 0.01) }}
      >
        <Button
          onClick={onClose}
          color="inherit"
          sx={{
            fontWeight: "700",
            textTransform: "none",
            px: 3,
            color: "text.secondary",
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          color="primary"
          disabled={
            !selectedPaymentMethod || loading || isInsufficientWalletBalance
          }
          fullWidth
          onClick={createOrder}
          sx={{
            py: 1.5,
            borderRadius: "12px",
            fontWeight: "800",
            fontSize: "1rem",
            textTransform: "none",
            boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.3)}`,
            "&:hover": {
              boxShadow: `0 10px 25px ${alpha(
                theme.palette.primary.main,
                0.4,
              )}`,
            },
          }}
        >
          Proceed to Pay
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DigitalAdPaymentModal;
