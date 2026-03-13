import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import {
  Autocomplete,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  CircularProgress,
  FormControlLabel,
  FormGroup,
  Slider,
  SvgIcon,
  TextField,
  Typography,
} from "@mui/material";
import { darken, lighten, styled } from "@mui/system";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import React, { useState } from "react";
import { Controller } from "react-hook-form";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import apiService from "src/app/services/apiService/apiService";

const GroupHeader = styled("div")(({ theme }) => ({
  position: "sticky",
  top: "-8px",
  padding: "4px 10px",
  color: theme.palette.primary.main,
  backgroundColor:
    theme.palette.mode === "light"
      ? lighten(theme.palette.primary.light, 0.85)
      : darken(theme.palette.primary.main, 0.8),
}));

const GroupItems = styled("ul")({
  padding: 0,
});

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};
const MySVGComponent = ({ onclick }) => {
  return (
    <SvgIcon
      className="customClose bg-gray-400 pl-5 cursor-pointer pt-5 rounded-full"
      viewBox="0 0 11 11"
      onClick={onclick}
    >
      <svg
        className="MuiSvgIcon-root MuiChip-deleteIcon "
        width="8"
        height="8"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M8.82831 8.82837L3.17145 3.17151" stroke="#808080"></path>
        <path d="M3.17145 8.82837L8.8283 3.17152" stroke="#808080"></path>
      </svg>
    </SvgIcon>
  );
};

