import { Button } from "@mui/material";
import React, { useEffect, useState } from "react";
import apiService from "src/app/services/apiService/apiService";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import SupportType from "./addons/SupportType";
import PostpaidAddons from "./addons/PostpaidAddons";
import PrepaidAddons from "./addons/PrepaidAddons";
import AdditionalTarget from "./addons/AdditionalTarget";
import SocialMedia from "./addons/SocialMedia";

function AddOns({ control, errors, setValue, watch }) {
  const { user } = store.getState()
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [modalData, setModalData] = useState({ data: "", type: "" });
  const [loading, setLoading] = useState(false);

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

      <div>
        <AccountBalanceWalletOutlinedIcon className="text-gray-700" /> Wallet Balance: ₹{user?.wallet_balance}
      </div>

      <SupportType
        watch={watch}
        setModalData={setModalData}
        setShowDeleteModal={setShowDeleteModal}
        setValue={setValue}
      />

      <PostpaidAddons
        watch={watch}
        setModalData={setModalData}
        setShowDeleteModal={setShowDeleteModal}
        setValue={setValue}
        errors={errors}
        control={control}
      />

      <PrepaidAddons
        watch={watch}
        setModalData={setModalData}
        setShowDeleteModal={setShowDeleteModal}
        setValue={setValue}
        errors={errors}
        control={control}
      />

      <AdditionalTarget
        watch={watch}
        setModalData={setModalData}
        setShowDeleteModal={setShowDeleteModal}
        setValue={setValue}
        errors={errors}
        control={control}
        getActionOneRate={getActionOneRate}
      />

      <SocialMedia
        watch={watch}
        setModalData={setModalData}
        setShowDeleteModal={setShowDeleteModal}
        setValue={setValue}
        errors={errors}
        control={control}
        getActionTwoRate={getActionTwoRate}
        getActionThreeRate={getActionThreeRate}
      />
    </React.Fragment>
  );
}

export default AddOns;
