/* eslint-disable no-restricted-syntax */
/* eslint-disable no-empty */
/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable react/jsx-fragments */
/* eslint-disable no-unused-expressions */
import debounce from 'lodash/debounce';
import { FuseAutoCompleteFormsy, TextFieldFormsy } from '@fuse/core/formsy';
import FuseUploadAvatar from '@fuse/core/formsy/FuseUploadAvatar';
import FuseLoading from '@fuse/core/FuseLoading';
import FusePageCarded from '@fuse/core/FusePageCarded';
import FuseNoDataFound from '@fuse/core/FuseNoDataFound/FuseNoDataFound';
import FuseWebCam from '@fuse/core/FuseWebcam/FuseWebcam';
import { useForm } from '@fuse/hooks';
import { Tab, Tabs } from '@mui/material';
import store from 'app/store/index';
import Formsy from 'formsy-react';

import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { submitSetCity } from 'src/app/auth/store/loginSlice';
import CommonFormHeader from 'src/app/common/common-form-header/CommonFormHeader';
import apiService from 'src/app/services/apiService/apiService';
import commonUtils from 'src/utils/commonUtils';
import queryBuilder from 'src/utils/queryBuilder';
import { set, update } from 'lodash';
import { use } from 'i18next';
import { func, object } from 'prop-types';
import { showMessage } from 'app/store/fuse/messageSlice';

