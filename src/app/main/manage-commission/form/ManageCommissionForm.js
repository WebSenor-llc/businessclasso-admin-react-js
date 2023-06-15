import FuseAnimate from "@fuse/core/FuseAnimate/FuseAnimate";
import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import {
  FuseAutoCompleteFormsy,
  SelectFormsy,
  TextFieldFormsy,
} from "@fuse/core/formsy";
import { useForm } from "@fuse/hooks";
import { Button, Icon, MenuItem, Typography, useTheme } from "@mui/material";
import Formsy from "formsy-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { banners_option, other_platform_opt, type_opt } from "./fields_options";
import apiService from "src/app/services/apiService/apiService";

function ManageCommissionForm() {
  const theme = useTheme;
  const navigate = useNavigate();
  const { commission_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState(null);
  const [actionTypeOptions, setActionTypeOptions] = useState([]);
  const { form, setForm } = useForm({
    type: "",
    action_type: "",
    amount: "",
    admin_fee: "",
    other_fee: "",
    status: "",
  });

  const getMasterCommissionDetails = () => {
    setLoading(true);
    apiService
      .getMasterCommission(commission_id)
      .then((res) => {
        if (res?.code === 200) {
          setForm({
            type: {
              id: res?.data?.type || "",
              name: res?.data?.type || "",
            },
            action_type: {
              id: res?.data?.action_type || "",
              name: res?.data?.action_type || "",
            },
            amount: res?.data?.amount,
            admin_fee: res?.data?.admin_fee,
            other_fee: res?.data?.other_fee,
            status: res?.data?.status,
          });
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (commission_id) {
      getMasterCommissionDetails();
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onPropsReceiveChange = (name, data) => {
    if (name === "type") {
      if (data.id === "Other_platforms") {
        setActionTypeOptions(other_platform_opt);
      } else {
        setActionTypeOptions(banners_option);
      }
    }

    setForm({ ...form, [name]: data });
  };

  const handleSubmit = async () => {
    setLoading(true);
    const _form = new FormData();

    for (const value in form) {
      if (value === "type" || value === "action_type") {
        _form.append(value, form[value].id);
      } else {
        _form.append(value, form[value]);
      }
    }

    if (commission_id) {
      _form.append("_method", "PUT");

      await apiService
        .updateMasterCommission(commission_id, _form)
        .then((res) => {
          if (res.code === 200) {
            navigate("/apps/manage-commission/list");
            dispatch(
              showMessage({
                message: "Commission Updated Successfully",
                variant: "success",
              })
            );
          }
        })
        .catch((error) => {
          if (error.code === 422) {
            setErrors(error.errors);
          }
        })
        .finally(() => setLoading(false));
    } else {
      await apiService
        .addMasterCommission(_form)
        .then((res) => {
          if (res.code === 200) {
            navigate("/apps/manage-commission/list");
            dispatch(
              showMessage({
                message: "Commission Created Successfully",
                variant: "success",
              })
            );
          }
        })
        .catch((error) => {
          setErrors(error.errors);
        })
        .finally(() => setLoading(false));
    }
  };

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <div
          className="flex items-center justify-between flex-1 w-full space-y-8 sm:space-y-0 
            py-32 px-24 md:px-32"
        >
          <div className="flex flex-col items-start max-w-full">
            <FuseAnimate animation="transition.slideRightIn" delay={300}>
              <Typography
                className="flex items-center normal-case sm:mb-12"
                role="button"
                color="inherit"
                component={Link}
                to={"/apps/manage-commission/list"}
              >
                <Icon className="text-20">
                  {theme.direction === "ltr" ? "arrow_back" : "arrow_forward"}
                </Icon>
                <span className="mx-4">Back To List</span>
              </Typography>
            </FuseAnimate>

            <div className="flex items-center max-w-full">
              <div className="flex flex-col min-w-0 mx-8 sm:mc-16">
                <FuseAnimate animation="transition.slideLeftIn" delay={300}>
                  <Typography className="truncate font-medium text-16 sm:text-20">
                    {commission_id ? "Update " : "Add "}Commission
                  </Typography>
                </FuseAnimate>
              </div>
            </div>
          </div>

          <div>
            <Button
              className="whitespace-nowrap mx-4"
              variant="contained"
              color="secondary"
              onClick={handleSubmit}
              type="submit"
            >
              Save
            </Button>
          </div>
        </div>
      }
      content={
        loading ? (
          <FuseLoading />
        ) : (
          <div className="p-16 sm:p-24 max-w-3xl">
            <Formsy
              onValidSubmit={handleSubmit}
              className="flex flex-col justify-center w-full"
            >
              <div className="grid gap-10 lg:grid-cols-2">
                <FuseAutoCompleteFormsy
                  label="Type"
                  className="mx-4 mt-8 mb-16"
                  name="type"
                  options={type_opt}
                  variant="outlined"
                  value={form?.type}
                  serverError={errors?.type}
                  required
                  onSelectValueChange={onPropsReceiveChange}
                />

                <FuseAutoCompleteFormsy
                  label="Action Type"
                  className="mx-4 mt-8 mb-16"
                  name="action_type"
                  options={actionTypeOptions}
                  value={form?.action_type}
                  variant="outlined"
                  serverError={errors?.action_type}
                  required
                  onSelectValueChange={onPropsReceiveChange}
                />
              </div>

              <div className="grid gap-10 lg:grid-cols-2">
                <TextFieldFormsy
                  className="mx-4 mt-8 mb-16"
                  type="number"
                  name="amount"
                  label="Amount"
                  value={form?.amount}
                  variant="outlined"
                  required
                  onChange={handleChange}
                  serverError={errors?.amount}
                />

                <TextFieldFormsy
                  className="mx-4 mt-8 mb-16"
                  type="number"
                  name="admin_fee"
                  label="Admin Fee"
                  value={form?.admin_fee}
                  variant="outlined"
                  required
                  onChange={handleChange}
                  serverError={errors?.admin_fee}
                />
              </div>

              <div className="grid gap-10 lg:grid-cols-2">
                <TextFieldFormsy
                  className="mx-4 mt-8 mb-16"
                  type="number"
                  name="other_fee"
                  label="Other Fee"
                  value={form?.other_fee}
                  variant="outlined"
                  required
                  onChange={handleChange}
                  serverError={errors?.other_fee}
                />

                <SelectFormsy
                  className="mx-4 mt-8 mb-20"
                  name="status"
                  label="Status"
                  variant="outlined"
                  required
                  onChange={(e) =>
                    setForm({ ...form, ["status"]: e.target.value })
                  }
                  value={form?.status}
                  serverError={errors?.status}
                >
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                </SelectFormsy>
              </div>
            </Formsy>
          </div>
        )
      }
    />
  );
}

export default ManageCommissionForm;
