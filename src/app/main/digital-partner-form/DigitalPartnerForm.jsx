import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { Controller, useForm, useFieldArray } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import {
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";
import * as yup from "yup";
import commonUtils from "src/utils/commonUtils";

const schema = yup.object({
  label: yup.string().required("Label is required"),
  type: yup.string().required("Type is required"),
  options: yup.array().when(["type"], {
    is: (type) => ["select", "radio", "checkbox"].includes(type),
    then: (schema) =>
      schema
        .of(
          yup.object({
            value: yup.string().required("Option value is required"),
          }),
        )
        .min(2, "At least two options are required")
        .required("Options are required"),
    otherwise: (schema) => schema.nullable(),
  }),
});

const defaultValues = {
  label: "",
  name: "",
  type: "text",
  placeholder: "",
  options: null,
  is_required: true,
  is_visible: true,
  error_message: "",
};

const DigitalPartnerForm = () => {
  const { formId } = useParams();
  const navigate = useNavigate();
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isAddingField, setIsAddingField] = useState(false);
  const [editingFieldId, setEditingFieldId] = useState(null);

  const {
    reset,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues,
    resolver: yupResolver(schema),
  });

  const watchType = watch("type");
  const isMultiSelection = ["select", "radio", "checkbox"].includes(watchType);

  const {
    fields: optionFields,
    append,
    remove,
  } = useFieldArray({
    control,
    name: "options",
  });

  const getDetails = async () => {
    try {
      setLoading(true);
      const response = await apiService.getDigitalPartnerFieldsByFormId(formId);
      if (response?.data) {
        setFields(response?.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDetails();
  }, []);

  const onSubmit = async (data) => {
    if (isSubmitting) return;

    data.name = commonUtils.convertTitleIntoKey(data.label);

    const payload = new FormData();
    payload.append("form_id", formId);
    if (data.id) {
      payload.append("_method", "PUT");
    }

    for (const key in data) {
      const value = data[key];
      if (key !== "options" && value) {
        payload.append(key, value);
      } else continue;
    }

    if (data?.options?.length > 0) {
      data?.options?.forEach((option, i) => {
        payload.append(`options[${i}]`, option.value);
      });
    }

    try {
      if (editingFieldId) {
        await apiService.updateDigitalPartnerFormField(editingFieldId, payload);
      } else {
        await apiService.createDigitalPartnerFormField(payload);
      }
      reset(defaultValues);
      setEditingFieldId(null);
      getDetails();
      setIsAddingField(false);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (field) => {
    reset({
      id: field.id,
      label: field.label || "",
      name: field.name || "",
      type: field.type || "text",
      placeholder: field.placeholder || "",
      options:
        Array.isArray(field.options) && field.options.length > 0
          ? field.options.map((opt) => ({ value: opt }))
          : null,
      is_required: field.is_required,
      is_visible: field.is_visible,
      error_message: field.error_message || "",
    });
    setEditingFieldId(field.id);
    setIsAddingField(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this field?")) {
      try {
        setLoading(true);
        await apiService.deleteDigitalPartnerFormField(id);
        getDetails();
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <FusePageCarded
      classes={{
        content: "flex flex-col w-full",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <CommonListHeader
          navigateBack={() => navigate(-1)}
          title={"Digital Partner Form"}
        />
      }
      content={
        loading ? (
          <FuseLoading />
        ) : fields.length === 0 && !isAddingField ? (
          <div className="flex flex-col items-center justify-center h-full p-24 w-full">
            <Button
              variant="contained"
              color="secondary"
              onClick={() => {
                reset(defaultValues);
                setEditingFieldId(null);
                setIsAddingField(true);
              }}
            >
              + Add Field
            </Button>
          </div>
        ) : isAddingField ? (
          <div className="p-24 w-full flex-1 overflow-auto bg-white">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="grid sm:grid-cols-2 gap-16"
            >
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <FormControl
                    fullWidth
                    variant="outlined"
                    error={!!errors.type}
                  >
                    <InputLabel id="type-select-label">Field Type</InputLabel>
                    <Select
                      {...field}
                      labelId="type-select-label"
                      label="Field Type"
                    >
                      {[
                        "text",
                        "number",
                        "email",
                        "textarea",
                        "date",
                        "select",
                        "radio",
                        "checkbox",
                        "file",
                      ].map((type) => (
                        <MenuItem key={type} value={type}>
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              />
              <Controller
                name="label"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Field Label"
                    variant="outlined"
                    fullWidth
                    error={!!errors.label}
                    helperText={errors.label?.message}
                  />
                )}
              />
              <Controller
                name="placeholder"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Field Placeholder"
                    variant="outlined"
                    fullWidth
                  />
                )}
              />
              <Controller
                name="error_message"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Error Message"
                    variant="outlined"
                    fullWidth
                  />
                )}
              />

              {isMultiSelection && (
                <div className="col-span-full">
                  <div className="flex items-center justify-between mb-16">
                    <h3 className="font-medium text-16">Options</h3>
                    <Button
                      variant="contained"
                      color="secondary"
                      size="small"
                      onClick={() => append({ value: "" })}
                    >
                      + Add Option
                    </Button>
                  </div>
                  {errors.options &&
                    typeof errors.options.message === "string" && (
                      <p className="text-red-500 text-sm mb-16 text-end">
                        {errors.options.message}
                      </p>
                    )}
                  <div className="flex flex-col gap-16">
                    {optionFields.map((item, index) => (
                      <div key={item.id} className="flex gap-16 items-start">
                        <Controller
                          name={`options.${index}.value`}
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label={`Option ${index + 1}`}
                              variant="outlined"
                              fullWidth
                              error={!!errors.options?.[index]?.value}
                              helperText={
                                errors.options?.[index]?.value?.message
                              }
                            />
                          )}
                        />
                        <Button
                          color="error"
                          variant="outlined"
                          onClick={() => remove(index)}
                          className="mt-8"
                          size="small"
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center gap-16">
                <Controller
                  name="is_required"
                  control={control}
                  render={({ field: { value, onChange } }) => (
                    <FormControlLabel
                      control={<Switch checked={value} onChange={onChange} />}
                      label="Is Required"
                    />
                  )}
                />
                <Controller
                  name="is_visible"
                  control={control}
                  render={({ field: { value, onChange } }) => (
                    <FormControlLabel
                      control={<Switch checked={value} onChange={onChange} />}
                      label="Is Visible"
                    />
                  )}
                />
              </div>

              <Box className="flex items-center justify-end mt-16 gap-16">
                <Button
                  variant="outlined"
                  onClick={() => {
                    setIsAddingField(false);
                    setEditingFieldId(null);
                    reset(defaultValues);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  color="secondary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Loading..." : "Submit"}
                </Button>
              </Box>
            </form>
          </div>
        ) : (
          <div className="p-24 w-full">
            <div className="flex justify-end mb-16">
              <Button
                variant="contained"
                color="secondary"
                onClick={() => {
                  reset(defaultValues);
                  setEditingFieldId(null);
                  setIsAddingField(true);
                }}
              >
                + Add Field
              </Button>
            </div>
            <TableContainer component={Paper}>
              <Table aria-label="fields list">
                <TableHead>
                  <TableRow>
                    <TableCell>Label</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Options</TableCell>
                    <TableCell align="center">Required</TableCell>
                    <TableCell align="center">Visible</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {fields.map((field) => (
                    <TableRow key={field.id}>
                      <TableCell>{field.label}</TableCell>
                      <TableCell>{field.name}</TableCell>
                      <TableCell className="capitalize">{field.type}</TableCell>
                      <TableCell>
                        {Array.isArray(field.options) &&
                        field.options.length > 0 ? (
                          <div className="flex flex-wrap gap-4 max-w-200">
                            {field.options.map((opt, i) => (
                              <Chip key={i} label={opt} size="small" />
                            ))}
                          </div>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                      <TableCell align="center">
                        {!!field.is_required ? "Yes" : "No"}
                      </TableCell>
                      <TableCell align="center">
                        {!!field.is_visible ? "Yes" : "No"}
                      </TableCell>
                      <TableCell align="right">
                        <IconButton
                          color="primary"
                          onClick={() => handleEdit(field)}
                          size="small"
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          color="error"
                          onClick={() => handleDelete(field.id)}
                          size="small"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </div>
        )
      }
    />
  );
};

export default DigitalPartnerForm;
