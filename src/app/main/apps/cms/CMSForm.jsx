import * as yup from "yup";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { TextField, Typography } from "@mui/material";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { useEffect, useState } from "react";
import FuseLoading from "@fuse/core/FuseLoading";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import formattedTitle from "src/utils/formattedTitle";

const schema = yup.object().shape({
  title: yup.string().required("Title is required."),
  type: yup.string().required("Type is required."),
  description: yup.string().required("Description is required."),
});

const defaultValues = {
  title: "",
  type: "",
  description: "",
};

const CMSForm = () => {
  const { t } = useTranslation("cms");
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setloading] = useState(false);
  const {
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues,
    mode: "onChange",
    resolver: yupResolver(schema),
  });

  const getCMSDetails = async () => {
    setloading(true);
    try {
      const response = await apiService.getCMSById(id);
      if (response?.code == 200) {
        const data = response?.data;
        setValue("title", data?.title);
        setValue("type", formattedTitle(data?.type));
        setValue("description", data?.description);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    if (id) {
      getCMSDetails()
    };
  }, []);

  const onSubmit = async (data) => {
    setloading(true);
    try {
      const payload = new FormData();
      if (id) {
        payload.append("_method", "PUT");
      }
      payload.append("title", data?.title);
      payload.append("description", data?.description);
      const formattedType = data?.type
        ?.toLowerCase()
        ?.trim()
        ?.replaceAll(" ", "_");
      payload.append("type", formattedType);

      let response = null;

      if (id) {
        response = await apiService.updateCMS(id, payload);
      } else {
        response = await apiService.createCMS(payload);
      }
      if (response?.code == 200) {
        store.dispatch(
          showMessage({ message: response?.message, variant: "success" })
        );
        navigate(-1);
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
        header={
          <CommonFormHeader
            title={t("CMS")}
            disabled={loading}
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
                  name="title"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      type="text"
                      label={t("title")}
                      error={errors?.title?.message}
                      helperText={errors?.title?.message}
                    />
                  )}
                />

                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      type="text"
                      label={t("type")}
                      error={errors?.type?.message}
                      helperText={errors?.type?.message}
                    />
                  )}
                />
              </div>

              <div className="mt-20">
                <Controller
                  name="description"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <CKEditor
                      data={value}
                      editor={ClassicEditor}
                      onChange={(event, editor) => {
                        const data = editor.getData();
                        onChange(data);
                      }}
                    />
                  )}
                />

                {errors?.description?.message && (
                  <Typography className="text-red-600 text-sm">
                    {errors?.description?.message}
                  </Typography>
                )}
              </div>
            </div>
          )
        }
      />
    </form>
  );
};

export default CMSForm;
