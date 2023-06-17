import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import {
  FuseAutoCompleteFormsy,
  SelectFormsy,
  TextFieldFormsy,
} from "@fuse/core/formsy";
import { useForm } from "@fuse/hooks";
import { MenuItem } from "@mui/material";
import Formsy from "formsy-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { banners_option, other_platform_opt, type_opt } from "./fields_options";
import apiService from "src/app/services/apiService/apiService";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";

function ManageCommissionForm() {
  const navigate = useNavigate();
  const { commission_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState(null);
  const [actionTypeOptions, setActionTypeOptions] = useState([]);
  const { form, setForm } = useForm({
    type: "",
    action_type: "",
    amount: "0",
    admin_fee: "0",
    other_fee: "0",
    commission: "0",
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
            amount: res?.data?.amount || "0",
            admin_fee: res?.data?.admin_fee || "0",
            other_fee: res?.data?.other_fee || "0",
            status: res?.data?.status,
            commission: res?.data?.commission || "0",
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

  const validateAmout = () => {
    const calc =
      parseInt(form?.admin_fee) +
      parseInt(form?.commission) +
      parseInt(form?.other_fee);

    if (calc == parseInt(form?.amount)) {
      return true;
    } else {
      return false;
    }
  };

  const handleSubmit = async () => {
    if (validateAmout()) {
      setErrors({ amount: "" });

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
    } else {
      setErrors({
        amount:
          "Amount should be the sum of Admin fee, Other fee & commission.",
      });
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
        <CommonFormHeader
          redirectUrl={"/apps/manage-commission/list"}
          title={"Commission"}
          id={commission_id}
          handleSubmit={handleSubmit}
        />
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
                  label="Amount (Rate seen by Vendor)"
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
                  name="commission"
                  label="Commission"
                  value={form?.commission}
                  variant="outlined"
                  onChange={handleChange}
                  serverError={errors?.commission}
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

              <div className="grid gap-10 lg:grid-cols-2">
                <TextFieldFormsy
                  className="mx-4 mt-8 mb-16"
                  type="number"
                  name="other_fee"
                  label="Other Fee"
                  value={form?.other_fee}
                  variant="outlined"
                  onChange={handleChange}
                  serverError={errors?.other_fee}
                />
              </div>
            </Formsy>
          </div>
        )
      }
    />
  );
}

export default ManageCommissionForm;