export default function AdminUserForm(props) {
  const value = store.getState().auth.states || [];
  const [stateOptions, setStateOptions] = useState([]);

  // setStateOptions(value);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user_id } = useParams();
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);
  const [noDataFound, setNoDataFound] = useState(false);
  const [roles, setRole] = useState();
  const [tabValue, setTabValue] = useState(0);
  const [link, setlink] = useState();
  const [imageFile, setImageFile] = useState();
  const [cities, setCities] = useState(['']);
  const [isUpload, setIsUpload] = useState(false);
  const [addressData, setAddressData] = useState([]);
  const [area, setArea] = useState('');
  const { form, setForm } = useForm({
    name: '',
    username: '',
    email: '',
    mobile: '',
    address: '',
    password: '',
    password_confirmation: '',
    role: { id: '', name: '' },
    pincode: '',
    profile_image: '',
    state: '',
    area: { id: '', name: '' },
    country: '',
    city: '',
  });

  const getRoles = () => {
    setLoading(true);

    apiService
      .getRolesForAdmin()
      .then((res) => {
        const pages = [];
        res?.data?.data?.forEach((element) => {
          pages.push({ id: element?.id, name: element?.name });
        });
        setRole(pages);
      })
      .finally(() => setLoading(false));
  };

  // console.log(store.getState().auth.states);

  const getPincodes = debounce((e) => {
    const pincode = e.target.value;

    if (pincode) {
      apiService
        .getPincodeData(pincode)
        .then((res) => {
          if (res?.code === 200) {
            const temp = [];
            res?.data[0]?.PostOffice?.map((item) => {
              temp.push({
                id: item?.Name,
                name: item?.Name,
                state: item?.State,
                country: item?.Country,
                city: item?.District,
              });
            });
            setArea(temp);
            setForm({
              ...form,
              // state: res?.data[0]?.PostOffice[0]?.State,
              // country: res?.data[0]?.PostOffice[0]?.Country,
              // city: res?.data[0]?.PostOffice[0]?.District,
              pincode,
            });

            // setAddressData(res?.data[0]?.PostOffice);
            console.log(res, area, 'area');
            // setAreasOptions(temp);
            // setAddressData(res?.data[0]?.PostOffice);
          }
        })
        .catch((error) => console.log(error));
    }
  }, 1000);

  // useEffect(() => {
  //   console.log(store.getState().auth.states);
  //   if (value.length > 0) {
  //     setStateOptions(value);
  //   }
  // }, [value]);
  const getUserDetails = (id) => {
    setLoading(true);
    apiService
      .getAdminUserByID(id)
      .then((res) => {
        if (res.status == 200) {
          if (!res?.data) {
            setNoDataFound(true);
          }
          console.log(res.data, 'res.data');
          setForm({
            name: res?.data?.name,
            username: res?.data?.username,
            email: res?.data?.email,
            mobile: res?.data?.mobile,
            role: {
              id: res?.data?.user_roles[0]?.name || '',
              name: res?.data?.user_roles[0]?.title || '',
            },
            profile_image: res?.data?.profile_src,
            pincode: res?.data?.pincode,
            state: res?.data?.state || '',
            area: res?.data?.area ? { id: res?.data?.area, name: res?.data?.area } : '',
            country: res?.data?.country || '',
            address: res?.data?.address || '',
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
    console.log(form);
    console.log(e.target.value === '' ? 1 : 0, e.target.name);
    if (
      (e.target.name === 'password_confirmation' || e.target.name === 'password') &&
      e.target.value.length <= 7 &&
      e.target.value.length > 0
    ) {
      console.log(errors);

      setErrors({ ...errors, [e.target.name]: 'Password must be 8 characters long.' });
    } else if (
      (e.target.name === 'password' || e.target.name === 'password_confirmation') &&
      (e.target.value === '' || e.target.value.length >= 8)
    ) {
      console.log(errors, e.target.value);
      const updateError = { ...errors };

      delete updateError[e.target.name];
      setErrors(updateError);
      setForm({ ...form, [e.target.name]: e.target.value });
    } else if (e.target.name === 'mobile') {
      if (e.target.value.length !== 10 && e.target.value.length > 0) {
        setErrors({ ...errors, [e.target.name]: 'Mobile number must be 10 digits long.' });
      } else if (e.target.value === '' || e.target.value.length === 10) {
        const updateError = { ...errors };
        delete updateError[e.target.name];
        setErrors(updateError);
        setForm({ ...form, [e.target.name]: e.target.value });
      }
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  useEffect(() => {
    console.log(user_id);
    console.log(errors);
    if (
      form.password?.length >= 8 &&
      form.password === form.password_confirmation &&
      errors?.password_confirmation === 'Password and confirm password do not match'
    ) {
      const updatedErrors = { ...errors };
      delete updatedErrors.password_confirmation;
      setErrors(updatedErrors);
    } else if (
      form.password?.length >= 8 &&
      form.password_confirmation?.length > 0 &&
      form.password !== form.password_confirmation
    ) {
      setErrors({ ...errors, password_confirmation: 'Password and confirm password do not match' });
    }
    // if (
    //   form.password?.length >= 8 &&
    //   form.password === form.password_confirmation &&
    //   errors?.password_confirmation === 'Password and confirm password do not match'
    // ) {
    //   const updatedErrors = { ...errors };
    //   delete updatedErrors.password_confirmation;
    //   setErrors(updatedErrors);
    // } else if (
    //   form.password?.length >= 8 &&
    //   form.password_confirmation?.length > 0 &&
    //   form.password !== form.password_confirmation
    // ) {
    //   setErrors({ ...errors, password_confirmation: 'Password and confirm password do not match' });
    // } else if (form.role.name) {
    //   const updatedErrors = { ...errors };
    //   delete updatedErrors.role;
    //   setErrors(updatedErrors);
    // } else if (form.email) {
    //   const updatedErrors = { ...errors };
    //   delete updatedErrors.email;
    //   setErrors(updatedErrors);
    // } else if (form.name) {
    //   const updatedErrors = { ...errors };
    //   delete updatedErrors.name;
    //   setErrors(updatedErrors);
    // }
  }, [errors, form]);

  const changeImage = (url, data) => {
    setlink(url);
    setForm({ ...form, ['profile_image']: data });
    setIsUpload(true);
  };

  const onCaptureImage = (childData) => {
    var file = commonUtils.dataURLtoFile(childData, 'img.png');
    setImageFile(file);
    setlink(URL.createObjectURL(file));
  };

  async function onPropsReceiveChange(name, data) {
    if (name === 'state') {
      setCities('');
      const query = queryBuilder.createQuery('state_id', '=', data ? data.id : '', 100);
      dispatch(submitSetCity(query));
      const cities = await store.getState().auth.cities;
      setCities(cities);
    }
    console.log(data, name, 'data');
    if (name === 'area') {
      setForm({
        ...form,
        country: data?.country,
        state: data?.state,
        city: data?.city,
        area: data
      });
    } else {
      setForm({ ...form, [name]: data });
    }
  }

  function checkError() {
    let hasErrors = false;

    if (form.role.name) {
      const updatedErrors = { ...errors };
      delete updatedErrors.role;
      setErrors(updatedErrors);
    }

    if (form.email) {
      const updatedErrors = { ...errors };
      delete updatedErrors.email;
      setErrors(updatedErrors);
    }

    if (form.name) {
      const updatedErrors = { ...errors };
      delete updatedErrors.name;
      setErrors(updatedErrors);
    }

    for (const key in errors) {
      if (errors[key]) {
        hasErrors = true;
        break;
      }
    }

    return !hasErrors;
  }

  async function handleSubmit() {
    console.log(errors);
    const valid = checkError();

    setLoading(true);
    const _form = new FormData();

    for (const value in form) {
      if (value === 'area') {
        _form.append(value, form[value] ? form[value].id : '');
      } else if (value === 'role') {
        _form.append(value, form[value] ? form[value].name : '');
      } else if (value === 'profile_image') {
        if (isUpload) {
          _form.append('profile_image', form.profile_image);
        } else {
        }
      } else {
        _form.append(value, form[value]);
      }
    }
    // _form.append('username', 'WS-Vimal');
    if (valid) {
      if (user_id && user_id !== undefined) {
        console.log(user_id);
        _form.append('_method', 'PUT');
        _form.append('status', 'Active');
        await apiService
          .updateAdminUser(user_id, _form)
          .then((res) => {
            if (res.code === 200) {
              // eslint-disable-next-line no-unused-expressions
              _form.get('role') === 'Agent'
                ? navigate('/apps/agent/list')
                : navigate('/apps/admin-role/list');
            } else if (res.code === 422) {
              setErrors(res.errors);
            }
          })
          .finally(() => setLoading(false));
      } else {
        console.log('addd');
        await apiService
          .addAdminUser(_form)
          .then((res) => {
            if (res.code === 200) {
              _form.get('role') === 'Agent'
                ? navigate('/apps/agent/list')
                : navigate('/apps/admin-role/list');
            } else if (res.code === 422) {
              setErrors(res.errors);
            }
          })
          .finally(() => setLoading(false));
      }
    } else {
      setLoading(false);
      console.log(errors);
      store.dispatch(showMessage({ message: 'Please fill all the required fields' }));
    }
  }

  return noDataFound ? (
    <FuseNoDataFound title={'Data'} />
  ) : (
    <FusePageCarded
      classes={{
        content: 'flex',
        contentCard: 'overflow-hidden',
        header: 'min-h-45 h-45 sm:h-72 sm:min-h-72',
      }}
      header={
        <CommonFormHeader
          handleSubmit={handleSubmit}
          redirectUrl={'/apps/admin-role/list'}
          title={'User'}
          id={user_id}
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
              classes={{ root: 'w-full h-64 border-b-1' }}
            >
              <Tab className="h-64" label="Basic Information" />
              <Tab className="h-64" label="Address Information" />
              <Tab className="h-64" label="Avatar" />
            </Tabs>
            <div className="p-16 sm:p-24 max-w-3xl">
              <Formsy onValidSubmit={handleSubmit} className="flex flex-col justify-center w-full">
                <div className={tabValue !== 0 ? 'hidden' : ''}>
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
                      type="text"
                      name="username"
                      label="User Name"
                      value={form?.username}
                      variant="outlined"
                      serverError={errors?.username}
                      required
                      onChange={handleChange}
                    />
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      type="number"
                      name="mobile"
                      label="Mobile"
                      value={form?.mobile}
                      variant="outlined"
                      serverError={errors?.mobile}
                      // required
                      onChange={handleChange}
                    />
                  </div>
                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16 "
                      serverError={errors?.password}
                      // required={user_id ? false : true}
                      label="Password"
                      id="password"
                      type="password"
                      name="password"
                      value={form?.password}
                      onChange={handleChange}
                      variant="outlined"
                    />
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      label="Confirm Password"
                      // required={user_id ? false : true}
                      name="password_confirmation"
                      type="password"
                      value={form?.password_confirmation}
                      onChange={handleChange}
                      variant="outlined"
                      serverError={errors?.password_confirmation}
                    />
                  </div>
                  <div className="grid gap-10 lg:grid-cols-2">
                    {roles?.length > 0 && (
                      <FuseAutoCompleteFormsy
                        label="Role Type"
                        disabled={form.role.name === 'Agent'}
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

                <div className={tabValue !== 1 ? 'hidden' : ''}>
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
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      label="Pincode"
                      type="number"
                      name="pincode"
                      serverError={errors?.pincode}
                      required
                      value={form?.pincode}
                      onChange={(e) => {
                        getPincodes(e);
                        // handleChange(e);
                      }}
                      variant="outlined"
                    />
                    { 
                      <React.Fragment>
                        <FuseAutoCompleteFormsy
                          label="Area"
                          className="mx-4 mt-8 mb-16"
                          name="area"
                          options={area}
                          value={form?.area}
                          variant="outlined"
                          serverError={errors?.area}
                          required
                          onSelectValueChange={onPropsReceiveChange}
                        />
                      </React.Fragment>
                    }
                  </div>

                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      label="Country"
                      type="text"
                      name="country"
                      disabled
                      serverError={errors?.pincode}
                      required
                      value={form?.country}
                      variant="outlined"
                    />
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      label="State"
                      type="text"
                      name="state"
                      disabled
                      serverError={errors?.state}
                      required
                      value={form?.state}
                      variant="outlined"
                    />
                  </div>

                  <div className="grid gap-10 lg:grid-cols-2">
                    <TextFieldFormsy
                      className="mx-4 mt-8 mb-16"
                      label="City"
                      type="text"
                      name="city"
                      disabled
                      serverError={errors?.city}
                      required
                      value={form?.city}
                      variant="outlined"
                    />
                  </div>

                  {/* 
                  <div className="grid gap-10 lg:grid-cols-2">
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
                  </div> */}
                </div>

                <div className={tabValue !== 2 ? 'hidden' : ''}>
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
