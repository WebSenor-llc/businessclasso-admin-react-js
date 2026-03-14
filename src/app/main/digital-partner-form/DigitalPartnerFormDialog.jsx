import { yupResolver } from "@hookform/resolvers/yup";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Autocomplete,
} from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import apiService from "src/app/services/apiService/apiService";
import * as yup from "yup";

const schema = yup.object().shape({
  category_id: yup.object().nullable().required("Please select a category"),
  title: yup
    .string()
    .trim()
    .required("Title is required")
    .min(5, "Title must be at least 5 characters")
    .max(100, "Title cannot exceed 100 characters"),
  description: yup
    .string()
    .trim()
    .required("Description is required")
    .min(20, "Please provide a more detailed description (min 20 chars)")
    .max(500, "Description is too long (max 500 chars)"),
});

const defaultValues = {
  title: "",
  description: "",
  status: "active",
  category_id: null,
};

const DigitalPartnerFormDialog = ({ show, onClose }) => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues,
    resolver: yupResolver(schema),
  });

  const getCategories = async () => {
    try {
      const response = await apiService.getMetaCategory("digital_screen");
      const temp = [];
      if ((response?.data?.data ?? [])?.length) {
        for (const item of response?.data?.data?.[0]?.childrens) {
          temp.push({ id: item?.id, label: item?.name });
        }
      }
      setCategories(temp);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  const onSubmit = async (data) => {
    if (isSubmitting) return;

    const payload = new FormData();
    for (const key in data) {
      const value = data[key];
      payload.append(key, key === "category_id" ? value?.id : value);
    }

    try {
      const response = await apiService.createDigitalPartnerForm(payload);
      if (response?.data) {
        store.dispatch(
          showMessage({ message: response?.message, variant: "success" }),
        );
        navigate(`/apps/digital-partner-form/form/${response?.data?.id}`);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Dialog open={show} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle className="font-bold text-lg text-gray-800">
        Digital Partner Form
      </DialogTitle>

      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent dividers className="flex flex-col gap-20 pt-10">
          <Controller
            name="category_id"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Autocomplete
                options={categories}
                getOptionLabel={(option) => option.label || ""}
                isOptionEqualToValue={(option, value) =>
                  option.id === value?.id
                }
                value={value}
                onChange={(event, newValue) => onChange(newValue)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Category"
                    error={!!errors.category_id}
                    helperText={errors.category_id?.message}
                  />
                )}
              />
            )}
          />

          <TextField
            {...register("title")}
            fullWidth
            label="Title"
            variant="outlined"
            error={!!errors.title}
            helperText={errors.title?.message}
          />

          <TextField
            {...register("description")}
            fullWidth
            label="Description"
            variant="outlined"
            multiline
            rows={4}
            error={!!errors.description}
            helperText={errors.description?.message}
          />
        </DialogContent>

        <DialogActions className="px-6 py-4">
          <Button onClick={onClose} className="text-gray-600 font-medium">
            Cancel
          </Button>
          <Button
            variant="contained"
            color="primary"
            type="submit"
            className="font-medium bg-blue-600 hover:bg-blue-700"
          >
            {isSubmitting ? "Loading..." : "Submit"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default DigitalPartnerFormDialog;
