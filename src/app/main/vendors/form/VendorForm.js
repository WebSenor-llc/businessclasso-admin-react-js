import FuseAnimate from "@fuse/core/FuseAnimate/FuseAnimate";
import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import FuseWebCam from "@fuse/core/FuseWebcam/FuseWebcam";
import {
  FuseAutoCompleteFormsy,
  TextFieldFormsy,
  SelectFormsy,
} from "@fuse/core/formsy";
import FuseUploadAvatar from "@fuse/core/formsy/FuseUploadAvatar";
import { useForm } from "@fuse/hooks";
import {
  Button,
  Icon,
  Tab,
  Tabs,
  Typography,
  useTheme,
  MenuItem,
} from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import Formsy from "formsy-react";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { submitSetCity } from "src/app/auth/store/loginSlice";
import apiService from "src/app/services/apiService/apiService";
import commonUtils from "src/utils/commonUtils";
import queryBuilder from "src/utils/queryBuilder";

function VendorForm(props) {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { vendor_id } = useParams();
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [link, setlink] = useState();
  const [imageFile, setImageFile] = useState();
  const [cities, setCities] = useState([""]);
  const [isUpload, setIsUpload] = useState(false);
  const { form, setForm } = useForm({
    name: "",
    email: "",
    mobile: "",
    address: "",
    password: "",
    password_confirmation: "",
    status: "Active",
    pincode: "",
    profile_image: "",
    state: { id: "", name: "" },
    city: { id: "", name: "" },
  });

  const getVendorDetails = (id) => {
    setLoading(true);

    apiService
      .getVendorByID(id)
      .then((res) => {
        setForm({
          address: res?.address?.address,
          state: {
            id: res?.address?.states?.id || "",
            name: res?.address?.states?.name || "",
          },
          city: {
            id: res?.address?.cities?.id || "",
            name: res?.address?.cities?.name || "",
          },
          pincode: res?.address?.pincode,
          name: res?.name,
          email: res?.email,
          mobile: res?.mobile,
          profile_image: res?.profile_src,
          status: res?.status,
        });
        setlink(res.Imagesrc);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (vendor_id) {
      getVendorDetails(vendor_id);
    }
  }, []);

  function handleChangeTab(event, value) {
    setTabValue(value);
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const changeImage = (url, data) => {
    setlink(url);
    setForm({ ...form, ["profile_image"]: data });
    setIsUpload(true);
  };

  const onCaptureImage = (childData) => {
    var file = commonUtils.dataURLtoFile(childData, "img.png");
    setImageFile(file);
    setlink(URL.createObjectURL(file));
  };

  async function onPropsReceiveChange(name, data) {
    if (name === "state") {
      setCities("");
      let query = queryBuilder.createQuery(
        "state_id",
        "=",
        data ? data.id : "",
        100
      );
      dispatch(submitSetCity(query));
      let cities = await store.getState().auth.cities;
      setCities(cities);
    }
    setForm({ ...form, [name]: data });
  }

  async function handleSubmit() {
    setLoading(true);
    const _form = new FormData();
    _form.append("whatsapp_mobile", form.mobile);

    for (const value in form) {
      if (value === "state") {
        _form.append(value, form[value] ? form[value].id : "");
      } else if (value === "city") {
        _form.append(value, form[value] ? form[value].id : "");
      } else if (value === "profile_image") {
        if (isUpload) {
          _form.append("profile_image", form.profile_image);
        } else {
        }
      } else {
        _form.append(value, form[value]);
      }
    }

    if (vendor_id) {
      _form.append("_method", "PUT");

      await apiService
        .updateVendor(vendor_id, _form)
        .then((res) => {
          if (res.code === 200) {
            dispatch(
              showMessage({
                message: "Vendor Updated Successfully",
                variant: "success",
              })
            );
            navigate("/apps/vendor/list");
          } else if (res.code === 422) {
            setErrors(res.errors);
          }
        })
        .finally(() => setLoading(false));
    } else {
      await apiService
        .addVendor(_form)
        .then((res) => {
          if (res.code === 200) {
            dispatch(
              showMessage({
                message: "Vendor Created Successfully",
                variant: "success",
              })
            );
            navigate("/apps/vendor/list");
          } else if (res.code === 422) {
            setErrors(res.errors);
          }
        })
        .finally(() => setLoading(false));
    }
  }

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
                to={"/apps/vendor/list"}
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
                    {vendor_id ? "Update " : "Add "}Vendor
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
              <Tab className="h-64" label="Basic Information" />
              <Tab className="h-64" label="Address Information" />
              <Tab className="h-64" label="Avatar" />
              <Tab
                className={vendor_id ? "h-64" : "hidden"}
                label="Bank Information"
              />
              <Tab
                className={vendor_id ? "h-64" : "hidden"}
                label="KYC Information"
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
                      name="name"
                      label="Name"
                      value={form?.name}
                      variant="outlined"
                      required
                      onChange={handleChange}
                      serverError={errors?.name}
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
                      name="mobile"
                      label="Mobile"
                      value={form?.mobile}
                      variant="outlined"
                      serverError={errors?.mobile}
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
                  <div className="grid gap-10 lg:grid-cols-2"></div>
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
                      type="number"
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
                      name="profile_image"
                      value={link || form?.profile_image}
                      src={link || form?.profile_image}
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
                      // value={form?.address}
                      // serverError={errors?.address}
                      variant="outlined"
                      onChange={handleChange}
                      rows={4}
                    />

                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="bank_account"
                      label="Bank Account"
                      // value={form?.address}
                      // serverError={errors?.address}
                      variant="outlined"
                      onChange={handleChange}
                      rows={4}
                    />
                  </div>
                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="account_holder"
                      label="Account Holder Name"
                      // value={form?.address}
                      // serverError={errors?.address}
                      variant="outlined"
                      onChange={handleChange}
                      rows={4}
                    />

                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="ifsc_code"
                      label="Bank IFSC Code"
                      // value={form?.address}
                      // serverError={errors?.address}
                      variant="outlined"
                      onChange={handleChange}
                      rows={4}
                    />
                  </div>
                </div>

                <div className={tabValue !== 4 ? "hidden" : ""}>
                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="aadhar_no"
                      label="Aadhar Number"
                      // value={form?.address}
                      // serverError={errors?.address}
                      variant="outlined"
                      onChange={handleChange}
                      rows={4}
                    />

                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="pan_no"
                      label="PAN Number"
                      // value={form?.address}
                      // serverError={errors?.address}
                      variant="outlined"
                      onChange={handleChange}
                      rows={4}
                    />
                  </div>
                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="gst_no"
                      label="GST Number"
                      // value={form?.address}
                      // serverError={errors?.address}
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

export default VendorForm;
