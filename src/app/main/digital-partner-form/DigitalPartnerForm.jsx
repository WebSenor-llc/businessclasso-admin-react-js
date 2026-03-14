import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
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
} from "@mui/material";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";
import * as yup from "yup";
import commonUtils from "src/utils/commonUtils";

const schema = yup.object({
  label: yup.string().required("Label is required"),
  type: yup.string().required("Type is required"),
  options: yup.array().nullable(),
  is_required: yup.boolean().required("Is required is required"),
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

  const {
    reset,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues,
    resolver: yupResolver(schema),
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

    for (const key in data) {
      const value = data[key];
      if (value) {
        payload.append(key, value);
      }
    }

    try {
      setLoading(true);
      await apiService.createDigitalPartnerFormField(payload);
      reset(defaultValues);
      getDetails();
      setIsAddingField(false);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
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
              onClick={() => setIsAddingField(true)}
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
                  onClick={() => setIsAddingField(false)}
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
          <div className="p-24">
            {/* Display list of fields here if fields.length > 0 */}
          </div>
        )
      }
    />
  );
};

export default DigitalPartnerForm;
