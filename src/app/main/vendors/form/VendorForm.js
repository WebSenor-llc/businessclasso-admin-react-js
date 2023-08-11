import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import FuseWebCam from "@fuse/core/FuseWebcam/FuseWebcam";
import {
  FuseAutoCompleteFormsy,
  TextFieldFormsy,
  SelectFormsy,
} from "@fuse/core/formsy";
import FuseUploadAvatar from "@fuse/core/formsy/FuseUploadAvatar";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import { useForm } from "@fuse/hooks";
import {
  Tab,
  Tabs,
  useTheme,
  MenuItem,
} from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import Formsy from "formsy-react";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { submitSetCity } from "src/app/auth/store/loginSlice";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import apiService from "src/app/services/apiService/apiService";
import commonUtils from "src/utils/commonUtils";

function VendorForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { vendor_id } = useParams();
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);
  const [noDataFound, setNoDataFound] = useState(false);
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
    account_holder_name: "",
    account_number: "",
    ifsc_code: "",
    bank_name: "",
    password: "",
    password_confirmation: "",
    status: "Active",
    pincode: "",
    profile_image: "",
    state: { id: "", name: "" },
    city: { id: "", name: "" },
    aadhar_no: "",
    pancard_no: "",
  });

  const getVendorDetails = (id) => {
    setLoading(true);

    apiService
      .getVendorByID(id)
      .then((res) => {
        if (!res) {
          setNoDataFound(true)
        }
        setForm({
          address: res?.address?.address || "",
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
          account_holder_name: res?.bank_detail?.account_holder_name,
          account_number: res?.bank_detail?.account_number,
          bank_name: res?.bank_detail?.bank_name,
          ifsc_code: res?.bank_detail?.ifsc_code,
          pancard_no: res?.pancard_no,
          aadhar_no: res?.aadhar_no,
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
      let query = data?.id;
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

  return noDataFound ? (
    <FuseNoDataFound title={"Data"} />
  ) : (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <CommonFormHeader
          handleSubmit={handleSubmit}
          redirectUrl={"/apps/vendor/list"}
          title={"Vendor"}
          id={vendor_id}
        />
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

                <div className={tabValue !== 4 ? "hidden" : ""}>
                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="aadhar_no"
                      label="Aadhar Number"
                      value={form?.aadhar_no}
                      serverError={errors?.aadhar_no}
                      variant="outlined"
                      onChange={handleChange}
                      rows={4}
                    />

                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="text"
                      name="pancard_no"
                      label="PAN Number"
                      value={form?.pancard_no}
                      serverError={errors?.pancard_no}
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
