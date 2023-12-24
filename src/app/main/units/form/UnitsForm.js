import FuseLoading from "@fuse/core/FuseLoading";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, TextField } from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import React, { useEffect, useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import apiService from "src/app/services/apiService/apiService";
import { UnitSchema } from "../schema";

function UnitsForm() {
  const { user } = store.getState();
  const navigate = useNavigate();
  const { unit_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [noDataFound, setNoDataFound] = useState(false);
  const {
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(UnitSchema),
    defaultValues: {
      fields: [{ name: "", short_name: "" }],
    },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "fields" });

  const getUnitDetails = () => {
    setLoading(true);
    apiService
      .getUnitById(unit_id)
      .then((res) => {
        if (!res?.data?.data) {
          setNoDataFound(true);
        }
        if (res?.data?.code == 200) {
            const temp = []
            temp.push({name: res?.data?.data?.name, short_name: res?.data?.data?.short_name})
            setValue("fields", temp)
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (unit_id) {
      getUnitDetails();
    }
  }, []);

  const onSubmit = (data) => {
    setLoading(true);
    const _form = new FormData();
    _form.append("store_id", user?.data?.selected_store?.id);
    data?.fields?.map((item, index) => {
      _form.append(`unit[${index}][name]`, item?.name);
      _form.append(`unit[${index}][short_name]`, item?.short_name);
      _form.append(`unit[${index}][status]`, "Active");
    });
    if (!unit_id) {
      apiService
        .createUnits(_form)
        .then((res) => {
          if (res?.data?.code == 200) {
            store.dispatch(
              showMessage({ message: res?.data?.message, variant: "success" })
            );
            navigate(-1);
          }
        })
        .catch((error) => console.log(error))
        .finally(() => setLoading(false));
    } else {
      _form.append("_method", "PUT");
      apiService
        .updateUnits(unit_id, _form)
        .then((res) => {
          if (res?.data?.code == 200) {
            store.dispatch(
              showMessage({ message: res?.data?.message, variant: "success" })
            );
            navigate(-1);
          }
        })
        .catch((error) => console.log(error))
        .finally(() => setLoading(false));
    }
  };

  return noDataFound ? (
    <FuseNoDataFound title={"Data"} />
  ) : (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FusePageCarded
        header={
          <CommonFormHeader
            navigateBack={() => navigate(-1)}
            title={"Unit"}
            id={unit_id}
            disabled={loading}
          />
        }
        content={
          loading ? (
            <FuseLoading />
          ) : (
            <div className="p-16 sm:p-24 min-h-[80vh]">
              {fields?.map((field, index) => (
                <div className="flex gap-20" key={field.id}>
                  <div className="grid md:grid-cols-2 gap-10">
                    <Controller
                      name={`fields[${index}].name`}
                      defaultValue=""
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          className="mx-4 mt-8 mb-16"
                          label="Name"
                          type="text"
                          variant="outlined"
                          error={errors?.fields?.[index]?.name || ""}
                          helperText={
                            errors?.fields?.[index]?.name?.message || ""
                          }
                        />
                      )}
                    />

                    <Controller
                      name={`fields[${index}].short_name`}
                      defaultValue=""
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          className="mx-4 mt-8 mb-16"
                          label="Short Name (optional)"
                          type="text"
                          variant="outlined"
                          error={errors?.fields?.[index]?.short_name || ""}
                          helperText={
                            errors?.fields?.[index]?.short_name?.message || ""
                          }
                        />
                      )}
                    />
                  </div>
                  {!unit_id && (
                    <React.Fragment>
                      {index == 0 && (
                        <Button
                          variant="contained"
                          color="secondary"
                          onClick={append}
                        >
                          +
                        </Button>
                      )}
                      {index != 0 && (
                        <Button
                          variant="contained"
                          color="warning"
                          onClick={() => remove(index)}
                        >
                          -
                        </Button>
                      )}
                    </React.Fragment>
                  )}
                </div>
              ))}
            </div>
          )
        }
      />
    </form>
  );
}

export default UnitsForm;
