import { TreeItem, TreeView } from "@mui/lab";
import {
  Autocomplete,
  TextField,
  Typography,
  CircularProgress,
  FormControlLabel,
  Checkbox,
  FormGroup,
  Slider,
  Button,
} from "@mui/material";
import store from "app/store/index";
import React, { useState } from "react";
import { Controller } from "react-hook-form";
import apiService from "src/app/services/apiService/apiService";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import { showMessage } from "app/store/fuse/messageSlice";
import FilterAltIcon from '@mui/icons-material/FilterAlt';

function AdvertisementFilters({
  control,
  errors,
  setValue,
  watch,
  selectedGender,
  setSelectedGender,
  vendor_ad_id,
  metaData,
  setIsPartnerFilters,
  isPartnerFilters,
}) {
  const [openOptionsDrawer, setOpenOptionsDrawer] = useState(false);
  const [locationOptions, setLocationOptions] = useState([]);
  const [locationLoading, setLocationLoading] = useState(false);
  const [debounceTimeout, setDebounceTimeout] = useState(null);
  const [selectedLocation, setSelectedLocations] = useState(
    watch("selected_locations")
  );
  const [rangeValue, setRangeValue] = useState([0, 100]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [modalData, setModalData] = useState({ id: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [uncheckId, setUncheckId] = useState("");
  const [clearAgeFilter, setClearAgeFilter] = useState(false)

  const handleRangeChange = (event, newValue) => {
    setRangeValue(newValue);
    setValue("min_age", newValue[0]);
    setValue("max_age", newValue[1]);
    setClearAgeFilter(true)
  };

  const fetchLocations = (query) => {
    setLocationLoading(true);
    apiService
      .getLocations(query)
      .then((res) => {
        if (res?.data?.code === 200) {
          const temp = [];
          res?.data?.data?.map((item) => {
            let concatenatedString = "";
            for (const key in item) {
              if (key !== "id" && item[key] !== null) {
                concatenatedString += item[key] + " ";
              }
            }
            temp.push({
              id: item?.id,
              label: concatenatedString?.trim(),
              values: item,
            });
          });
          setLocationOptions(temp);
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLocationLoading(false));
  };

  const handleSearchLocation = (searchValue) => {
    if (searchValue) {
      if (debounceTimeout) {
        clearTimeout(debounceTimeout);
      }
      setDebounceTimeout(
        setTimeout(() => {
          fetchLocations(searchValue);
        }, 1000)
      );
    }
  };

  const handleSelectLocation = (value) => {
    if (value) {
      const temp = [...selectedLocation];
      temp.push(value);
      setSelectedLocations(temp);
      setValue("selected_locations", temp);
    }
  };

  const handleUncheckLocation = (e, values) => {
    if (values?.advertisement_id) {
      const _form = new FormData();
      _form.append("type", "location");
      _form.append("id", values?.id);

      apiService
        .deleteAdvertisementData(_form)
        .then((res) => {
          if (res?.code == 200) {
            const updated = selectedLocation?.filter(
              (item) => item?.label !== e.target.value
            );
            setSelectedLocations(updated);
            setValue("selected_locations", updated);
          }
        })
        .catch((error) => console.log(error));
    } else {
      const updated = selectedLocation?.filter(
        (item) => item?.label !== e.target.value
      );
      setSelectedLocations(updated);
      setValue("selected_locations", updated);
    }
  };

  const handleSelectCheckbox = (type, e) => {
    const value = e.target.value;
    const checked = e.target.checked;
    setUncheckId(value);

    if (checked) {
      const temp = [...watch(type)];
      temp.push({ id: value?.toString(), isSelected: false });
      setValue(type, temp);
    } else {
      const isSelected = watch(type)?.find((item) => item?.id == value);
      if (isSelected?.primary_key) {
        setModalData({
          id: isSelected?.primary_key,
          type: type == "income_group" ? "income-group" : type,
        });
        setShowDeleteModal(true);
      } else {
        const updated = watch(type)?.filter(
          (item) => item?.id != e.target.value
        );
        setValue(type, updated);
      }
    }
  };

  const handleGenderSelect = (e) => {
    const value = e.target.value;
    const checked = e.target.checked;
    setUncheckId(value);

    if (checked) {
      const temp = [...selectedGender];
      temp.push({ id: value?.toString(), isSelected: false });
      setSelectedGender(temp);
    } else {
      const isSelected = selectedGender?.find((item) => item?.id == value);
      if (isSelected?.primary_key) {
        setModalData({ id: isSelected?.primary_key, type: "gender" });
        setShowDeleteModal(true);
      } else {
        const updated = selectedGender?.filter((item) => item?.id != value);
        setSelectedGender(updated);
      }
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === '-' || event.key === 'e' || event.key === 'E') {
      event.preventDefault();
    }
  };


  const handleDeleteFilters = () => {
    setLoading(true);
    const _form = new FormData();
    _form.append("type", modalData?.type);
    _form.append("id", modalData?.id);

    apiService
      .deleteAdvertisementData(_form)
      .then((res) => {
        if (res?.code == 200) {
          if (modalData?.type == "gender") {
            const updated = selectedGender?.filter(
              (item) => item?.id != uncheckId
            );
            setSelectedGender(updated);
          } else {
            const updated = watch(modalData?.type)?.filter(
              (item) => item?.id != uncheckId
            );
            setValue(modalData?.type, updated);
          }

          setShowDeleteModal(false);
          store.dispatch(
            showMessage({ message: res?.message, variant: "success" })
          );
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  const handleSelectAll = (type, e) => {
    if (e.target.checked) {
      if (type == "occupation") {
        const temp = [];
        metaData?.occupation?.map((item) => {
          item?.childrens?.map((elem) => {
            temp.push({ id: elem?.id?.toString(), isSelect: false })
          });
        });
        setValue("occupation", temp);
      }
      if (type == "income_group") {
        const temp = [];
        metaData?.income_group?.map((item) =>
          temp.push({ id: item?.id?.toString(), isSelect: false })
        );
        setValue("income_group", temp);
      }
      if (type == "religion") {
        const temp = [];
        metaData?.religion?.map((item) => {
          temp.push({ id: item?.id?.toString(), isSelect: false })
        });
        setValue("religion", temp);
      }
      if (type == "interest") {
        const temp = [];
        metaData?.interests?.map((item) => {
          temp.push({ id: item?.id?.toString(), isSelect: false })
        });
        setValue("interest", temp);
      }
      if (type == 'business_nature') {
        const temp = []
        metaData?.business_nature?.map((item) => {
          temp.push({ id: item?.id?.toString(), isSelect: false })
        })
        setValue("business_nature", temp)
      }
      if (type == 'business_category') {
        const temp = []
        metaData?.business_category?.map((item) => {
          temp.push({ id: item?.id?.toString(), isSelect: false })
        })
        setValue("business_category", temp)
      }
      if (type == 'business_category') {
        const temp = []
        metaData?.business_work_category?.map((item) => {
          temp.push({ id: item?.id?.toString(), isSelect: false })
        })
        setValue("business_work_category", temp)
      }
      if (type == 'type_of_ownership') {
        const temp = []
        metaData?.type_of_ownership?.map((item) => {
          temp.push({ id: item?.id?.toString(), isSelect: false })
        })
        setValue("type_of_ownership", temp)
      }
      if (type == 'type_of_registered_ownership') {
        const temp = []
        metaData?.type_of_registered_ownership?.map((item) => {
          temp.push({ id: item?.id?.toString(), isSelect: false })
        })
        setValue("type_of_registered_ownership", temp)
      }
    } else {
      if (type == "occupation") {
        setValue("occupation", []);
      }
      if (type == "income_group") {
        setValue("income_group", []);
      }
      if (type == "religion") {
        setValue("religion", []);
      }
      if (type == "interest") {
        setValue("interest", []);
      }
      if (type == "business_nature") {
        setValue("business_nature", []);
      }
      if (type == "business_category") {
        setValue("business_category", []);
      }
      if (type == "business_work_category") {
        setValue("business_work_category", []);
      }
      if (type == "type_of_ownership") {
        setValue("type_of_ownership", []);
      }
      if (type == "type_of_registered_ownership") {
        setValue("type_of_registered_ownership", []);
      }
    }
  };

  return (
    <React.Fragment>
      <CommonActionModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title={"Delete Confirmation"}
        content={"Are you sure you want to delete this?"}
        actions={
          <>
            <Button onClick={() => setShowDeleteModal(false)}>
              No
            </Button>
            <Button
              disabled={loading ? true : false}
              onClick={handleDeleteFilters}
            >
              Yes
            </Button>
          </>
        }
      />

      <div className="grid gap-10 grid-cols-2">
        <Controller
          name="total_budget"
          defaultValue=""
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              className="mx-4 mt-8 mb-16"
              label="Total Budget"
              type="number"
              variant="outlined"
              InputProps={{
                inputProps: {
                  min: 0,
                  inputMode: 'numeric',
                },
                onKeyPress: handleKeyPress,
              }}
              disabled
              error={errors?.total_budget || ""}
              helperText={errors?.total_budget?.message || ""}
            />
          )}
        />

        <div>
          <Typography className="font-semibold mt-4">
            Available Audience: {watch("viewers")}
          </Typography>
        </div>
      </div>

      <div>
        <div><FilterAltIcon /> Filters</div>
        <div className="text-gray-800 mt-4">All filters are optional accept location.</div>
      </div>

      <div className="mt-4">
        <div className="grid lg:grid-cols-2">
          <Autocomplete
            open={openOptionsDrawer}
            onOpen={() => setOpenOptionsDrawer(true)}
            onClose={() => setOpenOptionsDrawer(false)}
            options={locationOptions}
            loading={locationLoading}
            getOptionLabel={(option) => option?.label}
            onInputChange={(event, value) => handleSearchLocation(value)}
            onChange={(event, value) => handleSelectLocation(value)}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Search Locations"
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <React.Fragment>
                      {locationLoading ? (
                        <CircularProgress color="inherit" size={20} />
                      ) : null}
                      {params.InputProps.endAdornment}
                    </React.Fragment>
                  ),
                }}
                error={errors?.selected_locations || ""}
                helperText={errors?.selected_locations?.message || ""}
              />
            )}
          />
        </div>

        {selectedLocation?.length > 0 && (
          <div className="mt-5 pb-4">
            <FormGroup>
              {selectedLocation?.map((item, index) => {
                return (
                  <FormControlLabel
                    key={index}
                    control={
                      <Checkbox
                        defaultChecked
                        value={item?.label}
                        onChange={(e) => handleUncheckLocation(e, item?.values)}
                      />
                    }
                    label={item?.label}
                  />
                );
              })}
            </FormGroup>
          </div>
        )}
      </div>

      <div className="grid gap-10 mt-10">
        <div className="mt-10">
          <Typography className="font-semibold my-5">Select Age Range</Typography>
          <div className="my-4">
            <Typography> Minimum Age : {rangeValue[0]} </Typography>
            <Typography className="mt-3"> Maximum Age : {rangeValue[1]} </Typography>
          </div>
          <div className="grid lg:grid-cols-2">
            <Controller
              name="age"
              control={control}
              defaultValue={0}
              render={({ field }) => (
                <Slider
                  {...field}
                  getAriaLabel={() => "Temperature range"}
                  min={20}
                  max={60}
                  value={rangeValue}
                  onChange={handleRangeChange}
                  valueLabelDisplay="auto"
                />
              )}
            />
          </div>
          {clearAgeFilter && (
            <Button
              variant="contained"
              className="primary-color"
              onClick={() => {
                setRangeValue([0, 100])
                setValue("min_age", 0)
                setValue("max_age", 100)
                setClearAgeFilter(false)
              }}
            >
              Reset
            </Button>
          )}
        </div>

        <div className="grid gap-4 mt-10">
          <FormControlLabel
            control={
              <Checkbox
                checked={Boolean(isPartnerFilters)}
                onChange={(e) => setIsPartnerFilters(e?.target?.checked)}
              />
            }
            label={<Typography className="font-semibold">If user is Business</Typography>}
          />
          {isPartnerFilters && (
            <div>
              {!vendor_ad_id && metaData?.business_nature?.length > 0 && (
                <>
                  <Typography className="font-semibold">Business Nature</Typography>
                  <div className="mt-5">
                    <FormControlLabel
                      control={
                        <Checkbox
                          value={"All"}
                          onChange={(e) => handleSelectAll("business_nature", e)}
                        />
                      }
                      label={"Select All"}
                    />
                  </div>
                </>
              )}
              <div className="grid lg:grid-cols-4 md:grid-cols-3 gap-5 mt-5">
                {metaData?.business_nature?.map((item, index) => {
                  const isChecked = watch("business_nature")?.find(
                    (elem) => elem?.id == item?.id
                  );

                  return (
                    <FormControlLabel
                      key={index}
                      control={
                        <Checkbox
                          value={item?.id}
                          checked={isChecked?.id == item?.id ? true : false}
                          onChange={(e) => handleSelectCheckbox("business_nature", e)}
                        />
                      }
                      label={item?.label}
                    />
                  )
                })}
              </div>

              {!vendor_ad_id && metaData?.business_category?.length > 0 && (
                <>
                  <Typography className="font-semibold">Business Category</Typography>
                  <div className="mt-5">
                    <FormControlLabel
                      control={
                        <Checkbox
                          value={"All"}
                          onChange={(e) => handleSelectAll("business_category", e)}
                        />
                      }
                      label={"Select All"}
                    />
                  </div>
                </>
              )}
              <div className="grid lg:grid-cols-4 md:grid-cols-3 gap-5 mt-5">
                {metaData?.business_category?.map((item, index) => {
                  const isChecked = watch("business_category")?.find(
                    (elem) => elem?.id == item?.id
                  );

                  return (
                    <FormControlLabel
                      key={index}
                      control={
                        <Checkbox
                          value={item?.id}
                          checked={isChecked?.id == item?.id ? true : false}
                          onChange={(e) => handleSelectCheckbox("business_category", e)}
                        />
                      }
                      label={item?.label}
                    />
                  )
                })}
              </div>

              {!vendor_ad_id && metaData?.business_work_category?.length > 0 && (
                <>
                  <Typography className="font-semibold">Business Work Category</Typography>
                  <div className="mt-5">
                    <FormControlLabel
                      control={
                        <Checkbox
                          value={"All"}
                          onChange={(e) => handleSelectAll("business_work_category", e)}
                        />
                      }
                      label={"Select All"}
                    />
                  </div>
                </>
              )}
              <div className="grid lg:grid-cols-4 md:grid-cols-3 gap-5 mt-5">
                {metaData?.business_work_category?.map((item, index) => {
                  const isChecked = watch("business_work_category")?.find(
                    (elem) => elem?.id == item?.id
                  );

                  return (
                    <FormControlLabel
                      key={index}
                      control={
                        <Checkbox
                          value={item?.id}
                          checked={isChecked?.id == item?.id ? true : false}
                          onChange={(e) => handleSelectCheckbox("business_work_category", e)}
                        />
                      }
                      label={item?.label}
                    />
                  )
                })}
              </div>

              {!adv_id && metaData?.type_of_ownership?.length > 0 && (
                <>
                  <Typography className="font-semibold">Type of Ownership</Typography>
                  <div className="mt-5">
                    <FormControlLabel
                      control={
                        <Checkbox
                          value={"All"}
                          onChange={(e) => handleSelectAll("type_of_ownership", e)}
                        />
                      }
                      label={"Select All"}
                    />
                  </div>
                </>
              )}
              <div className="grid lg:grid-cols-4 md:grid-cols-3 gap-5 mt-5">
                {metaData?.type_of_ownership?.map((item, index) => {
                  const isChecked = watch("type_of_ownership")?.find(
                    (elem) => elem?.id == item?.id
                  );

                  return (
                    <FormControlLabel
                      key={index}
                      control={
                        <Checkbox
                          value={item?.id}
                          checked={isChecked?.id == item?.id ? true : false}
                          onChange={(e) => handleSelectCheckbox("type_of_ownership", e)}
                        />
                      }
                      label={item?.label}
                    />
                  )
                })}
              </div>

              {!adv_id && metaData?.type_of_registered_ownership?.length > 0 && (
                <>
                  <Typography className="font-semibold">Type of Registered Ownership</Typography>
                  <div className="mt-5">
                    <FormControlLabel
                      control={
                        <Checkbox
                          value={"All"}
                          onChange={(e) => handleSelectAll("type_of_registered_ownership", e)}
                        />
                      }
                      label={"Select All"}
                    />
                  </div>
                </>
              )}
              <div className="grid lg:grid-cols-4 md:grid-cols-3 gap-5 mt-5">
                {metaData?.type_of_registered_ownership?.map((item, index) => {
                  const isChecked = watch("type_of_registered_ownership")?.find(
                    (elem) => elem?.id == item?.id
                  );

                  return (
                    <FormControlLabel
                      key={index}
                      control={
                        <Checkbox
                          value={item?.id}
                          checked={isChecked?.id == item?.id ? true : false}
                          onChange={(e) => handleSelectCheckbox("type_of_registered_ownership", e)}
                        />
                      }
                      label={item?.label}
                    />
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {metaData?.gender?.length > 0 && (
          <div className="grid gap-4">
            <Typography className="font-semibold my-5">Select Gender</Typography>

            {metaData?.gender?.map((item, index) => {
              const isChecked = selectedGender?.find(
                (elem) => elem?.id == item?.id
              );

              return (
                <FormControlLabel
                  key={index}
                  control={
                    <Checkbox
                      value={item?.id}
                      checked={isChecked?.id == item?.id ? true : false}
                      onChange={(e) => handleGenderSelect(e)}
                    />
                  }
                  label={item?.label}
                />
              )
            })}
          </div>
        )}

        {metaData?.occupation?.length > 0 && (
          <div className="mt-10">
            {!vendor_ad_id && (
              <>
                <Typography className="font-semibold">Occupations</Typography>
                <div className="mt-5">
                  <FormControlLabel
                    control={
                      <Checkbox
                        value={"All"}
                        onChange={(e) => handleSelectAll("occupation", e)}
                      />
                    }
                    label={"Select All"}
                  />
                </div>
              </>
            )}

            <div className="mt-5">
              <TreeView
                aria-label="file system navigator"
                defaultCollapseIcon={<ExpandMoreIcon />}
                defaultExpandIcon={<ChevronRightIcon />}
                className="mt-5"
              >
                {metaData?.occupation?.map((item) => {
                  return (
                    <TreeItem
                      nodeId={item?.id?.toString()}
                      key={item?.id}
                      label={item?.label}
                    >
                      {item?.childrens?.map((elem) => {
                        const isChecked = watch("occupation")?.find(
                          (occ) => occ?.id == elem?.id
                        );

                        return (
                          <FormControlLabel
                            control={
                              <Checkbox
                                value={elem?.id}
                                checked={
                                  isChecked?.id == elem?.id ? true : false
                                }
                                onChange={(e) =>
                                  handleSelectCheckbox("occupation", e)
                                }
                              />
                            }
                            label={elem?.name}
                          />)
                      })}
                    </TreeItem>
                  )
                })}
              </TreeView>
            </div>
          </div>
        )}

        {metaData?.income_group?.length > 0 && (
          <div className="mt-10">
            {!vendor_ad_id && (
              <>
                <Typography className="font-semibold">Income Group</Typography>
                <div className="mt-5">
                  <FormControlLabel
                    control={
                      <Checkbox
                        value={"All"}
                        onChange={(e) => handleSelectAll("income_group", e)}
                      />
                    }
                    label={"Select All"}
                  />
                </div>
              </>
            )}

            <div className="mt-5 grid lg:grid-cols-2 gap-4 max-w-3xl">
              {metaData?.income_group?.map((item, index) => {
                const isChecked = watch("income_group")?.find(
                  (elem) => elem?.id == item?.id
                );

                return (
                  <FormControlLabel
                    key={index}
                    control={
                      <Checkbox
                        value={item?.id}
                        checked={isChecked?.id == item?.id ? true : false}
                        onChange={(e) => handleSelectCheckbox("income_group", e)}
                      />
                    }
                    label={item?.label}
                  />
                )
              })}
            </div>
          </div>
        )}

        {metaData?.religion?.length > 0 && (
          <div className="mt-10">
            {!vendor_ad_id && (
              <>
                <Typography className="font-semibold">Religion</Typography>
                <div className="mt-5">
                  <FormControlLabel
                    control={
                      <Checkbox
                        value={"All"}
                        onChange={(e) => handleSelectAll("religion", e)}
                      />
                    }
                    label={"Select All"}
                  />
                </div>
              </>
            )}

            <div className="mt-5 grid lg:grid-cols-2 gap-4 max-w-3xl">
              {metaData?.religion?.map((item, index) => {
                const isChecked = watch("religion")?.find(
                  (elem) => elem?.id == item?.id
                );

                return (
                  <FormControlLabel
                    key={index}
                    control={
                      <Checkbox
                        value={item?.id}
                        checked={isChecked?.id == item?.id ? true : false}
                        onChange={(e) => handleSelectCheckbox("religion", e)}
                      />
                    }
                    label={item?.label}
                  />
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-5 max-w-3xl">
          {metaData?.interests?.length > 0 && (
            <div className="mt-10">
              {!vendor_ad_id && (
                <>
                  <Typography className="font-semibold">Interests</Typography>
                  <div className="mt-5">
                    <FormControlLabel
                      control={
                        <Checkbox
                          value={"All"}
                          onChange={(e) => handleSelectAll("interest", e)}
                        />
                      }
                      label={"Select All"}
                    />
                  </div>
                </>
              )}

              <div className="mt-5 max-w-3xl">
                {metaData?.interests?.map((item, index) => {
                  const isChecked = watch("interest")?.find(
                    (elem) => elem?.id == item?.id
                  );

                  return (
                    <FormControlLabel
                      key={index}
                      control={
                        <Checkbox
                          value={item?.id}
                          checked={isChecked?.id == item?.id ? true : false}
                          onChange={(e) => handleSelectCheckbox("interest", e)}
                        />
                      }
                      label={item?.label}
                    />
                  )
                })}
              </div>
            </div>
          )}
        </div>

        <div className="grid gap-10 grid-cols-2">
          <Controller
            name="user_view_limit"
            defaultValue=""
            control={control}
            render={({ field: { onChange, value } }) => (
              <TextField
                className="mx-4 mt-8 mb-16"
                label="Limit Viewers"
                type="number"
                InputProps={{
                  inputProps: {
                    min: 0,
                    inputMode: 'numeric',
                  },
                  onKeyPress: handleKeyPress,
                }}
                onChange={(e) => {
                  onChange(e)
                  if (e.target.value) {
                    const user_budget = parseInt(e.target.value) * parseInt(watch("commission"))
                    setValue("user_budget", user_budget)
                  } else {
                    setValue("user_budget", watch("total_budget"))
                  }
                }}
                value={value}
                variant="outlined"
                error={errors?.user_view_limit?.message || ""}
                helperText={errors?.user_view_limit?.message || ""}
              />
            )}
          />

          <div>
            <Typography className="font-semibold mt-4">
              Limit Budget: {watch("user_budget")}
            </Typography>
          </div>
        </div>

        {watch("ad_type")?.id == 'Video' && (
          <div className="text-gray-800 mx-4">
            <Typography className="font-medium">
              Video Duration: {watch("video_duration")} seconds
            </Typography>
            <Typography className="font-medium mt-2">
              Rate: ₹{watch("video_duration") * watch("commission")} per view @ ₹{watch("commission")} per second.
            </Typography>
          </div>
        )}

        <Typography className="font-medium mt-4">
          Minimum Budget is ₹{watch("minimum_amount")}
        </Typography>
      </div>
    </React.Fragment>
  );
}

export default AdvertisementFilters;
