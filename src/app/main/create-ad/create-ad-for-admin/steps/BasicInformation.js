import FuseSvgIcon from "@fuse/core/FuseSvgIcon/FuseSvgIcon";
import { FuseAutoCompleteFormsy, TextFieldFormsy } from "@fuse/core/formsy";
import { Box } from "@mui/material";
import { lighten } from "@mui/material/styles";
import React, { useEffect, useState } from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import apiService from "src/app/services/apiService/apiService";

const ad_options = [
  { id: "Banner", name: "Banner" },
  { id: "Banners", name: "Banners" },
  { id: "Video", name: "Video" },
];

function BasicInformation({
  form,
  setForm,
  media,
  setMedia,
  setPrepaidData,
  prepaidData,
  videoRef,
}) {
  const [isBannerUpload, setIsBannerUpload] = useState(false);
  const [adType, setAdType] = useState("");
  const [vendorListData, setVendorListData] = useState([]);
  const [vandorStoreList, setVandorStoreList] = useState([]);

  const getAdRate = async () => {
    await apiService
      .getCommissionRate(adType)
      .then((res) => {
        if (res?.code === 200) {
          const view = res?.data?.data?.find(
            (item) => item?.action_type === "view"
          );

          setForm({ ...form, ["commission"]: view?.amount });
          setPrepaidData({
            ...prepaidData,
            commission: view?.amount,
          });
        }
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    if (adType !== "") {
      getAdRate(adType);
    }
  }, [adType]);

  const handleDropdownChange = (name, data) => {
    if (name === "ad_type") {
      setAdType(data?.id);

      setPrepaidData({
        platform_name: data?.id,
        action: "view",
        link: "",
        quantity: form?.viewers,
        commission: form?.commission,
        amount: form?.commission * form?.viewers,
      });

      if (data.id === "Banner" || data?.id === "Banners") {
        setIsBannerUpload(true);
      } else {
        setIsBannerUpload(false);
      }

      setMedia([]);
      setForm({ ...form, ["ad_type"]: { id: data?.id, name: data?.name } });
    } else if (name === "vendor") {
      setForm({ ...form, ["vendor"]: { id: data?.id, name: data?.name } });
      apiService.getVendorStore(data?.id).then((res) => {
        if (res.code === 200) {
          const temp = [];
          res?.data?.data?.forEach((item) => {
            temp.push({ id: item?.store[0]?.id, name: item?.store[0]?.business_name });
          })
          setVandorStoreList(temp);
        }
      });
    } else if(name === "store_id"){
      setForm({ ...form, ["store_id"] : {id: data?.id, name: data?.name}});
    } else {
      setForm({ ...form, ["category"]: { id: data?.id, name: data?.name } });
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      if (form?.ad_type?.id === "Banners") {
        let temp = [...media];
        temp.push(e.target.files[0]);
        setMedia(temp);
        setForm({ ...form, ["ad_file"]: temp });
      } else {
        setMedia([e.target.files[0]]);
        setForm({ ...form, ["ad_file"]: [e.target.files[0]] });
      }
    } else {
      setMedia([...media]);
    }
  };

  const handleRemoveMedia = (key) => {
    const updated = media?.filter((item, index) => index !== key && item);
    setMedia(updated);
  };

  const vendorList = async () => {
    await apiService
      .getVendorList()
      .then((res) => {
        if (res.code === 200) {
          const temp = [];
          res?.data?.data?.forEach((item) => {
            temp.push({ id: item?.id, name: item?.name });
          });
          setVendorListData(temp);
        }
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    vendorList();
  }, []);

  console.log('vandorStoreList -> ', vandorStoreList);

  return (
    <React.Fragment>
      <div className="my-7 grid md:grid-cols-2 max-w-3xl">
        <FuseAutoCompleteFormsy
          label="Select Vendor"
          className="mx-4 mt-8 mb-16"
          name="vendor"
          options={vendorListData}
          value={form?.vendor}
          onSelectValueChange={handleDropdownChange}
          variant="outlined"
        />

        <FuseAutoCompleteFormsy
          label="Select Store"
          className="mx-4 mt-8 mb-16"
          name="store_id"
          options={vandorStoreList}
          value={""}
          onSelectValueChange={handleDropdownChange}
          variant="outlined"
        />

        <FuseAutoCompleteFormsy
          label="Ad Type"
          className="mx-4 mt-8 mb-16"
          name="ad_type"
          options={ad_options}
          value={form?.ad_type}
          onSelectValueChange={handleDropdownChange}
          variant="outlined"
        />

        <TextFieldFormsy
          className="mx-4 mt-8 mb-16"
          type="number"
          name="commission"
          label="Ad Rate"
          value={form?.commission}
          onChange={handleChange}
          variant="outlined"
          disabled
        />

        <TextFieldFormsy
          className="mx-4 mt-8 mb-16"
          type="text"
          name="campaign_name"
          label="Campaign Name"
          value={form?.campaign_name}
          onChange={handleChange}
          variant="outlined"
        />

        <TextFieldFormsy
          className="mx-4 mt-8 mb-16"
          type="text"
          name="campaign_description"
          label="Campaign Description"
          value={form?.campaign_description}
          onChange={handleChange}
          variant="outlined"
        />
      </div>

      <div className="mt-5 grid max-w-3xl">
        {form?.ad_type?.id ? (
          <div className="w-full">
            <div className="flex gap-10">
              <Box
                sx={{
                  backgroundColor: (theme) =>
                    theme.palette.mode === "light"
                      ? lighten(theme.palette.background.default, 0.4)
                      : lighten(theme.palette.background.default, 0.02),
                }}
                component="label"
                htmlFor="button-file"
                className="productImageUpload flex items-center justify-center relative 
                min-w-128 w-128 h-128 rounded-16 mx-12 mb-24 overflow-hidden cursor-pointer 
                shadow hover:shadow-lg"
              >
                <input
                  accept={
                    isBannerUpload ? "image/*" : "video/mp4,video/x-m4v,video/*"
                  }
                  className="hidden"
                  id="button-file"
                  type="file"
                  onChange={handleFileChange}
                />
                <FuseSvgIcon size={32} color="action">
                  heroicons-outline:upload
                </FuseSvgIcon>
              </Box>

              <div className="grid grid-cols-2 gap-10">
                {media?.length > 0 &&
                  media?.map((item, index) => {
                    return (
                      <div key={index} className="relative">
                        {form?.ad_type?.id == "Video" ? (
                          <video
                            ref={videoRef}
                            src={URL.createObjectURL(item)}
                            controls
                            className="h-auto max-h-[250px] rounded-md"
                          ></video>
                        ) : (
                          <img
                            src={URL.createObjectURL(item)}
                            className="h-[120px] w-[120px] rounded-md"
                          />
                        )}

                        <button
                          className="absolute -top-[6px] -right-[8px] bg-red-500 text-white 
                          text-sm font-medium rounded-full p-2"
                          onClick={() => handleRemoveMedia(index)}
                        >
                          <CancelIcon />
                        </button>
                      </div>
                    );
                  })}
              </div>
            </div>

            <TextFieldFormsy
              className="mx-4 mt-8 mb-16 w-full"
              type="text"
              name="caption"
              label="Ad Caption"
              value={form?.caption}
              onChange={handleChange}
              variant="outlined"
            />
          </div>
        ) : null}
      </div>
    </React.Fragment>
  );
}

export default BasicInformation;
