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

const category_options = [
  { id: "Customer", name: "Customer" },
  { id: "Vendor", name: "Vendor" },
  { id: "Both", name: "Both" },
];

function BasicInformation({
  form,
  setForm,
  media,
  setMedia,
  errors,
  setErrors,
}) {
  const [isBannerUpload, setIsBannerUpload] = useState(false);
  const [adType, setAdType] = useState("");

  const getAdRate = async () => {
    await apiService
      .getCommissionRate(adType)
      .then((res) => {
        if (res?.code === 200) {
          const view = res?.data?.data?.find(
            (item) => item?.action_type === "view"
          );

          setForm({ ...form, ["total_budget"]: view?.amount?.toString() });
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

      if (data.id === "Banner" || data?.id === "Banners") {
        setIsBannerUpload(true);
      } else {
        setIsBannerUpload(false);
      }

      setForm({ ...form, ["ad_type"]: data?.id });
      setMedia([]);
    } else {
      setForm({ ...form, ["category"]: data?.id });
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

  return (
    <React.Fragment>
      <div className="my-7 grid md:grid-cols-2 max-w-3xl">
        <FuseAutoCompleteFormsy
          label="Ad Type"
          className="mx-4 mt-8 mb-16"
          name="ad_type"
          options={ad_options}
          value={form?.ad_type?.id}
          onSelectValueChange={handleDropdownChange}
          serverError={errors?.ad_type}
          variant="outlined"
        />

        <TextFieldFormsy
          className="mx-4 mt-8 mb-16"
          type="number"
          name="total_budget"
          label="Ad Rate"
          value={form?.total_budget}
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
          serverError={errors?.campaign_name}
          onChange={handleChange}
          variant="outlined"
        />

        <TextFieldFormsy
          className="mx-4 mt-8 mb-16"
          type="text"
          name="campaign_description"
          label="Campaign Description"
          value={form?.campaign_description}
          serverError={errors?.campaign_description}
          onChange={handleChange}
          variant="outlined"
        />

        <FuseAutoCompleteFormsy
          label="Select Viewer Category"
          className="mx-4 mt-8 mb-16"
          name="category"
          options={category_options}
          value={form?.category?.id}
          onSelectValueChange={handleDropdownChange}
          serverError={errors?.category}
          variant="outlined"
        />
      </div>

      <div className="mt-5 grid max-w-3xl">
        {form?.ad_type ? (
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
                w-128 h-128 rounded-16 mx-12 mb-24 overflow-hidden cursor-pointer shadow 
                hover:shadow-lg"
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
                        {form?.ad_type == "Video" ? (
                          <video
                            src={URL.createObjectURL(item)}
                            controls
                            className="h-[250px] rounded-md"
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
