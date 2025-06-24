import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { Autocomplete, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import {
  defaultValues,
  module_options,
  schema,
  status_options,
} from "./options";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import formattedTitle from "src/utils/formattedTitle";

const HelpVideosForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation("help-videos");
  const [loading, setloading] = useState(false);
  
  const {
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm({
    defaultValues,
    mode: "onChange",
    resolver: yupResolver(schema),
  });

  const getHelpVideosDetails = async () => {
    setloading(true);
    try {
      const response = await apiService.getHelpVideoById(id);
      if (response?.code == 200) {
        const data = response?.data;
        setValue("module_name", {
          id: data?.module_name,
          label: formattedTitle(data?.module_name),
        });
        setValue("description", data?.description);
        setValue("status", { id: data?.status, label: data?.status });
        setValue("video_link", data?.video_link);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    if (id) {
      getHelpVideosDetails();
    }
  }, []);

  const onSubmit = async (data) => {
    setloading(true);
    try {
      const payload = new FormData();
      if (id) {
        payload.append("_method", "PUT");
      }
      payload.append("status", data?.status?.id);
      payload.append("description", data?.description);
      payload.append("video_link", data?.video_link);
      payload.append("module_name", data?.module_name?.id);

      let response = null;
      if (id) {
        response = await apiService.updateHelpVideoById(id, payload);
      } else {
        response = await apiService.createHelpVideos(payload);
      }

      if (response?.code == 200) {
        navigate(-1);
        store.dispatch(
          showMessage({ message: response?.message, variant: "success" })
        );
      }
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FusePageCarded
        classes={{
          content: "flex",
          contentCard: "overflow-hidden",
          header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
        }}
        header={
          <CommonFormHeader
            disabled={loading}
            title={t("helpvideos")}
            navigateBack={() => navigate(-1)}
          />
        }
        content={
          loading ? (
            <FuseLoading />
          ) : (
            <div className="p-20 bg-white h-full rounded-md">
              <div className="grid md:grid-cols-2 gap-20">
                <Controller
                  name="module_name"
                  defaultValue=""
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Autocomplete
                      autoFocus
                      value={value}
                      options={module_options}
                      onChange={(event, item) => onChange(item)}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label={t("modulename")}
                          error={errors?.module_name?.id}
                          helperText={errors?.module_name?.id?.message}
                        />
                      )}
                    />
                  )}
                />

                <Controller
                  name="status"
                  defaultValue=""
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Autocomplete
                      value={value}
                      options={status_options}
                      onChange={(event, item) => onChange(item)}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label={t("status")}
                          error={errors?.status?.id}
                          helperText={errors?.status?.id?.message}
                        />
                      )}
                    />
                  )}
                />

                <Controller
                  name="video_link"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label={t("video_link")}
                      error={errors?.video_link}
                      helperText={errors?.video_link?.message}
                    />
                  )}
                />

                <Controller
                  name="description"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label={t("description")}
                      error={errors?.description}
                      helperText={errors?.description?.message}
                    />
                  )}
                />
              </div>
            </div>
          )
        }
      />
    </form>
  );
};

export default HelpVideosForm;
