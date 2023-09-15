import {
  Button,
  FormControl,
  FormControlLabel,
  ListItemIcon,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { Controller } from "react-hook-form";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import apiService from "src/app/services/apiService/apiService";
import CallIcon from "@mui/icons-material/Call";
import ChatIcon from "@mui/icons-material/Chat";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";

function AddOns({ control, errors, setValue, watch }) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [modalData, setModalData] = useState({ data: "", type: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const viewAdAmount = parseFloat(watch("view_ad.amount")) || 0;
    const shareAdAmount = parseFloat(watch("share_ad.amount")) || 0;
    const actionOneAmount = parseFloat(watch("action_one.amount")) || 0;
    const actionTwoAmount = parseFloat(watch("action_two.amount")) || 0;
    const actionThreeAmount = parseFloat(watch("action_three.amount")) || 0;
    const totalAmount =
      viewAdAmount +
      shareAdAmount +
      actionOneAmount +
      actionTwoAmount +
      actionThreeAmount;
    setValue("postpaid_budget", totalAmount);
  }, [
    watch("view_ad.amount"),
    watch("share_ad.amount"),
    watch("action_one.amount"),
    watch("action_two.amount"),
    watch("action_three.amount"),
  ]);

  const getActionOneRate = async (type) => {
    await apiService
      .getCommissionRate("Other_platforms")
      .then((res) => {
        if (res?.data.status === 200) {
          const data = res?.data?.data?.find(
            (item) => item?.action_type === type
          );

          setValue("action_one.rate", data?.amount);
          setValue("action_one.customer_commission", data?.customer_fee)
          setValue("action_one.admin_fee", data?.admin_fee)
          setValue("action_one.agent_fee", data?.other_fee)
          setValue("action_one.type", type);
        }
      })
      .catch((error) => console.log(error));
  };

  const getActionTwoRate = async (type) => {
    await apiService
      .getCommissionRate("Other_platforms")
      .then((res) => {
        if (res?.data.status === 200) {
          const data = res?.data?.data?.find(
            (item) => item?.action_type === type
          );

          setValue("action_two.rate", data?.amount);
          setValue("action_two.customer_commission", data?.customer_fee)
          setValue("action_two.admin_fee", data?.admin_fee)
          setValue("action_two.agent_fee", data?.other_fee)
          setValue("action_two.type", type);
        }
      })
      .catch((error) => console.log(error));
  };

  const getActionThreeRate = async (type) => {
    await apiService
      .getCommissionRate("Other_platforms")
      .then((res) => {
        if (res?.data.status === 200) {
          const data = res?.data?.data?.find(
            (item) => item?.action_type === type
          );

          setValue("action_three.rate", data?.amount);
          setValue("action_three.customer_commission", data?.customer_fee)
          setValue("action_three.admin_fee", data?.admin_fee)
          setValue("action_three.agent_fee", data?.other_fee)
          setValue("action_three.type", type);
        }
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    if (watch("action_one.type")) {
      getActionOneRate(watch("action_one.type"));
    }
    if (watch("action_two.type")) {
      getActionTwoRate(watch("action_two.type"));
    }
    if (watch("action_three.type")) {
      getActionThreeRate(watch("action_three.type"));
    }
  }, [
    watch("action_one.type"),
    watch("action_two.type"),
    watch("action_three.type"),
  ]);

  const handleDeleteFilters = () => {
    let temp = { ...modalData?.data };
    temp.type = "";
    temp.amount = 0;
    temp.link = "";
    temp.qty = 0;
    temp.primary_key = "";

    setLoading(true);
    const _form = new FormData();
    _form.append("type", modalData?.type);
    _form.append("id", modalData?.data?.primary_key);
    apiService
      .deleteAdvertisementData(_form)
      .then((res) => {
        if (res?.code == 200) {
          if (modalData?.data?.action == "view") {
            setValue("view_ad", temp);
          } else if (modalData?.data?.action == "share") {
            setValue("share_ad", temp);
          } else if (
            modalData?.data?.type == "install_app" ||
            modalData?.data?.type == "subscribe" ||
            modalData?.data?.type == "visit_website" ||
            modalData?.data?.type == "buy_now"
          ) {
            setValue("action_one", temp);
          } else if (
            modalData?.data?.type == "follow_twitter" ||
            modalData?.data?.type == "follow_linkedin"
          ) {
            setValue("action_two", temp);
          } else if (
            modalData?.data?.type == "follow_fb" ||
            modalData?.data?.type == "follow_insta"
          ) {
            setValue("action_three", temp);
          } else if (
            modalData?.data?.type == "call" ||
            modalData?.data?.type == "chat"
          ) {
            setValue("support_type", temp);
          }

          setShowDeleteModal(false);
          store.dispatch(
            showMessage({ message: res?.message, variant: "success" })
          );
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  return (
    <React.Fragment>
      <CommonActionModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title={"Delete Confirmation"}
        content={"Are you sure you want to delete this?"}
        actions={
          <>
            <Button autoFocus onClick={() => setShowDeleteModal(false)}>
              No
            </Button>
            <Button
              disabled={loading ? true : false}
              onClick={handleDeleteFilters}
              autoFocus
            >
              Yes
            </Button>
          </>
        }
      />

      <div className="mb-10 grid grid-cols-2">
        <Controller
          name="postpaid_budget"
          defaultValue=""
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              className="mx-4 mt-8 mb-16"
              label="Postpaid Budget"
              autoFocus
              type="number"
              variant="outlined"
              disabled
              value={watch("postpaid_budget")}
              error={errors?.postpaid_budget || ""}
              helperText={errors?.postpaid_budget?.message || ""}
            />
          )}
        />
      </div>

      <div className="mt-10">
        <div className="flex justify-between">
          <div className="font-semibold">View Ad</div>
          {watch("view_ad.primary_key") && (
            <div>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => {
                  setModalData({ data: watch("view_ad"), type: "add-on" });
                  setShowDeleteModal(true);
                }}
              >
                Clear
              </Button>
            </div>
          )}
        </div>
        <div className="grid grid-cols-2">
          <Controller
            name="view_ad.qty"
            defaultValue=""
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                className="mx-4 mt-8 mb-16"
                label="Quantity"
                autoFocus
                type="number"
                variant="outlined"
                onChange={(e) => {
                  field.onChange(e);
                  const newAmount =
                    parseFloat(e.target.value) *
                      parseFloat(watch("view_ad.rate")) || 0;
                  setValue("view_ad.amount", newAmount);
                }}
                error={errors?.view_ad?.qty || ""}
                helperText={errors?.view_ad?.qty?.message || ""}
              />
            )}
          />

          <Controller
            name="view_ad.rate"
            defaultValue=""
            control={control}
            render={({ field: { onChange, value } }) => (
              <TextField
                className="mx-4 mt-8 mb-16"
                label="Rate"
                autoFocus
                type="number"
                variant="outlined"
                value={value}
                onChange={(e) => {
                  onChange(e.target.value);
                  setValue("view_ad.customer_commission", 0);
                  setValue("view_ad.agent_fee", 0);
                  setValue("view_ad.admin_fee", 0);
                  const total_amount =
                    Number(e.target.value) * Number(watch("view_ad.qty"));
                  setValue("view_ad.amount", total_amount);
                }}
                error={errors?.view_ad?.rate || ""}
                helperText={errors?.view_ad?.rate?.message || ""}
              />
            )}
          />

          <Controller
            name="view_ad.customer_commission"
            defaultValue=""
            control={control}
            render={({ field: { onChange, value } }) => (
              <TextField
                className="mx-4 mt-8 mb-16"
                label="Customer Commission"
                autoFocus
                type="number"
                variant="outlined"
                value={value}
                onChange={(e) => {
                  onChange(e.target.value);
                  setValue("view_ad.agent_fee", 0);
                  setValue("view_ad.admin_fee", 0);
                }}
                error={errors?.view_ad?.customer_commission || ""}
                helperText={errors?.view_ad?.customer_commission?.message || ""}
              />
            )}
          />

          <Controller
            name="view_ad.agent_fee"
            defaultValue=""
            control={control}
            render={({ field: { onChange, value } }) => (
              <TextField
                className="mx-4 mt-8 mb-16"
                label="Agent Fee"
                autoFocus
                type="number"
                variant="outlined"
                value={value}
                onChange={(e) => {
                  onChange(e.target.value);
                  const admin_fee =
                    Number(watch("view_ad.rate")) -
                    Number(watch("view_ad.customer_commission")) -
                    Number(e.target.value);
                  setValue("view_ad.admin_fee", admin_fee);
                }}
                error={errors?.view_ad?.agent_fee || ""}
                helperText={errors?.view_ad?.agent_fee?.message || ""}
              />
            )}
          />

          <Controller
            name="view_ad.admin_fee"
            defaultValue=""
            control={control}
            render={({ field: { value } }) => (
              <TextField
                className="mx-4 mt-8 mb-16"
                label="Admin Fee"
                autoFocus
                type="number"
                variant="outlined"
                disabled
                value={value}
                error={errors?.view_ad?.admin_fee || ""}
                helperText={errors?.view_ad?.admin_fee?.message || ""}
              />
            )}
          />

          <Controller
            name="view_ad.amount"
            defaultValue=""
            control={control}
            render={({ field: { value } }) => (
              <TextField
                className="mx-4 mt-8 mb-16"
                label="Amount"
                autoFocus
                type="number"
                variant="outlined"
                disabled
                value={value}
                error={errors?.view_ad?.amount || ""}
                helperText={errors?.view_ad?.amount?.message || ""}
              />
            )}
          />
        </div>
      </div>

      <div className="mt-10">
        <div className="flex justify-between">
          <div className="font-semibold">Share Ad</div>
          {watch("share_ad.primary_key") && (
            <div>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => {
                  setModalData({ data: watch("share_ad"), type: "add-on" });
                  setShowDeleteModal(true);
                }}
              >
                Clear
              </Button>
            </div>
          )}
        </div>
        <div className="mt-2 mb-3">
          Share Rate : ₹ {watch("share_ad.rate") || 0} rate/share
        </div>
        <div className="grid grid-cols-2">
          <Controller
            name="share_ad.qty"
            defaultValue=""
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                className="mx-4 mt-8 mb-16"
                label="Quantity"
                autoFocus
                type="number"
                variant="outlined"
                onChange={(e) => {
                  field.onChange(e);
                  const newAmount =
                    parseFloat(e.target.value) * watch("share_ad.rate") || 0;
                  setValue("share_ad.amount", newAmount);
                }}
                error={errors?.share_ad?.qty || ""}
                helperText={errors?.share_ad?.qty?.message || ""}
              />
            )}
          />

          <Controller
            name="share_ad.rate"
            defaultValue=""
            control={control}
            render={({ field: { onChange, value } }) => (
              <TextField
                className="mx-4 mt-8 mb-16"
                label="Rate"
                autoFocus
                type="number"
                variant="outlined"
                onChange={(e) => {
                  onChange(e.target.value);
                  setValue("share_ad.customer_commission", 0);
                  setValue("share_ad.agent_fee", 0);
                  setValue("share_ad.admin_fee", 0);
                  const total_amount =
                    Number(e.target.value) * Number(watch("share_ad.qty"));
                  setValue("share_ad.amount", total_amount);
                }}
                value={value}
                error={errors?.share_ad?.amount || ""}
                helperText={errors?.share_ad?.amount?.message || ""}
              />
            )}
          />

          <Controller
            name="share_ad.customer_commission"
            defaultValue=""
            control={control}
            render={({ field: { onChange, value } }) => (
              <TextField
                className="mx-4 mt-8 mb-16"
                label="Customer Commission"
                autoFocus
                type="number"
                variant="outlined"
                value={value}
                onChange={(e) => {
                  onChange(e.target.value);
                  setValue("share_ad.agent_fee", 0);
                  setValue("share_ad.admin_fee", 0);
                }}
                error={errors?.share_ad?.customer_commission || ""}
                helperText={
                  errors?.share_ad?.customer_commission?.message || ""
                }
              />
            )}
          />

          <Controller
            name="share_ad.agent_fee"
            defaultValue=""
            control={control}
            render={({ field: { onChange, value } }) => (
              <TextField
                className="mx-4 mt-8 mb-16"
                label="Agent Fee"
                autoFocus
                type="number"
                variant="outlined"
                value={value}
                onChange={(e) => {
                  onChange(e.target.value);
                  const admin_fee =
                    Number(watch("share_ad.rate")) -
                    Number(watch("share_ad.customer_commission")) -
                    Number(e.target.value);
                  setValue("share_ad.admin_fee", admin_fee);
                }}
                error={errors?.share_ad?.agent_fee || ""}
                helperText={errors?.share_ad?.agent_fee?.message || ""}
              />
            )}
          />

          <Controller
            name="share_ad.admin_fee"
            defaultValue=""
            control={control}
            render={({ field: { value } }) => (
              <TextField
                className="mx-4 mt-8 mb-16"
                label="Admin Fee"
                autoFocus
                type="number"
                variant="outlined"
                disabled
                value={value}
                error={errors?.share_ad?.admin_fee || ""}
                helperText={errors?.share_ad?.admin_fee?.message || ""}
              />
            )}
          />

          <Controller
            name="share_ad.amount"
            defaultValue=""
            control={control}
            render={({ field: { value } }) => (
              <TextField
                className="mx-4 mt-8 mb-16"
                label="Amount"
                autoFocus
                type="number"
                variant="outlined"
                disabled
                value={value}
                error={errors?.share_ad?.amount || ""}
                helperText={errors?.share_ad?.amount?.message || ""}
              />
            )}
          />
        </div>
      </div>

      <div className="mt-10">
        <div className="flex justify-between">
          <div className="font-semibold">Enable call/chat : </div>
          {watch("support_type.primary_key") && (
            <div>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => {
                  setModalData({ data: watch("support_type"), type: "add-on" });
                  setShowDeleteModal(true);
                }}
              >
                Clear
              </Button>
            </div>
          )}
        </div>
        <div className="font-medium my-2">
          Choose one option support for free
        </div>
        <FormControl>
          <RadioGroup
            aria-labelledby="demo-radio-buttons-group-label"
            name="radio-buttons-group"
            className="grid grid-cols-2"
            onChange={(e) => setValue("support_type.type", e.target.value)}
            value={watch("support_type.type")}
          >
            <FormControlLabel
              value="call"
              control={<Radio />}
              label={
                <div className="flex items-center gap-2">
                  <div>
                    <CallIcon />
                  </div>
                  <Typography>Call</Typography>
                </div>
              }
            />
            <FormControlLabel
              value="chat"
              control={<Radio />}
              label={
                <div className="flex items-center gap-2">
                  <div>
                    <ChatIcon />
                  </div>
                  <Typography>Chat</Typography>
                </div>
              }
            />
          </RadioGroup>
        </FormControl>
      </div>

      <div className="mt-10">
        <div className="font-semibold">Choose any of the 1 action</div>
        <div className="grid grid-cols-2">
          <FormControl>
            <RadioGroup
              aria-labelledby="demo-radio-buttons-group-label"
              name="radio-buttons-group"
              className="grid grid-cols-2"
              onChange={(e) => getActionOneRate(e.target.value)}
              value={watch("action_one.type")}
            >
              <FormControlLabel
                value="install_app"
                control={<Radio />}
                label="Install App"
              />
              <FormControlLabel
                value="subscribe"
                control={<Radio />}
                label="Subscribe to Youtube"
              />
              <FormControlLabel
                value="visit_website"
                control={<Radio />}
                label="Visit Website"
              />

              <FormControlLabel
                value="buy_now"
                control={<Radio />}
                label="Buy Now"
              />
            </RadioGroup>
          </FormControl>
        </div>

        {watch("action_one.type") && (
          <div className="mt-5">
            <div className="flex items-center justify-between">
              <div className="font-medium mb-4">
                Share Rate : ₹ {watch("action_one.rate") || 0}
              </div>
              {watch("action_one.primary_key") && (
                <div>
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => {
                      setModalData({
                        data: watch("action_one"),
                        type: "add-on",
                      });
                      setShowDeleteModal(true);
                    }}
                  >
                    Clear
                  </Button>
                </div>
              )}
            </div>
            <div className="grid lg:grid-cols-2 gap-10">
              <Controller
                name="action_one.qty"
                defaultValue=""
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    className="mx-4 mt-8 mb-16"
                    label="Quantity"
                    autoFocus
                    type="number"
                    variant="outlined"
                    onChange={(e) => {
                      field.onChange(e);
                      const newAmount =
                        parseFloat(e.target.value) * watch("action_one.rate") ||
                        0;
                      setValue("action_one.amount", newAmount);
                    }}
                    error={errors?.action_one?.qty || ""}
                    helperText={errors?.action_one?.qty?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_one.rate"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextField
                    className="mx-4 mt-8 mb-16"
                    label="Rate"
                    autoFocus
                    type="number"
                    variant="outlined"
                    onChange={(e) => {
                      onChange(e.target.value);
                      setValue("action_one.customer_commission", 0);
                      setValue("action_one.agent_fee", 0);
                      setValue("action_one.admin_fee", 0);
                      const total_amount =
                        Number(e.target.value) *
                        Number(watch("action_one.qty"));
                      setValue("action_one.amount", total_amount);
                    }}
                    value={value}
                    error={errors?.action_one?.rate || ""}
                    helperText={errors?.action_one?.rate?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_one.customer_commission"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextField
                    className="mx-4 mt-8 mb-16"
                    label="Customer Commission"
                    autoFocus
                    type="number"
                    variant="outlined"
                    value={value}
                    onChange={(e) => {
                      onChange(e.target.value);
                      setValue("action_one.agent_fee", 0);
                      setValue("action_one.admin_fee", 0);
                    }}
                    error={errors?.action_one?.customer_commission || ""}
                    helperText={
                      errors?.action_one?.customer_commission?.message || ""
                    }
                  />
                )}
              />

              <Controller
                name="action_one.agent_fee"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextField
                    className="mx-4 mt-8 mb-16"
                    label="Agent Fee"
                    autoFocus
                    type="number"
                    variant="outlined"
                    value={value}
                    onChange={(e) => {
                      onChange(e.target.value);
                      const admin_fee =
                        Number(watch("action_one.rate")) -
                        Number(watch("action_one.customer_commission")) -
                        Number(e.target.value);
                      setValue("action_one.admin_fee", admin_fee);
                    }}
                    error={errors?.action_one?.agent_fee || ""}
                    helperText={errors?.action_one?.agent_fee?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_one.admin_fee"
                defaultValue=""
                control={control}
                render={({ field: { value } }) => (
                  <TextField
                    className="mx-4 mt-8 mb-16"
                    label="Admin Fee"
                    autoFocus
                    type="number"
                    variant="outlined"
                    disabled
                    value={value}
                    error={errors?.action_one?.admin_fee || ""}
                    helperText={errors?.action_one?.admin_fee?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_one.amount"
                defaultValue=""
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    className="mx-4 mt-8 mb-16"
                    label="Amount"
                    autoFocus
                    type="number"
                    variant="outlined"
                    disabled
                    error={errors?.action_one?.amount || ""}
                    helperText={errors?.action_one?.amount?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_one.link"
                defaultValue=""
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    className="mx-4 mt-8 mb-16"
                    label="Add Link"
                    autoFocus
                    type="text"
                    variant="outlined"
                    error={errors?.action_one?.link || ""}
                    helperText={errors?.action_one?.link?.message || ""}
                  />
                )}
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-10">
        <div className="font-semibold">Choose any of the 2 actions</div>
        <div className="grid gap-4">
          <FormControl>
            <RadioGroup
              aria-labelledby="demo-radio-buttons-group-label"
              name="radio-buttons-group"
              className="grid grid-cols-2"
              onChange={(e) => getActionTwoRate(e.target.value)}
              value={watch("action_two.type")}
            >
              <FormControlLabel
                value="follow_twitter"
                control={<Radio />}
                label={
                  <div className="flex items-center gap-2">
                    <Typography>Follow on</Typography>
                    <ListItemIcon>
                      <TwitterIcon />
                    </ListItemIcon>
                  </div>
                }
              />
              <FormControlLabel
                value="follow_linkedin"
                control={<Radio />}
                label={
                  <div className="flex items-center gap-2">
                    <Typography>Follow on</Typography>
                    <ListItemIcon>
                      <LinkedInIcon />
                    </ListItemIcon>
                  </div>
                }
              />
            </RadioGroup>
          </FormControl>

          <FormControl>
            <RadioGroup
              className="grid grid-cols-2"
              onChange={(e) => getActionThreeRate(e.target.value)}
              value={watch("action_three.type")}
            >
              <FormControlLabel
                value="follow_fb"
                control={<Radio />}
                label={
                  <div className="flex items-center gap-2">
                    <Typography>Follow on</Typography>
                    <ListItemIcon>
                      <FacebookIcon />
                    </ListItemIcon>
                  </div>
                }
              />
              <FormControlLabel
                value="follow_insta"
                control={<Radio />}
                label={
                  <div className="flex items-center gap-2">
                    <Typography>Follow on</Typography>
                    <ListItemIcon>
                      <InstagramIcon />
                    </ListItemIcon>
                  </div>
                }
              />
            </RadioGroup>
          </FormControl>
        </div>

        {/* action two --> */}
        {watch("action_two.type") && (
          <div className="mt-5">
            <div className="flex items-center justify-between">
              <div className="font-medium mb-4">
                Rate : ₹ {watch("action_two.rate") || 0}
              </div>
              {watch("action_two.primary_key") && (
                <div>
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => {
                      setModalData({
                        data: watch("action_two"),
                        type: "add-on",
                      });
                      setShowDeleteModal(true);
                    }}
                  >
                    Clear
                  </Button>
                </div>
              )}
            </div>
            <div className="grid lg:grid-cols-2 gap-10">
              <Controller
                name="action_two.qty"
                defaultValue=""
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    className="mx-4 mt-8 mb-16"
                    label="Quantity"
                    autoFocus
                    type="number"
                    variant="outlined"
                    onChange={(e) => {
                      field.onChange(e);
                      const newAmount =
                        parseFloat(e.target.value) * watch("action_two.rate") ||
                        0;
                      setValue("action_two.amount", newAmount);
                    }}
                    error={errors?.action_two?.qty || ""}
                    helperText={errors?.action_two?.qty?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_two.rate"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextField
                    className="mx-4 mt-8 mb-16"
                    label="Rate"
                    autoFocus
                    type="number"
                    variant="outlined"
                    onChange={(e) => {
                      onChange(e.target.value);
                      setValue("action_two.customer_commission", 0);
                      setValue("action_two.agent_fee", 0);
                      setValue("action_two.admin_fee", 0);
                      const total_amount =
                        Number(e.target.value) *
                        Number(watch("action_two.qty"));
                      setValue("action_two.amount", total_amount);
                    }}
                    value={value}
                    error={errors?.action_two?.rate || ""}
                    helperText={errors?.action_two?.rate?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_two.customer_commission"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextField
                    className="mx-4 mt-8 mb-16"
                    label="Customer Commission"
                    autoFocus
                    type="number"
                    variant="outlined"
                    value={value}
                    onChange={(e) => {
                      onChange(e.target.value);
                      setValue("action_two.agent_fee", 0);
                      setValue("action_two.admin_fee", 0);
                    }}
                    error={errors?.action_two?.customer_commission || ""}
                    helperText={
                      errors?.action_two?.customer_commission?.message || ""
                    }
                  />
                )}
              />

              <Controller
                name="action_two.agent_fee"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextField
                    className="mx-4 mt-8 mb-16"
                    label="Agent Fee"
                    autoFocus
                    type="number"
                    variant="outlined"
                    value={value}
                    onChange={(e) => {
                      onChange(e.target.value);
                      const admin_fee =
                        Number(watch("action_two.rate")) -
                        Number(watch("action_two.customer_commission")) -
                        Number(e.target.value);
                      setValue("action_two.admin_fee", admin_fee);
                    }}
                    error={errors?.action_two?.agent_fee || ""}
                    helperText={errors?.action_two?.agent_fee?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_two.admin_fee"
                defaultValue=""
                control={control}
                render={({ field: { value } }) => (
                  <TextField
                    className="mx-4 mt-8 mb-16"
                    label="Admin Fee"
                    autoFocus
                    type="number"
                    variant="outlined"
                    disabled
                    value={value}
                    error={errors?.action_two?.admin_fee || ""}
                    helperText={errors?.action_two?.admin_fee?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_two.amount"
                defaultValue=""
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    className="mx-4 mt-8 mb-16"
                    label="Amount"
                    autoFocus
                    type="number"
                    variant="outlined"
                    disabled
                    error={errors?.action_two?.amount || ""}
                    helperText={errors?.action_two?.amount?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_two.link"
                defaultValue=""
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    className="mx-4 mt-8 mb-16"
                    label="Add Link"
                    autoFocus
                    type="text"
                    variant="outlined"
                    error={errors?.action_two?.link || ""}
                    helperText={errors?.action_two?.link?.message || ""}
                  />
                )}
              />
            </div>
          </div>
        )}

        {/* action three --> */}
        {watch("action_three.type") && (
          <div className="mt-5">
            <div className="flex items-center justify-between">
              <div className="font-medium mb-4">
                Rate : ₹ {watch("action_three.rate") || 0}
              </div>
              {watch("action_three.primary_key") && (
                <div>
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => {
                      setModalData({
                        data: watch("action_three"),
                        type: "add-on",
                      });
                      setShowDeleteModal(true);
                    }}
                  >
                    Clear
                  </Button>
                </div>
              )}
            </div>
            <div className="grid lg:grid-cols-2 gap-10">
              <Controller
                name="action_three.qty"
                defaultValue=""
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    className="mx-4 mt-8 mb-16"
                    label="Quantity"
                    autoFocus
                    type="number"
                    variant="outlined"
                    onChange={(e) => {
                      field.onChange(e);
                      const newAmount =
                        parseFloat(e.target.value) *
                          watch("action_three.rate") || 0;
                      setValue("action_three.amount", newAmount);
                    }}
                    error={errors?.action_three?.qty || ""}
                    helperText={errors?.action_three?.qty?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_three.rate"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextField
                    className="mx-4 mt-8 mb-16"
                    label="Rate"
                    autoFocus
                    type="number"
                    variant="outlined"
                    onChange={(e) => {
                      onChange(e.target.value);
                      setValue("action_three.customer_commission", 0);
                      setValue("action_three.agent_fee", 0);
                      setValue("action_three.admin_fee", 0);
                      const total_amount =
                        Number(e.target.value) *
                        Number(watch("action_three.qty"));
                      setValue("action_three.amount", total_amount);
                    }}
                    value={value}
                    error={errors?.action_three?.rate || ""}
                    helperText={errors?.action_three?.rate?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_three.customer_commission"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextField
                    className="mx-4 mt-8 mb-16"
                    label="Customer Commission"
                    autoFocus
                    type="number"
                    variant="outlined"
                    value={value}
                    onChange={(e) => {
                      onChange(e.target.value);
                      setValue("action_three.agent_fee", 0);
                      setValue("action_three.admin_fee", 0);
                    }}
                    error={errors?.action_three?.customer_commission || ""}
                    helperText={
                      errors?.action_three?.customer_commission?.message || ""
                    }
                  />
                )}
              />

              <Controller
                name="action_three.agent_fee"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextField
                    className="mx-4 mt-8 mb-16"
                    label="Agent Fee"
                    autoFocus
                    type="number"
                    variant="outlined"
                    value={value}
                    onChange={(e) => {
                      onChange(e.target.value);
                      const admin_fee =
                        Number(watch("action_three.rate")) -
                        Number(watch("action_three.customer_commission")) -
                        Number(e.target.value);
                      setValue("action_three.admin_fee", admin_fee);
                    }}
                    error={errors?.action_three?.agent_fee || ""}
                    helperText={errors?.action_three?.agent_fee?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_three.admin_fee"
                defaultValue=""
                control={control}
                render={({ field: { value } }) => (
                  <TextField
                    className="mx-4 mt-8 mb-16"
                    label="Admin Fee"
                    autoFocus
                    type="number"
                    variant="outlined"
                    disabled
                    value={value}
                    error={errors?.action_three?.admin_fee || ""}
                    helperText={errors?.action_three?.admin_fee?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_three.amount"
                defaultValue=""
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    className="mx-4 mt-8 mb-16"
                    label="Amount"
                    autoFocus
                    type="number"
                    variant="outlined"
                    disabled
                    error={errors?.action_three?.amount || ""}
                    helperText={errors?.action_three?.amount?.message || ""}
                  />
                )}
              />

              <Controller
                name="action_three.link"
                defaultValue=""
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    className="mx-4 mt-8 mb-16"
                    label="Add Link"
                    autoFocus
                    type="text"
                    variant="outlined"
                    error={errors?.action_three?.link || ""}
                    helperText={errors?.action_three?.link?.message || ""}
                  />
                )}
              />
            </div>
          </div>
        )}
      </div>
    </React.Fragment>
  );
}

export default AddOns;
