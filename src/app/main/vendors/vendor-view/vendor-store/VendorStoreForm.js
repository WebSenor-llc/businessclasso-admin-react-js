import {
  Button,
  Icon,
  Tab,
  Tabs,
  Typography,
  useTheme,
  MenuItem,
} from "@mui/material";
import Formsy from "formsy-react";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import apiService from "src/app/services/apiService/apiService";
import commonUtils from "src/utils/commonUtils";
import queryBuilder from "src/utils/queryBuilder";
import FuseAnimate from "@fuse/core/FuseAnimate/FuseAnimate";
import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import {
  FuseAutoCompleteFormsy,
  SelectFormsy,
  TextFieldFormsy,
} from "@fuse/core/formsy";
import { useForm } from "@fuse/hooks";
import store from "app/store/index";
import FuseWebCam from "@fuse/core/FuseWebcam/FuseWebcam";
import FuseUploadAvatar from "@fuse/core/formsy/FuseUploadAvatar";
import { submitSetCity } from "src/app/auth/store/loginSlice";
import clsx from "clsx";

function VendorStoreForm() {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { store_id } = useParams();
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [link, setlink] = useState();
  const [imageFile, setImageFile] = useState();
  const [cities, setCities] = useState([""]);
  const [isUpload, setIsUpload] = useState(false);
  const current_vendor_id = localStorage.getItem("current_vendor_id");
  const { form, setForm } = useForm({
    business_name: "",
    email: "",
    business_mobile: "",
    address: "",
    password: "",
    password_confirmation: "",
    monthly_turnover: "",
    business_type: "",
    working_days: "",
    working_time: "",
    gst_no: "",
    pincode: "",
    business_logo_src: "",
    state: { id: "", name: "" },
    city: { id: "", name: "" },
    bank_name: "",
    account_number: "",
    account_holder_name: "",
    ifsc_code: "",
  });

  const handleNavigateBack = () => {
    navigate(-1);
  };

  function handleChangeTab(event, value) {
    setTabValue(value);
  }

  async function onPropsReceiveChange(name, data) {
    if (name === "state") {
      setCities("");
      let query = data?.id;
      dispatch(submitSetCity(query));
      let cities = await store.getState().auth.cities;
      setCities(cities);
    }
    setForm({ ...form, [name]: data });
  }

  const changeImage = (url, data) => {
    setlink(url);
    setForm({ ...form, ["business_logo_src"]: data });
    setIsUpload(true);
  };

  const onCaptureImage = (childData) => {
    var file = commonUtils.dataURLtoFile(childData, "img.png");
    setImageFile(file);
    setlink(URL.createObjectURL(file));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getVendorStoreDetails = () => {
    setLoading(true);

    apiService
      .getVendorStoreByID(store_id)
      .then((res) => {
        if (res.code === 200) {
          setForm({
            address: res?.data?.address?.address,
            city: {
              id: res?.data?.address?.cities?.id || "",
              name: res?.data?.address?.cities?.name || "",
            },
            state: {
              id: res?.data?.address?.states?.id || "",
              name: res?.data?.address?.states?.name || "",
            },
            pincode: res?.data?.address?.pincode,
            business_mobile: res?.data?.business_mobile,
            business_name: res?.data?.business_name,
            business_type: res?.data?.business_type,
            gst_no: res?.data?.gst_no,
            monthly_turnover: res?.data?.monthly_turnover,
            working_days: res?.data?.working_days,
            working_time: res?.data?.working_time,
            account_number: res?.data?.bank?.account_number,
            account_holder_name: res?.data?.bank?.account_holder_name,
            bank_name: res?.data?.bank?.bank_name,
            ifsc_code: res?.data?.bank?.ifsc_code,
            email: res?.data?.email,
          });
          setlink(res?.data?.business_logo_src);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (store_id) {
      getVendorStoreDetails();
    }
  }, []);

  const handleSubmit = async () => {
    setLoading(true);
    const _form = new FormData();

    for (const value in form) {
      if (value === "state") {
        _form.append(value, form[value] ? form[value].id : "");
      } else if (value === "city") {
        _form.append(value, form[value] ? form[value].id : "");
      } else if (value === "business_mobile") {
        _form.append("mobile", form[value]);
        _form.append("business_mobile", form[value]);
        _form.append("whatsapp_number", form[value]);
      } else if (value === "business_logo_src") {
        if (isUpload) {
          _form.append("business_logo", form.business_logo_src);
        } else {
        }
      } else {
        _form.append(value, form[value]);
      }
    }

    if (store_id) {
      _form.append("id", store_id);

      await apiService
        .updateVendorStore(_form)
        .then((res) => {
          if (res.code === 200) {
            navigate(-1);
            dispatch(
              showMessage({
                message: "Store Updated Successfully",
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
        .addVendorStore(current_vendor_id, _form)
        .then((res) => {
          if (res.code === 200) {
            navigate(-1);
            dispatch(
              showMessage({
                message: "Store Created Successfully",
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
              <div
                className="flex items-center normal-case sm:mb-12"
                role="button"
                color="inherit"
                onClick={handleNavigateBack}
              >
                <Icon className="text-20">
                  {theme.direction === "ltr" ? "arrow_back" : "arrow_forward"}
                </Icon>
                <span className="mx-4">Back To Vendor Overview</span>
              </div>
            </FuseAnimate>

            <div className="flex items-center max-w-full">
              <div className="flex flex-col min-w-0 mx-8 sm:mc-16">
                <FuseAnimate animation="transition.slideLeftIn" delay={300}>
                  <Typography className="truncate font-medium text-16 sm:text-20">
                    {store_id ? "Update " : "Create "}Store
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
          <>
            <Tabs
              value={tabValue}
              onChange={handleChangeTab}
              indicatorColor="secondary"
              textColor="secondary"
              variant="scrollable"
              scrollButtons="auto"
              classes={{ root: "w-full h-64 border-b-1" }}
            >
              <Tab
                className={clsx(
                  "h-64",
                  errors?.business_name ||
                    errors?.email ||
                    errors?.password ||
                    errors?.business_type
                    ? "text-red-600"
                    : ""
                )}
                label="Basic Information"
              />
              <Tab
                className={clsx(
                  "h-64",
                  errors?.address ||
                    errors?.state ||
                    errors?.city ||
                    errors?.pincode
                    ? "text-red-600"
                    : ""
                )}
                label="Address Information"
              />
              <Tab className="h-64" label="Avatar" />
              <Tab
                className={clsx(
                  "h-64",
                  errors?.business_name ||
                    errors?.account_number ||
                    errors?.account_holder_name ||
                    errors?.ifsc_code
                    ? "text-red-600"
                    : ""
                )}
                label="Bank Information"
              />
            </Tabs>

            <div className="p-16 sm:p-24 max-w-3xl">
              <Formsy
                onValidSubmit={handleSubmit}
                className="flex flex-col justify-center w-full"
              >
                <div className={tabValue !== 0 ? "hidden" : ""}>
                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="business_name"
                      label="Business Name"
                      value={form?.business_name}
                      variant="outlined"
                      required
                      onChange={handleChange}
                      serverError={errors?.business_name}
                    />

                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="email"
                      label="Email"
                      value={form?.email}
                      variant="outlined"
                      onChange={handleChange}
                      serverError={errors?.email}
                      required
                    />
                  </div>
                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="number"
                      name="business_mobile"
                      label="Mobile"
                      value={form?.business_mobile}
                      variant="outlined"
                      serverError={errors?.business_mobile}
                      required
                      onChange={handleChange}
                    />

                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16 "
                      serverError={errors?.password}
                      required
                      label="Password"
                      id="password"
                      type="password"
                      name="password"
                      value={form?.password}
                      onChange={handleChange}
                      variant="outlined"
                    />
                  </div>
                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      label="Confirm Password"
                      name="password_confirmation"
                      type="password"
                      value={form?.password_confirmation}
                      onChange={handleChange}
                      variant="outlined"
                      serverError={errors?.password_confirmation}
                      required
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
                      value={form.status}
                      serverError={errors?.status}
                    >
                      <MenuItem value="Active">Active</MenuItem>
                      <MenuItem value="Inactive">In Active</MenuItem>
                    </SelectFormsy>
                  </div>
                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      label="Monthly Turnover"
                      name="monthly_turnover"
                      type="text"
                      value={form?.monthly_turnover}
                      onChange={handleChange}
                      variant="outlined"
                      serverError={errors?.monthly_turnover}
                      required
                    />

                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      label="Business Type"
                      name="business_type"
                      type="text"
                      value={form?.business_type}
                      onChange={handleChange}
                      variant="outlined"
                      serverError={errors?.business_type}
                      required
                    />
                  </div>
                  <div className="grid gap-10 lg:grid-cols-2">
                    <SelectFormsy
                      className="mx-4 mt-8 mb-20"
                      name="working_days"
                      label="Working Days"
                      variant="outlined"
                      required
                      onChange={(e) =>
                        setForm({ ...form, ["working_days"]: e.target.value })
                      }
                      value={form?.working_days}
                    >
                      <MenuItem value="5 Days">5 Days</MenuItem>
                      <MenuItem value="6 Days">6 Days</MenuItem>
                    </SelectFormsy>

                    <SelectFormsy
                      className="mx-4 mt-8 mb-20"
                      name="working_time"
                      label="Working Time"
                      variant="outlined"
                      required
                      onChange={(e) =>
                        setForm({ ...form, ["working_time"]: e.target.value })
                      }
                      value={form?.working_time}
                    >
                      <MenuItem value="9 AM to 5 PM">9 AM to 5 PM</MenuItem>
                      <MenuItem value="9 AM to 6 PM">9 AM to 6 PM</MenuItem>
                      <MenuItem value="9 AM to 7 PM">9 AM to 7 PM</MenuItem>
                      <MenuItem value="10 AM to 7 PM">10 AM to 7 PM</MenuItem>
                    </SelectFormsy>
                  </div>

                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      label="GST Number"
                      name="gst_no"
                      type="text"
                      value={form?.gst_no}
                      serverError={errors?.address}
                      onChange={handleChange}
                      variant="outlined"
                      required
                    />
                  </div>
                </div>

                <div className={tabValue !== 1 ? "hidden" : ""}>
                  <div className="grid gap-10 lg:grid-cols-1">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="address"
                      label="Address"
                      value={form?.address}
                      serverError={errors?.address}
                      required
                      variant="outlined"
                      isMulti
                      multiline
                      onChange={handleChange}
                      rows={4}
                    />
                  </div>
                  <div className="grid gap-10 lg:grid-cols-2">
                    <FuseAutoCompleteFormsy
                      label="State"
                      className="mx-4 mt-8 mb-16"
                      name="state"
                      options={store.getState().auth.states}
                      variant="outlined"
                      value={form?.state}
                      serverError={errors?.state}
                      required
                      onSelectValueChange={onPropsReceiveChange}
                    />
                    {cities.length > 0 && (
                      <React.Fragment>
                        <FuseAutoCompleteFormsy
                          label="City"
                          className="mx-4 mt-8 mb-16"
                          name="city"
                          options={cities}
                          value={form?.city}
                          variant="outlined"
                          serverError={errors?.city}
                          required
                          onSelectValueChange={onPropsReceiveChange}
                        />
                      </React.Fragment>
                    )}
                  </div>
                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      label="Pincode"
                      type="text"
                      name="pincode"
                      serverError={errors?.pincode}
                      required
                      value={form?.pincode}
                      onChange={handleChange}
                      variant="outlined"
                    />
                  </div>
                </div>

                <div className={tabValue !== 2 ? "hidden" : ""}>
                  <div className="m-10">
                    <FuseWebCam onCaptureImage={onCaptureImage} />
                  </div>
                  <div className="grid grid-cols-1">
                    <FuseUploadAvatar
                      name="business_logo_src"
                      value={link || form?.business_logo_src}
                      src={link || form?.business_logo_src}
                      onFileChange={changeImage}
                      required
                      serverError={errors?.link}
                    />
                  </div>
                </div>

                <div className={tabValue !== 3 ? "hidden" : ""}>
                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="bank_name"
                      label="Bank Name"
                      value={form?.bank_name}
                      serverError={errors?.bank_name}
                      variant="outlined"
                      onChange={handleChange}
                      rows={4}
                    />

                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="account_number"
                      label="Bank Account"
                      value={form?.account_number}
                      serverError={errors?.account_number}
                      variant="outlined"
                      onChange={handleChange}
                      rows={4}
                    />
                  </div>
                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="account_holder_name"
                      label="Account Holder Name"
                      value={form?.account_holder_name}
                      serverError={errors?.account_holder_name}
                      variant="outlined"
                      onChange={handleChange}
                      rows={4}
                    />

                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="ifsc_code"
                      label="Bank IFSC Code"
                      value={form?.ifsc_code}
                      serverError={errors?.ifsc_code}
                      variant="outlined"
                      onChange={handleChange}
                      rows={4}
                    />
                  </div>
                </div>
              </Formsy>
            </div>
          </>
        )
      }
    />
  );
}

export default VendorStoreForm;
