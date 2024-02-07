import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import { Button, Card, CardContent } from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import React, { useEffect, useState } from "react";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import apiService from "src/app/services/apiService/apiService";
import AdditionalTarget from "./addons/AdditionalTarget";
import PostpaidAddons from "./addons/PostpaidAddons";
import PrepaidAddons from "./addons/PrepaidAddons";
import SocialMedia from "./addons/SocialMedia";
import SupportType from "./addons/SupportType";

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

          setValue("action_one.rate", Number(data?.amount));
          setValue("action_one.customer_commission", Number(data?.customer_fee))
          setValue("action_one.admin_fee",Number(data?.admin_fee))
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

          setValue("action_two.rate", Number(data?.amount));
          setValue("action_two.customer_commission", Number(data?.customer_fee))
          setValue("action_two.admin_fee", Number(data?.admin_fee))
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

          setValue("action_three.rate", Number(data?.amount));
          setValue("action_three.customer_commission", Number(data?.customer_fee))
          setValue("action_three.admin_fee", Number(data?.admin_fee))
          setValue("action_three.type", type);
        }
      })
      .catch((error) => console.log(error));
  };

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

  const handleKeyPress = (event) => {
    if (event.key === '-' || event.key === 'e' || event.key === 'E') {
      event.preventDefault();
    }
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

  const calculateAddonPrepaidAmount = () => {
    const shareAmount = parseFloat(watch("share_ad.amount")) || 0
    const actionOne = parseFloat(watch("action_one.amount")) || 0
    const actionTwo = parseFloat(watch("action_two.amount")) || 0
    const actionThree = parseFloat(watch("action_three.amount")) || 0
    const prepaid_addon_amount = shareAmount + actionOne + actionTwo + actionThree
    setValue("addon_prepaid_budget", prepaid_addon_amount)
  }

  useEffect(() => {
    if (
      watch("share_ad.amount") ||
      watch("action_one.amount") ||
      watch("action_two.amount") ||
      watch("action_three.amount")
    ) {
      calculateAddonPrepaidAmount()
    }
  }, [
    watch("share_ad.amount"),
    watch("action_one.amount"),
    watch("action_two.amount"),
    watch("action_three.amount")
  ])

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
      <div className="py-24">
        <div className=" mb-14 flex items-center justify-between">
          <div>
            <AccountBalanceWalletOutlinedIcon className="text-gray-700" /> <b>Wallet Balance:</b> ₹{user?.wallet_balance}
          </div>
          <div>
            <b>Postpaid Budget:</b> {(parseFloat(watch('postpaid_budget')))?.toFixed(2) || 0}
          </div>
          <div>
            <b>Prepaid Budget:</b> {(parseFloat(watch('addon_prepaid_budget')))?.toFixed(2) || 0}
          </div>
        </div>
        {/* <div className="my-5 grid gap-10 lg:grid-cols-2">
          <Controller
            name="postpaid_budget"
            defaultValue=""
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                className="mx-4 mt-8 mb-16"
                label="Postpaid Budget"
                disabled
                type="number"
                InputProps={{
                  inputProps: {
                    min: 0,
                    inputMode: 'numeric',
                  },
                  onKeyPress: handleKeyPress,
                }}
                variant="outlined"
                error={errors?.postpaid_budget || ""}
                helperText={errors?.postpaid_budget?.message || ""}
              />
            )}
          />

          <Controller
            name="addon_prepaid_budget"
            defaultValue=""
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                className="mx-4 mt-8 mb-16"
                label="Prepaid Budget"
                disabled
                type="number"
                InputProps={{
                  inputProps: {
                    min: 0,
                    inputMode: 'numeric',
                  },
                  onKeyPress: handleKeyPress,
                }}
                variant="outlined"
                error={errors?.addon_prepaid_budget || ""}
                helperText={errors?.addon_prepaid_budget?.message || ""}
              />
            )}
          />
        </div> */}

        <SupportType
          watch={watch}
          setModalData={setModalData}
          setShowDeleteModal={setShowDeleteModal}
          setValue={setValue}
        />

        <div className="grid sm:grid-cols-2 gap-16 py-16">
          <Card>
            <CardContent>
              <PostpaidAddons
                watch={watch}
                setModalData={setModalData}
                setShowDeleteModal={setShowDeleteModal}
                setValue={setValue}
                errors={errors}
                control={control}
              />
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <PrepaidAddons
                watch={watch}
                setModalData={setModalData}
                setShowDeleteModal={setShowDeleteModal}
                setValue={setValue}
                errors={errors}
                control={control}
              />
            </CardContent>
          </Card>
        </div>


        <div className="gap-16 py-16">
          <Card>
            <CardContent>
              <AdditionalTarget
                watch={watch}
                setModalData={setModalData}
                setShowDeleteModal={setShowDeleteModal}
                setValue={setValue}
                errors={errors}
                control={control}
                getActionOneRate={getActionOneRate}
              />
            </CardContent>
          </Card>

          <Card className="my-16">
            <CardContent>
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
            </CardContent>
          </Card>
        </div>
      </div>
    </React.Fragment>
  );
}

export default AddOns;
