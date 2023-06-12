import { FuseAutoCompleteFormsy, TextFieldFormsy } from "@fuse/core/formsy";
import FuseUploadAvatar from "@fuse/core/formsy/FuseUploadAvatar";
import FuseAnimate from "@fuse/core/FuseAnimate";
import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import FuseWebCam from "@fuse/core/FuseWebcam/FuseWebcam";
import { useForm } from "@fuse/hooks";
import { Button, Icon, Tab, Tabs, Typography, useTheme } from "@mui/material";
import store from "app/store/index";
import Formsy from "formsy-react";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { submitSetCity } from "src/app/auth/store/loginSlice";
import apiService from "src/app/services/apiService/apiService";
import commonUtils from "src/utils/commonUtils";
import queryBuilder from "src/utils/queryBuilder";

export default function AdminUserForm(props) {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user_id } = useParams();
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);
  const [roles, setRole] = useState();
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
    role: { id: "", name: "" },
    pincode: "",
    profile_image: "",
    state: { id: "", name: "" },
    city: { id: "", name: "" },
  });

  const getRoles = () => {
    setLoading(true);

    apiService
      .getRolesForAdmin()
      .then((res) => {
        let pages = [];
        res?.data?.data?.forEach((element) => {
          pages.push({ id: element?.id, name: element?.name });
        });
        setRole(pages);
      })
      .finally(() => setLoading(false));
  };

  const getUserDetails = (id) => {
    setLoading(true);
    apiService
      .getAdminUserByID(id)
      .then((res) => {
        if (res.status == 200) {
          console.log(res);
          setForm({
            name: res?.data?.name,
            email: res?.data?.email,
            mobile: res?.data?.mobile,
            role: {
              id: res?.data?.user_roles[0]?.name || "",
              name: res?.data?.user_roles[0]?.title || "",
            },
            profile_image: res?.data?.profile_src,
          });
          setlink(res.data.Imagesrc);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (user_id) {
      getUserDetails(user_id);
    }

    getRoles();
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

    for (const value in form) {
      if (value === "state") {
        _form.append(value, form[value] ? form[value].id : "");
      } else if (value === "city") {
        _form.append(value, form[value] ? form[value].id : "");
      } else if (value === "role") {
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

    if (user_id) {
      _form.append("_method", "PUT");
      _form.append("status", "Active");
      await apiService
        .updateAdminUser(user_id, _form)
        .then((res) => {
          if (res.code === 200) {
            navigate("/apps/admin-role/list");
          } else if (res.code === 422) {
            setErrors(res.errors);
          }
        })
        .finally(() => setLoading(false));
    } else {
      await apiService
        .addAdminUser(_form)
        .then((res) => {
          if (res.code === 200) {
            navigate("/apps/admin-role/list");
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
                to={"/apps/admin-role/list"}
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
                    {user_id ? "Update " : "Add "}User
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
              <Tab className="h-64" label="Picture" />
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

                    {roles?.length > 0 && (
                      <FuseAutoCompleteFormsy
                        label="Role Type"
                        className="mx-4 mt-8 mb-20"
                        name="role"
                        options={roles}
                        variant="outlined"
                        value={form?.role}
                        serverError={errors?.role}
                        required
                        onSelectValueChange={onPropsReceiveChange}
                      />
                    )}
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
              </Formsy>
            </div>
          </>
        )
      }
    />
  );
}
