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
import React, { useEffect, useState } from "react";
import { Controller } from "react-hook-form";
import apiService from "src/app/services/apiService/apiService";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import { showMessage } from "app/store/fuse/messageSlice";

function AdvertisementFilters({
  control,
  errors,
  setValue,
  watch,
  selectedGender,
  setSelectedGender,
  vendor_ad_id
}) {
  const [openOptionsDrawer, setOpenOptionsDrawer] = useState(false);
  const [locationOptions, setLocationOptions] = useState([]);
  const [locationLoading, setLocationLoading] = useState(false);
  const [debounceTimeout, setDebounceTimeout] = useState(null);
  const [selectedLocation, setSelectedLocations] = useState(
    watch("selected_locations")
  );
  const [rangeValue, setRangeValue] = useState([0, 100]);
  const [genderOptions, setGenderOptions] = useState([])
  const [occupationOptions, setOccupationOptions] = useState([]);
  const [incomeGroupOptions, setIncomeGroupOptions] = useState([]);
  const [religionOptions, setReligionOptions] = useState([]);
  const [interestOptions, setInterestOptions] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [modalData, setModalData] = useState({ id: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [uncheckId, setUncheckId] = useState("");

  const getMetacategories = () => {
    apiService
      .getMetaCategory("gender")
      .then((res) => {
        if (res?.code == 200) {
          setGenderOptions(res?.data?.data[0]?.childrens);
        }
      })
      .catch((error) => console.log(error));

    apiService
      .getMetaCategory("occupation")
      .then((res) => {
        if (res?.code == 200) {
          setOccupationOptions(res?.data?.data);
        }
      })
      .catch((error) => console.log(error));

    apiService
      .getMetaCategory("income group")
      .then((res) => {
        if (res?.code == 200) {
          setIncomeGroupOptions(res?.data?.data);
        }
      })
      .catch((error) => console.log(error));

    apiService
      .getMetaCategory("religion")
      .then((res) => {
        if (res?.code == 200) {
          setReligionOptions(res?.data?.data);
        }
      })
      .catch((error) => console.log(error));

    apiService
      .getMetaCategory("Interests")
      .then((res) => {
        if (res?.code == 200) {
          setInterestOptions(res?.data?.data);
        }
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    getMetacategories();
  }, []);

  const handleRangeChange = (event, newValue) => {
    setRangeValue(newValue);
    setValue("min_age", newValue[0]);
    setValue("max_age", newValue[1]);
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
        occupationOptions?.map((item) => {
          item?.childrens?.map((elem) => {
            elem?.childrens?.map((node) =>
              temp.push({ id: node?.id?.toString(), isSelect: false })
            );
          });
        });
        setValue("occupation", temp);
      }
      if (type == "income_group") {
        const temp = [];
        incomeGroupOptions[0]?.childrens?.map((item) =>
          temp.push({ id: item?.id?.toString(), isSelect: false })
        );
        setValue("income_group", temp);
      }
      if (type == "religion") {
        const temp = [];
        religionOptions?.map((item) => {
          item?.childrens?.map((elem) =>
            temp.push({ id: elem?.id?.toString(), isSelect: false })
          );
        });
        setValue("religion", temp);
      }
      if (type == "interest") {
        const temp = [];
        interestOptions?.map((item) => {
          item?.childrens?.map((elem) =>
            temp.push({ id: elem?.id?.toString(), isSelect: false })
          );
        });
        setValue("interest", temp);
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
            <Button autoFocus onClick={() => setShowDeleteModal(false)}>
              No
            </Button>
            <Button
              disabled={loading ? true : false}
              onClick={handleDeleteFilters}
              autoFocus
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
              label="Budget"
              autoFocus
              type="number"
              variant="outlined"
              disabled
              error={errors?.total_budget || ""}
              helperText={errors?.total_budget?.message || ""}
            />
          )}
        />

        <div>
          <Typography className="font-semibold mt-4">
            Viewers: {watch("viewers")}
          </Typography>
        </div>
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
          <div className="font-semibold my-5">Select Age Range</div>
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
        </div>

        <div className="grid gap-4">
          <div className="font-semibold my-5">Select Gender</div>
          {genderOptions?.map((item, index) => {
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
                label={item?.name}
              />
            );
          })}
        </div>

        <div>
          <div className="font-semibold">Occupations</div>
          {!vendor_ad_id && occupationOptions?.length > 0 && (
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
          )}
          <div className="mt-5">
            <TreeView
              aria-label="file system navigator"
              defaultCollapseIcon={<ExpandMoreIcon />}
              defaultExpandIcon={<ChevronRightIcon />}
              className="mt-5"
            >
              {occupationOptions?.map((item) => {
                return (
                  <TreeItem
                    nodeId={item?.id?.toString()}
                    key={item?.id}
                    label={item?.name}
                    sx={{ marginTop: "10px", fontSize: "20px" }}
                  >
                    {item?.childrens?.map((elem) => {
                      return (
                        <TreeItem
                          nodeId={elem?.id?.toString()}
                          key={elem?.id}
                          label={elem?.name}
                          sx={{ marginTop: "10px", fontSize: "20px" }}
                        >
                          {elem?.childrens?.map((node) => {
                            const isChecked = watch("occupation")?.find(
                              (occ) => occ?.id == node?.id
                            );

                            return (
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    value={node?.id}
                                    checked={
                                      isChecked?.id == node?.id ? true : false
                                    }
                                    onChange={(e) =>
                                      handleSelectCheckbox("occupation", e)
                                    }
                                  />
                                }
                                label={node?.name}
                              />
                            );
                          })}
                        </TreeItem>
                      );
                    })}
                  </TreeItem>
                );
              })}
            </TreeView>
          </div>
        </div>

        <div className="mt-10">
          <div className="font-semibold">Income Group</div>
          {!vendor_ad_id && incomeGroupOptions?.length > 0 && (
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
          )}
          <div className="mt-5 grid lg:grid-cols-2 gap-4 max-w-3xl">
            {incomeGroupOptions[0]?.childrens?.map((item, index) => {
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
                  label={item?.name}
                />
              );
            })}
          </div>
        </div>

        <div className="mt-10">
          <div className="font-semibold">Religion</div>
          {!vendor_ad_id && religionOptions[0]?.childrens?.length > 0 && (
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
          )}
          <div className="mt-5 grid lg:grid-cols-2 gap-4 max-w-3xl">
            {religionOptions[0]?.childrens?.map((item, index) => {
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
                  label={item?.name}
                />
              );
            })}
          </div>
        </div>

        <div className="mt-10">
          <div className="font-semibold">Interest</div>
          {!vendor_ad_id && interestOptions?.length > 0 && (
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
          )}
          <div className="mt-5 grid gap-4">
            <TreeView
              aria-label="file system navigator"
              defaultCollapseIcon={<ExpandMoreIcon />}
              defaultExpandIcon={<ChevronRightIcon />}
              className="mt-5"
            >
              {interestOptions?.map((item) => {
                return (
                  <TreeItem
                    nodeId={item?.id?.toString()}
                    key={item?.id}
                    label={item?.name}
                    sx={{ marginTop: "10px", fontSize: "20px" }}
                  >
                    {item?.childrens?.map((elem, index) => {
                      const isChecked = watch("interest")?.find(
                        (inter) => inter?.id == elem?.id
                      );

                      return (
                        <FormControlLabel
                          key={index}
                          control={
                            <Checkbox
                              value={elem?.id}
                              checked={isChecked?.id == elem?.id ? true : false}
                              onChange={(e) =>
                                handleSelectCheckbox("interest", e)
                              }
                            />
                          }
                          label={elem?.name}
                        />
                      );
                    })}
                  </TreeItem>
                );
              })}
            </TreeView>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}

export default AdvertisementFilters;
