import { FuseAutoCompleteFormsy, TextFieldFormsy } from '@fuse/core/formsy';
import FuseCheckBox from '@fuse/core/formsy/FuseCheckBox';
import FuseUploadAvatar from '@fuse/core/formsy/FuseUploadAvatar';
import FuseAnimate from '@fuse/core/FuseAnimate';
import FuseAnimateGroup from '@fuse/core/FuseAnimateGroup';
import FuseLoading from '@fuse/core/FuseLoading';
import FusePageCarded from '@fuse/core/FusePageCarded';
import FusePageSimple from '@fuse/core/FusePageSimple';
import { useForm } from '@fuse/hooks';
import Button from '@material-ui/core/Button';
import Icon from '@material-ui/core/Icon';
import { useTheme } from '@material-ui/core/styles';
import Tab from '@material-ui/core/Tab';
import Tabs from '@material-ui/core/Tabs';
import Typography from '@material-ui/core/Typography';
import { submitSetCity } from 'app/auth/store/loginSlice';
import ApiService from 'app/services/apiService';
import store from 'app/store';
import Formsy from 'formsy-react';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import queryBuilder from 'utils/queryBuilder';

export default function CompanyForm(props) {
  const userId = props.match.params?.company_id;
  const history = useHistory();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const theme = useTheme();
  const [errors, setErrors] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const formRef = useRef(null);
  const [isFormValid, setIsFormValid] = useState(false);
  const [cities, setCities] = useState([]);
  const [imageFile, setImageFile] = useState(null)
  const [link, setlink] = useState();
  const [customer_id, setCustomer_id] = useState();
  const { form, handleChange, setForm } = useForm({
    name: '',
    email: '',
    phone: '',
    address: '',
    status: false,
    profile_image: '',
    state: { id: '', name: '' },
    city: { id: '', name: '' },
    company_registration_number: '',
    gst_number: '',
  });


  function onCheckBoxChange(name, childData) {
    setForm({ ...form, [name]: childData });
  }
  function handleChangeTab(event, value) {
    setTabValue(value);
  }
  function disableButton() {
    setIsFormValid(false);
  }

  function enableButton() {
    setIsFormValid(true);
  }


  const [show, setShow] = useState(false);


  const changeImage = (url, data) => {
    setlink(url);
    // setImageFile(url);
    setForm({ ...form, ['profile_image']: data });
  };



  const getCity = query => {
    let que = queryBuilder.createQuery('name', 'like', '', 100);
    ApiService.getCity(que).then(res => {
      let pages = [];
      res.forEach(element => {
        pages.push({ id: element.id, name: element.name });
      });
      setCities(pages);
      setLoading(false);
    });
  };

  async function onPropsReceiveChange(name, data) {
    if (name === 'state') {
      setCities('');
      let query = queryBuilder.createQuery('state_id', '=', data ? data.id : '', 100);
      await dispatch(submitSetCity(query));
      let cities = await store.getState().auth.cities;
      setCities(cities);
    }
    setForm({ ...form, [name]: data });
  }


  useEffect(() => {
    if (userId) {
      getCompany(props.match.params.company_id);
    }
    let query = queryBuilder.createQuery('state', '=', form.state, 100);
    getCity(query);
  }, []);

  if (loading) {
    return <FuseLoading />;
  }

  async function getCompany(userId) {
    await ApiService.getCompany(userId).then(res => {
      if (res.code === 200) {
        let query1 = queryBuilder.createQuery('state_id', '=', res.data.data?.state_id, 150);
        getCity(query1);
        setForm({
          name: res.data.data.name,
          email: res.data.data?.email === null ? '' : res.data.data.email,
          phone: res.data.data.phone === null ? '' : res.data.data.phone,
          address: res.data.data.address ? res.data.data.address : '',
          status: res.data.data.status === 'Active' ? true : false,
          state: { id: res.data.data?.states?.id, name: res.data.data?.states?.name },
          city: { id: res.data.data?.cities?.id, name: res.data.data?.cities?.name },
          profile_image: res.data.data?.Logosrc ? res.data.data?.Logosrc : '',
          company_registration_number: res.data.data?.company_registration_number,
          gst_number: res.data.data?.gst_number

        });

        setlink(res.data.data?.Logosrc ? res.data.data?.Logosrc : '');
      }
    });
  }

  function removeFormData() {
    setForm({
      name: '',
      email: '',
      phone: '',
      address: '',
      status: false,
      profile_image: '',
      company_registration_number: '',
      gst_number: '',
      state: { id: '', name: '' },
      city: { id: '', name: '' },
    });
  }


  async function handleSubmit() {
    setLoading(true);
    const format = 'YYYY-MM-DD';
    let _form = new FormData();
    for (const value in form) {
      if (
        form[value] === 'undefined' ||
        typeof form[value] === 'undefined' ||
        form[value] === null ||
        form[value] === 'null' ||
        form[value].id === ''
      ) { delete form[value]; }
      if (value === 'state') {
        _form.append(value, form[value] ? form[value].id : '');
      } else if (value === 'city') {
        _form.append(value, form[value] ? form[value].id : '');
      } else if (value === 'status') {
        _form.append('status', form[value] === false ? 'Inactive' : 'Active');
      }
      else if (value === 'profile_image') {
        _form.append('logo', imageFile ? imageFile : form.profile_image);
      }
      else {
        _form.append(value, form[value]);
      }


    }
    if (userId) {
      _form.append('_method', 'PUT');
      await ApiService.updateCompany(userId, _form).then(res => {
        if (res.code === 200) {
          setLoading(false);
          history.goBack();
          // history.push('/apps/customers/customer-list');
        } else if (res.code === 422) {
          setLoading(false);
          setErrors(res.errors);
        }
      });
    } else {
      _form.append('_method', 'POST');
      await ApiService.addCompany(_form).then(res => {
        if (res.code === 200) {
          setLoading(false);
          setlink('');

          history.goBack();
        } else if (res.code === 422) {
          setErrors(res.errors);
          setLoading(false);
        }
      });
    }
  }

  return (
    <FusePageCarded
      header={
        <div className="flex items-center justify-between flex-1 w-full">
          <div className="flex flex-col items-start max-w-full">
            <FuseAnimate animation="transition.slideRightIn" delay={300}>
              <Typography
                className="flex items-center normal-case sm:mb-12"
                role="button"
                onClick={() => history.goBack()}
                color="inherit"
              >
                <Icon className="text-20">{theme.direction === 'ltr' ? 'arrow_back' : 'arrow_forward'}</Icon>
                <span className="mx-4">Back To List</span>
              </Typography>
            </FuseAnimate>

            <div className="flex items-center max-w-full">
              <div className="flex flex-col min-w-0 mx-8 sm:mc-16">
                <FuseAnimate animation="transition.slideLeftIn" delay={300}>
                  <Typography className="truncate text-16 sm:text-20">{userId ? 'Update' : 'New'} Company</Typography>
                </FuseAnimate>
              </div>
            </div>
          </div>
          <FuseAnimateGroup
            enter={{
              animation: 'transition.slideRightIn'
            }}
            leave={{
              animation: 'transition.slideRightIn'
            }}
          >
            <Button
              onClick={removeFormData}
              className="mx-10 lg:my-0 my-10 normal-case whitespace-no-wrap"
              variant="contained"
              color="primary"
            >
              Reset
            </Button>

            <Button
              className="normal-case whitespace-no-wrap"
              variant="contained"
              type="submit"
              color="secondary"
              onClick={() => handleSubmit()}
              value="legacy"
            >
              {userId ? 'Update' : 'Save'}
            </Button>
          </FuseAnimateGroup>
        </div>
      }
      content={
        <div className="sm:p-24 ">


          <div className="grid gap-10 lg:grid-cols-3">
            <div className="grid grid-cols-1">
              {/* <Formsy className="content-center w-full m-16 border h-320"> */}

              <FuseUploadAvatar
                name="profile_image"
                value={link}
                src={link}
                onFileChange={changeImage}
                serverError={errors?.profile_image}
              />
              {/* </Formsy> */}
            </div>
            <div className="bg-red-100 lg:col-span-2">
              <FusePageSimple
                className="w-xl"
                contentToolbar={
                  <Tabs
                    value={tabValue}
                    onChange={handleChangeTab}
                    indicatorColor="primary"
                    textColor="secondary"
                    variant="scrollable"
                    scrollButtons="auto"
                    classes={{ root: 'w-full h-64' }}
                  >
                    <Tab className="h-64 normal-case" label="Basic Information" />
                    <Tab className="h-64 normal-case" label="Address Information" />
                  </Tabs>
                }
                content={
                  <div className="p-16 sm:p-24">
                    <Formsy
                      onValidSubmit={handleSubmit}
                      onValid={enableButton}
                      onInvalid={disableButton}
                      ref={formRef}
                      className="flex flex-col justify-center w-full"
                    >
                      {tabValue === 0 && (
                        <div>
                          <div className="grid gap-10 lg:grid-cols-2">
                            <TextFieldFormsy
                              className="mx-4 mt-8 mb-16"
                              type="text"
                              name="name"
                              label="Name"
                              value={form.name}
                              variant="outlined"
                              onChange={handleChange}
                              serverError={errors?.name}
                            />

                            <TextFieldFormsy
                              className="mx-4 mt-8 mb-16"
                              type="text"
                              name="email"
                              label="Email"
                              value={form.email}
                              variant="outlined"
                              onChange={handleChange}
                              serverError={errors?.email}
                            />
                            <TextFieldFormsy
                              className="mx-4 mt-8 mb-16"
                              type="number"
                              name="phone"
                              label="Phone"
                              disabled={false}
                              value={form.phone}
                              variant="outlined"
                              serverError={errors?.phone}
                              onChange={handleChange}
                            />

                            <TextFieldFormsy
                              className="mx-4 mt-8 mb-16"
                              type="number"
                              name="company_registration_number"
                              label="Company Registration Number"
                              disabled={false}
                              value={form.company_registration_number}
                              variant="outlined"
                              serverError={errors?.company_registration_number}
                              onChange={handleChange}
                            />
                            <TextFieldFormsy
                              className="mx-4 mt-8 mb-16"
                              type="text"
                              name="gst_number"
                              label="GST Number"
                              value={form.gst_number}
                              variant="outlined"
                              onChange={handleChange}
                              serverError={errors?.gst_number}
                            />

                            <FuseCheckBox
                              onCheckBox={onCheckBoxChange}
                              checked={form.status}
                              name="status"
                              label={'Status'}
                              serverError={errors?.status}
                              className="ml-10"
                            />
                          </div>


                          <Button
                            onClick={() => {
                              setTabValue(tabValue + 1);
                            }}
                            className="float-right mx-10 normal-case whitespace-no-wrap"
                            variant="contained"
                            color="primary"
                          >
                            Next
                          </Button>
                        </div>
                      )}

                      {tabValue === 1 && (
                        <div>
                          <div className="grid gap-10 lg:grid-cols-1">
                            <TextFieldFormsy
                              className="mx-4 mt-8 mb-16"
                              type="text"
                              name="address"
                              label="Address"
                              value={form.address}
                              serverError={errors?.address}
                              variant="outlined"
                              isMulti
                              multiline
                              rows={4}
                              onChange={handleChange}
                            />
                          </div>
                          <div className="grid gap-10 lg:grid-cols-2">
                            <FuseAutoCompleteFormsy
                              label="State*"
                              className="mx-4 mt-8 mb-16"
                              name="state"
                              options={store.getState().auth.states}
                              variant="outlined"
                              value={form.state}
                              serverError={errors?.state}
                              onSelectValueChange={onPropsReceiveChange}
                            />
                            {cities.length > 0 && (
                              <React.Fragment>
                                <FuseAutoCompleteFormsy
                                  label="City*"
                                  className="mx-4 mt-8 mb-16"
                                  name="city"
                                  options={cities}
                                  value={form.city}
                                  variant="outlined"
                                  serverError={errors?.city}
                                  onSelectValueChange={onPropsReceiveChange}
                                />
                              </React.Fragment>
                            )}
                          </div>

                          <Button
                            onClick={() => {
                              setTabValue(tabValue - 1);
                            }}
                            className="mx-10 normal-case whitespace-no-wrap "
                            variant="contained"
                            color="primary"
                          >
                            Back
                          </Button>
                          {customer_id && (
                            <Button
                              onClick={() => {
                                setTabValue(tabValue + 1);
                              }}
                              className="float-right mx-10 normal-case whitespace-no-wrap"
                              variant="contained"
                              color="primary"
                            >
                              Next
                            </Button>
                          )}
                        </div>
                      )}


                    </Formsy>
                  </div>
                }
                innerScroll
              />
            </div>
          </div>
        </div>
      }
    />
  );
}