function AdvertisementFilters({
  t,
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
  const { user, userConfig } = store.getState();
  const [openOptionsDrawer, setOpenOptionsDrawer] = useState(false);
  const [locationOptions, setLocationOptions] = useState([]);
  const [locationLoading, setLocationLoading] = useState(false);
  const [debounceTimeout, setDebounceTimeout] = useState(null);
  const [selectedLocation, setSelectedLocations] = useState(
    watch("selected_locations"),
  );
  const [rangeValue, setRangeValue] = useState([0, 100]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [modalData, setModalData] = useState({ id: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [uncheckId, setUncheckId] = useState("");
  const [clearAgeFilter, setClearAgeFilter] = useState(false);
  const [digitalScreensOptions, setDigitalScreensOptions] = useState([]);
  const [selectedScreens, setSelectedScreens] = useState(
    watch("selected_screens"),
  );

  const handleRangeChange = (event, newValue) => {
    if (debounceTimeout) {
      clearTimeout(debounceTimeout);
    }
    setDebounceTimeout(
      setTimeout(() => {
        if (type == "min") {
          setValue("min_age", newValue);
        } else {
          setValue("max_age", newValue);
        }
      }, 1000),
    );
  };

  const fetchLocations = (query) => {
    const isDigitalScreen =
      watch("advertisement_screen")?.id === "DigitalScreen";

    setLocationLoading(true);
    apiService
      .getLocations(query, isDigitalScreen ? "digital_screen" : "")
      .then((res) => {
        if (res?.data?.code === 200) {
          const temp = [];
          res?.data?.data?.map((item) => {
            let concatenatedString = "";
            for (const key in item) {
              if (key !== "id" && item[key] !== null && key != "full_address") {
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

  const handleSearchLocation = (event, searchValue) => {
    if (event?.target?.value === searchValue) {
      if (debounceTimeout) {
        clearTimeout(debounceTimeout);
      }
      setDebounceTimeout(
        setTimeout(() => {
          fetchLocations(searchValue);
        }, 1000),
      );
    }
  };

  const handleSelectLocation = (value) => {
    if (value) {
      const temp = [...selectedLocation];
      temp.push(value);
      setSelectedLocations(temp);
      setValue("selected_locations", temp);
      getDigitalScreensByAddressId(temp);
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
              (item) => item?.label !== e.target.value,
            );
            setSelectedLocations(updated);
            if (updated.length === 0) {
              fetchLocations("");
            }
            setValue("selected_locations", updated);
            getDigitalScreensByAddressId(updated);
          }
        })
        .catch((error) => console.log(error));
    } else {
      const updated = selectedLocation?.filter(
        (item) => item?.label !== e.target.value,
      );
      if (updated.length === 0) {
        fetchLocations("");
      }
      setSelectedLocations(updated);
      setValue("selected_locations", updated);
      getDigitalScreensByAddressId(updated);
    }
  };

  const handleSelectCheckbox = (type, e) => {
    const value = e.target.value;
    const checked = e.target.checked;
    const parent = metaData?.occupation.find((el) => el.id === Number(value));
    setUncheckId(value);
    if (checked) {
      const temp = [...watch(type)];
      if (parent?.childrens?.length > 0) {
        parent?.childrens?.map((item, index) => {
          temp.push({
            id: item.id?.toString(),
            label: item.name,
            isSelected: false,
          });
        });
      }
      temp.push({
        id: value?.toString(),
        label: e.target.name,
        isSelected: false,
      });
      setValue(type, temp);
    } else {
      const isSelected = watch(type)?.find((item) => item?.id == value);
      if (isSelected?.primary_key) {
        setModalData({
          id: isSelected?.primary_key,
          label: isSelected.name,
          type: type == "income_group" ? "income-group" : type,
        });
        setShowDeleteModal(true);
      } else {
        const updated = watch(type)?.filter(
          (item) => item?.id != e.target.value,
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
    if (event.key === "-" || event.key === "e" || event.key === "E") {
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
              (item) => item?.id != uncheckId,
            );
            setSelectedGender(updated);
          } else {
            const updated = watch(modalData?.type)?.filter(
              (item) => item?.id != uncheckId,
            );
            setValue(modalData?.type, updated);
          }

          setShowDeleteModal(false);
          store.dispatch(
            showMessage({ message: res?.message, variant: "success" }),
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
            temp.push({
              id: elem?.id?.toString(),
              label: item?.label,
              isSelect: false,
            });
          });
        });
        setValue("occupation", temp);
      }
      if (type == "income_group") {
        const temp = [];
        metaData?.income_group?.map((item) =>
          temp.push({
            id: item?.id?.toString(),
            label: item?.label,
            isSelect: false,
          }),
        );
        setValue("income_group", temp);
      }
      if (type == "religion") {
        const temp = [];
        metaData?.religion?.map((item) => {
          temp.push({
            id: item?.id?.toString(),
            label: item?.label,
            isSelect: false,
          });
        });
        setValue("religion", temp);
      }
      if (type == "interest") {
        const temp = [];
        metaData?.interests?.map((item) => {
          temp.push({
            id: item?.id?.toString(),
            label: item?.label,
            isSelect: false,
          });
        });
        setValue("interest", temp);
      }
      if (type == "business_nature") {
        const temp = [];
        metaData?.business_nature?.map((item) => {
          temp.push({
            id: item?.id?.toString(),
            label: item?.label,
            isSelect: false,
          });
        });
        setValue("business_nature", temp);
      }
      if (type == "business_category") {
        const temp = [];
        metaData?.business_category?.map((item) => {
          temp.push({
            id: item?.id?.toString(),
            label: item?.label,
            isSelect: false,
          });
        });
        setValue("business_category", temp);
      }
      if (type == "business_work_category") {
        const temp = [];
        metaData?.business_work_category?.map((item) => {
          temp.push({
            id: item?.id?.toString(),
            label: item?.label,
            isSelect: false,
          });
        });
        setValue("business_work_category", temp);
      }
      if (type == "type_of_ownership") {
        const temp = [];
        metaData?.type_of_ownership?.map((item) => {
          temp.push({
            id: item?.id?.toString(),
            label: item?.label,
            isSelect: false,
          });
        });
        setValue("type_of_ownership", temp);
      }
      if (type == "type_of_registered_ownership") {
        const temp = [];
        metaData?.type_of_registered_ownership?.map((item) => {
          temp.push({
            id: item?.id?.toString(),
            label: item?.label,
            isSelect: false,
          });
        });
        setValue("type_of_registered_ownership", temp);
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

  function handleReduceViewersChange(inputValue) {
    if (inputValue > watch("viewers")) {
      setValue("user_view_limit", watch("viewers"));
    }
  }

  const getDigitalScreensByAddressId = async (addresses) => {
    if (addresses?.length) {
      let query = "";
      addresses?.forEach((v, idx) => {
        query += `address_ids[${idx}]=${v?.id}&`;
      });

      try {
        const response = await apiService.getDigitalScreensByAddressId(query);
        if (response?.code === 200) {
          const temp = [];

          for (const item of response?.data) {
            temp.push({
              id: item?.id,
              label: `${item?.digital_partner?.name} - ${item?.id}`,
            });
          }

          setDigitalScreensOptions(temp);
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      setDigitalScreensOptions([]);
    }
  };

  const handleSelectDigitalScreen = (item) => {
    if (item) {
      const temp = [...selectedScreens];
      temp.push(item);
      setSelectedScreens(temp);
      setValue("selected_screens", temp);
    }
  };

  const handleUncheckDigitalScreen = async (checked, index) => {
    if (!checked) {
      const find = selectedScreens?.find((_, key) => key === index);
      if (find?.primary_key) {
        try {
          const response = await apiService.deleteDigitalAdScreen(
            find?.primary_key,
          );
          if (response?.code === 200) {
            const updated = selectedScreens?.filter((_, idx) => idx !== index);
            setSelectedScreens(updated);
            setValue("selected_screens", updated);
          }
        } catch (error) {
          console.log(error);
        }
      } else {
        const updated = selectedScreens?.filter((_, idx) => idx !== index);
        setSelectedScreens(updated);
        setValue("selected_screens", updated);
      }
    }
  };

  return (
    <React.Fragment>
      <CommonActionModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title={t("DELETECONFIRMATION")}
        content={t("DELETECONFIRMATIONFILE")}
        actions={
          <>
            <Button onClick={() => setShowDeleteModal(false)}>{t("NO")}</Button>
            <Button
              disabled={loading ? true : false}
              onClick={handleDeleteFilters}
            >
              {t("YES")}
            </Button>
          </>
        }
      />

      <div className="py-20 ">
        <div>
          <div className="text-18 text-gray-400 font-600">
            <FilterAltIcon className="text-gray-400" /> {t("FILTERS")}
          </div>
          <div className="text-gray-800 text-sm mt-4">{t("FILTERNOTE")}</div>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 gap-16">
          <Card className="">
            <CardContent>
              <div className="mt-10">
                <Typography className="font-600 text-18 my-5">
                  {t("SELECTLOCATION")}
                </Typography>
                <Autocomplete
                  className="mt-4"
                  open={openOptionsDrawer}
                  onOpen={() => setOpenOptionsDrawer(true)}
                  onClose={() => setOpenOptionsDrawer(false)}
                  options={locationOptions}
                  loading={locationLoading}
                  disablePortal={true}
                  getOptionLabel={(option) => option?.label}
                  onInputChange={(event, value) =>
                    handleSearchLocation(event, value)
                  }
                  onChange={(event, value) => handleSelectLocation(value)}
                  filterOptions={(option) => option}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={t("SELECTLOCATION")}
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
                {selectedLocation?.length > 0 && (
                  <div className="mt-24 pb-4 ">
                    <FormGroup className="grid sm:grid-cols-3 gap-10 max-h-[15rem] overflow-y-scroll px-16">
                      {selectedLocation?.map((item, index) => {
                        return (
                          <FormControlLabel
                            key={index}
                            control={
                              <Checkbox
                                defaultChecked
                                value={item?.label}
                                onChange={(e) =>
                                  handleUncheckLocation(e, item?.values)
                                }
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
            </CardContent>
          </Card>

          {watch("advertisement_screen")?.id === "DigitalScreen" && (
            <>
              <Card>
                <CardContent>
                  <div className="mt-10">
                    <div className="flex items-center justify-between">
                      <Typography className="font-600 text-18 my-5">
                        Select Digital Screens
                      </Typography>
                    </div>
                    <Autocomplete
                      disablePortal
                      options={digitalScreensOptions}
                      onChange={(e, val) => handleSelectDigitalScreen(val)}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Digital Screens"
                          error={errors?.selected_screens?.message || ""}
                          helperText={errors?.selected_screens?.message || ""}
                        />
                      )}
                    />

                    {selectedScreens?.length > 0 && (
                      <div className="mt-24 pb-4 ">
                        <FormGroup className="grid sm:grid-cols-3 gap-10 max-h-[15rem] overflow-y-scroll px-16">
                          {selectedScreens?.map((item, index) => {
                            return (
                              <FormControlLabel
                                key={index}
                                control={
                                  <Checkbox
                                    defaultChecked
                                    checked={true}
                                    value={item?.label}
                                    onChange={(ev) =>
                                      handleUncheckDigitalScreen(
                                        ev.target.checked,
                                        index,
                                      )
                                    }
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
                </CardContent>
              </Card>

              {watch("ad_type")?.id === "Banner" && (
                <Card>
                  <CardContent>
                    <div className="mt-10">
                      <div className="flex items-center justify-between">
                        <Typography className="font-600 text-18 my-5">
                          Enter Digital Screens Banner Duration
                        </Typography>
                        <Typography className="font-400 text-gray-700 text-12 my-5">
                          Banner Duration should be between{" "}
                          {userConfig?.data?.DIGITAL_BANNER_MIN_DURATION || 0}{" "}
                          to{" "}
                          {userConfig?.data?.DIGITAL_BANNER_MAX_DURATION || 0}{" "}
                          seconds.
                        </Typography>
                      </div>
                      <Controller
                        control={control}
                        name="digital_ad_duration"
                        render={({ field }) => (
                          <TextField
                            fullWidth
                            {...field}
                            type="number"
                            label="Banner Duration (In Seconds)"
                            onChange={(ev) => {
                              // Just update form state while typing
                              field.onChange(ev);
                            }}
                            onBlur={(ev) => {
                              const value = Number(ev.target.value);
                              const min = Number(
                                userConfig?.data?.DIGITAL_BANNER_MIN_DURATION,
                              );
                              const max = Number(
                                userConfig?.data?.DIGITAL_BANNER_MAX_DURATION,
                              );

                              if (value < min) {
                                setValue("digital_ad_duration", min);
                              } else if (value > max) {
                                setValue("digital_ad_duration", max);
                              }
                            }}
                            error={errors?.digital_ad_duration?.message || ""}
                            helperText={
                              errors?.digital_ad_duration?.message || ""
                            }
                          />
                        )}
                      />
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          )}

          {watch("advertisement_screen")?.id === "InApp" && (
            <Card>
              <CardContent>
                <div className="mt-10">
                  <div className="flex justify-between ">
                    <Typography className="font-600 text-18 my-5">
                      {t("SELECTAGERANGE")}
                    </Typography>
                  </div>
                  <div className="my-4 flex px-28 justify-between">
                    <Typography>
                      <span className="font-600 text-md">
                        {" "}
                        {t("MINIMUMAGE")} :
                      </span>{" "}
                      {rangeValue[0]}{" "}
                    </Typography>
                    <Typography className="mt-3">
                      <span className="font-600 text-md">
                        {" "}
                        {t("MAXIMUMAGE")} :
                      </span>{" "}
                      {rangeValue[1]}{" "}
                    </Typography>
                  </div>
                  <div className="flex py-16 px-32 justify-between">
                    <Controller
                      name="min_age"
                      control={control}
                      defaultValue=""
                      render={({ field }) => (
                        <TextField
                          {...field}
                          type="number"
                          label={t("MINIMUMAGE")}
                          onChange={(e) => {
                            field.onChange(e);
                            handleRangeChange(
                              "min",
                              e.target.value < 0 ? 0 : e.target.value,
                            );
                          }}
                        />
                      )}
                    />
                    <Controller
                      name="max_age"
                      control={control}
                      defaultValue=""
                      render={({ field }) => (
                        <TextField
                          {...field}
                          type="number"
                          label={t("MAXIMUMAGE")}
                          onChange={(e) => {
                            field.onChange(e);
                            handleRangeChange(
                              "max",
                              e.target.value > 100 ? 100 : e.target.value,
                            );
                          }}
                        />
                      )}
                    />
                  </div>
                  <div className="flex justify-end">
                    {clearAgeFilter && (
                      <Button
                        variant="contained"
                        className="primary-color"
                        onClick={() => {
                          setRangeValue([0, 100]);
                          setValue("min_age", 0);
                          setValue("max_age", 100);
                          setClearAgeFilter(false);
                        }}
                      >
                        {t("RESET")}
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {watch("advertisement_screen")?.id === "InApp" && (
          <div className="grid gap-10 mt-20">
            <Card>
              <CardContent>
                <div className="grid gap-4 mt-10">
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={Boolean(isPartnerFilters)}
                        onChange={(e) =>
                          setIsPartnerFilters(e?.target?.checked)
                        }
                      />
                    }
                    label={
                      <Typography className="font-600 text-lg">
                        {t("ENABLEBUSINESSFILTER")}
                      </Typography>
                    }
                  />
                  {isPartnerFilters && (
                    <div className="grid sm:grid-cols-2 gap-10">
                      {/* Ownership */}
                      <div>
                        {metaData?.type_of_ownership?.length > 0 && (
                          <>
                            <div className="mt-5">
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    value={"All"}
                                    onChange={(e) =>
                                      handleSelectAll("type_of_ownership", e)
                                    }
                                  />
                                }
                                label={t("SELECTALL")}
                              />
                              {!vendor_ad_id &&
                                watch("type_of_ownership")?.length > 0 && (
                                  <Button
                                    size="small"
                                    color="secondary"
                                    variant="contained"
                                    onClick={() =>
                                      setValue("type_of_ownership", [])
                                    }
                                  >
                                    {t("RESET")}
                                  </Button>
                                )}
                            </div>
                          </>
                        )}
                        <div className="grid gap-5 mt-5">
                          <Autocomplete
                            multiple
                            limitTags={2}
                            id="checkboxes-tags-demo"
                            options={metaData?.type_of_ownership}
                            disableCloseOnSelect
                            value={watch("type_of_ownership")}
                            disablePortal={true}
                            getOptionLabel={(option) => option.label}
                            renderOption={(props, option, { selected }) => (
                              <li {...props}>
                                <Checkbox
                                  icon={icon}
                                  checkedIcon={checkedIcon}
                                  style={{ marginRight: 8 }}
                                  checked={watch("type_of_ownership")?.find(
                                    (elem) => elem?.id == option?.id,
                                  )}
                                  name={option.label}
                                  value={option?.id}
                                  onChange={(e) =>
                                    handleSelectCheckbox("type_of_ownership", e)
                                  }
                                />
                                {option.label}
                              </li>
                            )}
                            renderTags={(value, getTagProps) => (
                              <div className="max-h-[10rem] overflow-y-scroll">
                                {value.map((option, index) => (
                                  <Chip
                                    variant="filled"
                                    label={option.label}
                                    deleteIcon={
                                      <MySVGComponent
                                        onclick={() =>
                                          handleSelectCheckbox(
                                            "type_of_ownership",
                                            {
                                              target: {
                                                value: option.id,
                                                checked: false,
                                              },
                                            },
                                          )
                                        }
                                      />
                                    }
                                    {...getTagProps({ index })}
                                  />
                                ))}
                              </div>
                            )}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label={t("TYPEOFREGISTRATION")}
                                placeholder="Search"
                              />
                            )}
                          />
                        </div>
                      </div>

                      {/* Ownership */}
                      <div>
                        {metaData?.type_of_registered_ownership?.length > 0 && (
                          <>
                            <div className="mt-5 flex gap-10">
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    value={"All"}
                                    onChange={(e) =>
                                      handleSelectAll(
                                        "type_of_registered_ownership",
                                        e,
                                      )
                                    }
                                  />
                                }
                                label={t("SELECTALL")}
                              />
                              {!vendor_ad_id &&
                                watch("type_of_ownership")?.length > 0 && (
                                  <Button
                                    size="small"
                                    color="secondary"
                                    variant="contained"
                                    onClick={() =>
                                      setValue("type_of_ownership", [])
                                    }
                                  >
                                    {t("RESET")}
                                  </Button>
                                )}
                            </div>
                          </>
                        )}
                        <div className=" gap-5 mt-5">
                          <Autocomplete
                            multiple
                            limitTags={2}
                            id="checkboxes-tags-demo"
                            options={metaData?.type_of_registered_ownership}
                            disableCloseOnSelect
                            value={watch("type_of_registered_ownership")}
                            disablePortal={true}
                            getOptionLabel={(option) => option.label}
                            renderOption={(props, option, { selected }) => (
                              <li {...props}>
                                <Checkbox
                                  icon={icon}
                                  checkedIcon={checkedIcon}
                                  style={{ marginRight: 8 }}
                                  checked={watch(
                                    "type_of_registered_ownership",
                                  )?.find((elem) => elem?.id == option?.id)}
                                  name={option.label}
                                  value={option?.id}
                                  onChange={(e) =>
                                    handleSelectCheckbox(
                                      "type_of_registered_ownership",
                                      e,
                                    )
                                  }
                                />
                                {option.label}
                              </li>
                            )}
                            renderTags={(value, getTagProps) => (
                              <div className="max-h-[10rem] overflow-y-scroll">
                                {value.map((option, index) => (
                                  <Chip
                                    variant="filled"
                                    label={option.label}
                                    deleteIcon={
                                      <MySVGComponent
                                        onclick={() =>
                                          handleSelectCheckbox(
                                            "type_of_registered_ownership",
                                            {
                                              target: {
                                                value: option.id,
                                                checked: false,
                                              },
                                            },
                                          )
                                        }
                                      />
                                    }
                                    {...getTagProps({ index })}
                                  />
                                ))}
                              </div>
                            )}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label={t("REGISTEREDOWNERSHIP")}
                                placeholder="Search"
                              />
                            )}
                          />
                        </div>
                      </div>

                      {/* Nature of business */}
                      <div>
                        {!vendor_ad_id &&
                          metaData?.business_nature?.length > 0 && (
                            <>
                              <div className="mt-5 flex gap-10">
                                <FormControlLabel
                                  control={
                                    <Checkbox
                                      value={"All"}
                                      onChange={(e) =>
                                        handleSelectAll("business_nature", e)
                                      }
                                    />
                                  }
                                  label={t("SELECTALL")}
                                />
                                {!vendor_ad_id &&
                                  watch("type_of_ownership")?.length > 0 && (
                                    <Button
                                      size="small"
                                      color="secondary"
                                      variant="contained"
                                      onClick={() =>
                                        setValue("type_of_ownership", [])
                                      }
                                    >
                                      {t("RESET")}
                                    </Button>
                                  )}
                              </div>
                            </>
                          )}
                        <div className="mt-5">
                          <Autocomplete
                            multiple
                            limitTags={2}
                            id="checkboxes-tags-demo"
                            options={metaData?.business_nature}
                            disableCloseOnSelect
                            value={watch("business_nature")}
                            disablePortal={true}
                            getOptionLabel={(option) => option.label}
                            renderOption={(props, option, { selected }) => (
                              <li {...props}>
                                <Checkbox
                                  icon={icon}
                                  checkedIcon={checkedIcon}
                                  style={{ marginRight: 8 }}
                                  checked={watch("business_nature")?.find(
                                    (elem) => elem?.id == option?.id,
                                  )}
                                  name={option.label}
                                  value={option?.id}
                                  onChange={(e) =>
                                    handleSelectCheckbox("business_nature", e)
                                  }
                                />
                                {option.label}
                              </li>
                            )}
                            renderTags={(value, getTagProps) => (
                              <div className="max-h-[10rem] overflow-y-scroll">
                                {value.map((option, index) => (
                                  <Chip
                                    variant="filled"
                                    label={option.label}
                                    deleteIcon={
                                      <MySVGComponent
                                        onclick={() =>
                                          handleSelectCheckbox(
                                            "business_nature",
                                            {
                                              target: {
                                                value: option.id,
                                                checked: false,
                                              },
                                            },
                                          )
                                        }
                                      />
                                    }
                                    {...getTagProps({ index })}
                                  />
                                ))}
                              </div>
                            )}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label={t("BUSINESSNATURE")}
                                placeholder="Search"
                              />
                            )}
                          />
                        </div>
                      </div>

                      {/* business Category */}
                      <div>
                        {!vendor_ad_id &&
                          metaData?.business_category?.length > 0 && (
                            <>
                              <div className="mt-5">
                                <FormControlLabel
                                  control={
                                    <Checkbox
                                      value={"All"}
                                      onChange={(e) =>
                                        handleSelectAll("business_category", e)
                                      }
                                    />
                                  }
                                  label={t("SELECTALL")}
                                />
                                {!vendor_ad_id &&
                                  watch("business_category")?.length > 0 && (
                                    <Button
                                      size="small"
                                      color="secondary"
                                      variant="contained"
                                      onClick={() =>
                                        setValue("business_category", [])
                                      }
                                    >
                                      {t("RESET")}
                                    </Button>
                                  )}
                              </div>
                            </>
                          )}
                        <div className="mt-5">
                          <Autocomplete
                            multiple
                            limitTags={2}
                            id="checkboxes-tags-demo"
                            options={metaData?.business_category}
                            disableCloseOnSelect
                            value={watch("business_category")}
                            disablePortal={true}
                            getOptionLabel={(option) => option.label}
                            renderOption={(props, option, { selected }) => (
                              <li {...props}>
                                <Checkbox
                                  icon={icon}
                                  checkedIcon={checkedIcon}
                                  style={{ marginRight: 8 }}
                                  checked={watch("business_category")?.find(
                                    (elem) => elem?.id == option?.id,
                                  )}
                                  name={option.label}
                                  value={option?.id}
                                  onChange={(e) =>
                                    handleSelectCheckbox("business_category", e)
                                  }
                                />
                                {option.label}
                              </li>
                            )}
                            renderTags={(value, getTagProps) => (
                              <div className="max-h-[10rem] overflow-y-scroll">
                                {value.map((option, index) => (
                                  <Chip
                                    variant="filled"
                                    label={option.label}
                                    deleteIcon={
                                      <MySVGComponent
                                        onclick={() =>
                                          handleSelectCheckbox(
                                            "business_category",
                                            {
                                              target: {
                                                value: option.id,
                                                checked: false,
                                              },
                                            },
                                          )
                                        }
                                      />
                                    }
                                    {...getTagProps({ index })}
                                  />
                                ))}
                              </div>
                            )}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label={t("BUSINESSCATEGORY")}
                                placeholder="Search"
                              />
                            )}
                          />
                        </div>
                      </div>

                      {/* work Category */}
                      <div>
                        {!vendor_ad_id &&
                          metaData?.business_work_category?.length > 0 && (
                            <>
                              <div className="mt-5">
                                <FormControlLabel
                                  control={
                                    <Checkbox
                                      value={"All"}
                                      onChange={(e) =>
                                        handleSelectAll(
                                          "business_work_category",
                                          e,
                                        )
                                      }
                                    />
                                  }
                                  label={t("SELECTALL")}
                                />
                                {!vendor_ad_id &&
                                  watch("business_work_category")?.length >
                                    0 && (
                                    <Button
                                      size="small"
                                      color="secondary"
                                      variant="contained"
                                      onClick={() =>
                                        setValue("business_work_category", [])
                                      }
                                    >
                                      {t("RESET")}
                                    </Button>
                                  )}
                              </div>
                            </>
                          )}
                        <div className="mt-5">
                          <Autocomplete
                            multiple
                            limitTags={2}
                            id="checkboxes-tags-demo"
                            options={metaData?.business_work_category}
                            disableCloseOnSelect
                            value={watch("business_work_category")}
                            disablePortal={true}
                            getOptionLabel={(option) => option.label}
                            renderOption={(props, option, { selected }) => (
                              <li {...props}>
                                <Checkbox
                                  icon={icon}
                                  checkedIcon={checkedIcon}
                                  style={{ marginRight: 8 }}
                                  checked={watch(
                                    "business_work_category",
                                  )?.find((elem) => elem?.id == option?.id)}
                                  name={option.label}
                                  value={option?.id}
                                  onChange={(e) =>
                                    handleSelectCheckbox(
                                      "business_work_category",
                                      e,
                                    )
                                  }
                                />
                                {option.label}
                              </li>
                            )}
                            renderTags={(value, getTagProps) => (
                              <div className="max-h-[10rem] overflow-y-scroll">
                                {value.map((option, index) => (
                                  <Chip
                                    variant="filled"
                                    label={option.label}
                                    deleteIcon={
                                      <MySVGComponent
                                        onclick={() =>
                                          handleSelectCheckbox(
                                            "business_work_category",
                                            {
                                              target: {
                                                value: option.id,
                                                checked: false,
                                              },
                                            },
                                          )
                                        }
                                      />
                                    }
                                    {...getTagProps({ index })}
                                  />
                                ))}
                              </div>
                            )}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label={t("BUSINESSWORKCATEGORY")}
                                placeholder="Search"
                              />
                            )}
                          />
                        </div>
                      </div>

                      {/* Monthly Turnover */}
                      <div>
                        {metaData?.income_group?.length > 0 && (
                          <div className="mt-10">
                            {!vendor_ad_id && (
                              <>
                                <div className="mt-5 flex gap-10">
                                  <FormControlLabel
                                    control={
                                      <Checkbox
                                        value={"All"}
                                        onChange={(e) =>
                                          handleSelectAll("income_group", e)
                                        }
                                      />
                                    }
                                    label={t("SELECTALL")}
                                  />
                                  {!vendor_ad_id &&
                                    watch("income_group")?.length > 0 && (
                                      <Button
                                        size="small"
                                        color="secondary"
                                        variant="contained"
                                        onClick={() =>
                                          setValue("income_group", [])
                                        }
                                      >
                                        Reset
                                      </Button>
                                    )}
                                </div>
                              </>
                            )}

                            <div className="mt-5 ">
                              <Autocomplete
                                multiple
                                limitTags={2}
                                id="checkboxes-tags-demo"
                                options={metaData?.income_group}
                                disableCloseOnSelect
                                value={watch("income_group")}
                                disablePortal={true}
                                getOptionLabel={(option) => option.label}
                                renderOption={(props, option, { selected }) => (
                                  <li {...props}>
                                    <Checkbox
                                      icon={icon}
                                      checkedIcon={checkedIcon}
                                      style={{ marginRight: 8 }}
                                      checked={watch("income_group")?.find(
                                        (elem) => elem?.id == option?.id,
                                      )}
                                      name={option.label}
                                      value={option?.id}
                                      onChange={(e) =>
                                        handleSelectCheckbox("income_group", e)
                                      }
                                    />
                                    {option.label}
                                  </li>
                                )}
                                renderTags={(value, getTagProps) => (
                                  <div className="max-h-[10rem] overflow-y-scroll">
                                    {value.map((option, index) => (
                                      <Chip
                                        variant="filled"
                                        label={option.label}
                                        deleteIcon={
                                          <MySVGComponent
                                            onclick={() =>
                                              handleSelectCheckbox(
                                                "income_group",
                                                {
                                                  target: {
                                                    value: option.id,
                                                    checked: false,
                                                  },
                                                },
                                              )
                                            }
                                          />
                                        }
                                        {...getTagProps({ index })}
                                      />
                                    ))}
                                  </div>
                                )}
                                renderInput={(params) => (
                                  <TextField
                                    {...params}
                                    label={t("MONTHLYTURNOVER")}
                                    placeholder="Search"
                                  />
                                )}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="mt-20 ">
              <CardContent>
                <div className="grid grid-cols-1">
                  {metaData?.gender?.length > 0 && (
                    <div className="grid gap-4">
                      <Typography className="font-600 text-lg my-5">
                        {t("SELECTGENDER")}
                      </Typography>
                      <div className="grid sm:grid-cols-4 grid-cols-2">
                        {metaData?.gender?.map((item, index) => {
                          const isChecked = selectedGender?.find(
                            (elem) => elem?.id == item?.id,
                          );

                          return (
                            <FormControlLabel
                              key={index}
                              control={
                                <Checkbox
                                  value={item?.id}
                                  checked={
                                    isChecked?.id == item?.id ? true : false
                                  }
                                  onChange={(e) => handleGenderSelect(e)}
                                />
                              }
                              label={item?.label}
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}
                  <div className="grid sm:grid-cols-3 gap-24 my-8 grid-cols-1">
                    {metaData?.occupation?.length > 0 && (
                      <div className="mt-10">
                        {!vendor_ad_id && (
                          <>
                            <Typography className="font-600 text-lg">
                              Occupations
                            </Typography>
                            <div className="mt-5">
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    value={"All"}
                                    onChange={(e) =>
                                      handleSelectAll("occupation", e)
                                    }
                                  />
                                }
                                label={t("SELECTALL")}
                              />
                              {!vendor_ad_id &&
                                watch("occupation")?.length > 0 && (
                                  <Button
                                    size="small"
                                    color="secondary"
                                    variant="contained"
                                    onClick={() => setValue("occupation", [])}
                                  >
                                    {t("RESET")}
                                  </Button>
                                )}
                            </div>
                          </>
                        )}

                        <div className="mt-5">
                          <Autocomplete
                            multiple
                            limitTags={2}
                            id="checkboxes-tags-demo"
                            options={metaData?.occupation}
                            disableCloseOnSelect
                            value={watch("occupation")}
                            disablePortal={true}
                            getOptionLabel={(option) => option.label}
                            renderOption={(props, option, { selected }) => (
                              <>
                                <li {...props}>
                                  <Checkbox
                                    icon={icon}
                                    checkedIcon={checkedIcon}
                                    style={{ marginRight: 8 }}
                                    checked={watch("occupation")?.find(
                                      (elem) => elem?.id == option?.id,
                                    )}
                                    name={option.label}
                                    value={option?.id}
                                    onChange={(e) =>
                                      handleSelectCheckbox("occupation", e)
                                    }
                                  />
                                  {option.label}
                                </li>
                                {option?.childrens?.length > 0 &&
                                  option?.childrens?.map((el) => (
                                    <li {...props}>
                                      <div className="mx-16">
                                        <Checkbox
                                          icon={icon}
                                          checkedIcon={checkedIcon}
                                          style={{ marginRight: 8 }}
                                          checked={watch("occupation")?.find(
                                            (elem) =>
                                              Number(elem?.id) ==
                                              Number(el?.id),
                                          )}
                                          name={el.name}
                                          value={el?.id}
                                          onChange={(e) =>
                                            handleSelectCheckbox(
                                              "occupation",
                                              e,
                                            )
                                          }
                                        />
                                        {el.name}
                                      </div>
                                    </li>
                                  ))}
                              </>
                            )}
                            renderTags={(value, getTagProps) => (
                              <div className="max-h-[10rem] overflow-y-scroll">
                                {value.map((option, index) => (
                                  <Chip
                                    variant="filled"
                                    label={option.label}
                                    deleteIcon={
                                      <MySVGComponent
                                        onclick={() =>
                                          handleSelectCheckbox("occupation", {
                                            target: {
                                              value: option.id,
                                              checked: false,
                                            },
                                          })
                                        }
                                      />
                                    }
                                    {...getTagProps({ index })}
                                  />
                                ))}
                              </div>
                            )}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label={t("OCCUPATIONS")}
                                placeholder="Search"
                              />
                            )}
                          />
                        </div>
                      </div>
                    )}

                    {metaData?.religion?.length > 0 && (
                      <div className="mt-10">
                        {!vendor_ad_id && (
                          <>
                            <Typography className="font-600 text-lg">
                              {t("RELIGION")}
                            </Typography>
                            <div className="mt-5">
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    value={"All"}
                                    onChange={(e) =>
                                      handleSelectAll("religion", e)
                                    }
                                  />
                                }
                                label={"Select All"}
                              />
                              {!vendor_ad_id &&
                                watch("religion")?.length > 0 && (
                                  <Button
                                    size="small"
                                    color="secondary"
                                    variant="contained"
                                    onClick={() => setValue("religion", [])}
                                  >
                                    {t("RESET")}
                                  </Button>
                                )}
                            </div>
                          </>
                        )}

                        <div className="mt-5 ">
                          <Autocomplete
                            multiple
                            limitTags={2}
                            id="checkboxes-tags-demo"
                            options={metaData?.religion}
                            disableCloseOnSelect
                            value={watch("religion")}
                            disablePortal={true}
                            getOptionLabel={(option) => option.label}
                            renderOption={(props, option, { selected }) => (
                              <li {...props}>
                                <Checkbox
                                  icon={icon}
                                  checkedIcon={checkedIcon}
                                  style={{ marginRight: 8 }}
                                  checked={watch("religion")?.find(
                                    (elem) => elem?.id == option?.id,
                                  )}
                                  name={option.label}
                                  value={option?.id}
                                  onChange={(e) =>
                                    handleSelectCheckbox("religion", e)
                                  }
                                />
                                {option.label}
                              </li>
                            )}
                            renderTags={(value, getTagProps) => (
                              <div className="max-h-[10rem] overflow-y-scroll">
                                {value.map((option, index) => (
                                  <Chip
                                    variant="filled"
                                    label={option.label}
                                    deleteIcon={
                                      <MySVGComponent
                                        onclick={() =>
                                          handleSelectCheckbox("religion", {
                                            target: {
                                              value: option.id,
                                              checked: false,
                                            },
                                          })
                                        }
                                      />
                                    }
                                    {...getTagProps({ index })}
                                  />
                                ))}
                              </div>
                            )}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label={t("RELIGION")}
                                placeholder="Search"
                              />
                            )}
                          />
                        </div>
                      </div>
                    )}

                    {metaData?.interests?.length > 0 && (
                      <div className="mt-10">
                        {!vendor_ad_id && (
                          <>
                            <Typography className="font-600 text-lg">
                              {t("INTERESTS")}
                            </Typography>
                            <div className="mt-5">
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    value={"All"}
                                    onChange={(e) =>
                                      handleSelectAll("interest", e)
                                    }
                                  />
                                }
                                label={t("SELECTALL")}
                              />
                              {!vendor_ad_id &&
                                watch("interest")?.length > 0 && (
                                  <Button
                                    size="small"
                                    color="secondary"
                                    variant="contained"
                                    onClick={() => setValue("interest", [])}
                                  >
                                    {t("RESET")}
                                  </Button>
                                )}
                            </div>
                          </>
                        )}

                        <div className="mt-5 ">
                          {
                            <Autocomplete
                              multiple
                              limitTags={2}
                              id="checkboxes-tags-demo"
                              options={metaData?.interests}
                              disableCloseOnSelect
                              value={watch("interest")}
                              disablePortal={true}
                              getOptionLabel={(option) => option.label}
                              renderOption={(props, option, { selected }) => (
                                <li {...props}>
                                  <Checkbox
                                    icon={icon}
                                    checkedIcon={checkedIcon}
                                    style={{ marginRight: 8 }}
                                    checked={watch("interest")?.find(
                                      (elem) => elem?.id == option?.id,
                                    )}
                                    name={option.label}
                                    value={option?.id}
                                    onChange={(e) =>
                                      handleSelectCheckbox("interest", e)
                                    }
                                  />
                                  {option.label}
                                </li>
                              )}
                              renderTags={(value, getTagProps) => (
                                <div className="max-h-[10rem] overflow-y-scroll">
                                  {value.map((option, index) => (
                                    <Chip
                                      variant="filled"
                                      label={option.label}
                                      deleteIcon={
                                        <MySVGComponent
                                          onclick={() =>
                                            handleSelectCheckbox("interest", {
                                              target: {
                                                value: option.id,
                                                checked: false,
                                              },
                                            })
                                          }
                                        />
                                      }
                                      {...getTagProps({ index })}
                                    />
                                  ))}
                                </div>
                              )}
                              renderInput={(params) => (
                                <TextField
                                  {...params}
                                  label={t("INTERESTS")}
                                  placeholder="Search"
                                />
                              )}
                            />
                          }
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-20">
              <CardContent>
                <div className="grid gap-10 grid-cols-1">
                  <Controller
                    name="user_view_limit"
                    defaultValue=""
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <TextField
                        className="mx-4 mt-8 mb-16"
                        label={t("REDUCEVIEWERS")}
                        type="number"
                        InputProps={{
                          inputProps: {
                            min: 0,
                            inputMode: "numeric",
                          },
                          onKeyPress: handleKeyPress,
                        }}
                        onChange={(e) => {
                          onChange(e);
                          handleReduceViewersChange(e.target.value);
                          if (e.target.value <= watch("viewers")) {
                            const user_budget =
                              e.target.value * watch("commission");
                            setValue("reduced_users", e.target.value);
                            setValue("user_budget", user_budget);
                            setValue("total_budget", user_budget);
                          } else {
                            const userBudget =
                              watch("viewers") * watch("commission");
                            setValue("user_budget", userBudget);
                            setValue("total_budget", userBudget);
                          }
                        }}
                        value={value}
                        variant="outlined"
                        error={errors?.user_view_limit?.message || ""}
                        helperText={errors?.user_view_limit?.message || ""}
                      />
                    )}
                  />
                </div>
                <div className="flex justify-between w-full">
                  <div>
                    <Typography className="font-semibold mt-4">
                      {t("REDUCEBUDGET")}: :{" "}
                      {watch("user_budget")
                        ? watch("user_budget")?.toFixed(2)
                        : watch("total_budget").toFixed(2)}
                    </Typography>
                  </div>
                  {watch("ad_type")?.id == "Video" && (
                    <div className="text-gray-800 mx-4">
                      <Typography className="font-medium">
                        {t("VIDEODURATION")}: {watch("video_duration")} seconds
                      </Typography>
                      <Typography className="font-medium mt-2">
                        {t("RATE")}:{" "}
                        {user?.data?.selected_store?.currency_data?.symbol}
                        {parseFloat(watch("commission"))?.toFixed(2)}
                        per view @{" "}
                        {user?.data?.selected_store?.currency_data?.symbol}
                        {parseFloat(watch("view_ad_amount"))?.toFixed(2)} per
                        second.
                      </Typography>
                    </div>
                  )}

                  <Typography className="font-medium mt-4">
                    {t("MINIMUMBUDGET")} ₹{watch("minimum_amount")}
                  </Typography>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </React.Fragment>
  );
}

export default AdvertisementFilters;
