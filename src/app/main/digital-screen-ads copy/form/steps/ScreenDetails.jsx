import { LocationOnOutlined } from "@mui/icons-material";
import { Alert, Autocomplete, Chip, TextField } from "@mui/material";
import { useMemo, useState } from "react";
import { Controller, useWatch } from "react-hook-form";
import { useSelector } from "react-redux";
import DigitalScreenCard from "src/app/common/DigitalScreenCard";
import apiService from "src/app/services/apiService/apiService";
import commonUtils from "src/utils/commonUtils";

const ScreenDetails = ({ control, errors, setValue }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [debounceTime, setDebounceTime] = useState(null);
  const [searchedQuery, setSearchedQuery] = useState("");
  const [locationOptions, setLocationOptions] = useState([]);
  const userConfig = useSelector(({ userConfig }) => userConfig?.data);
  const [digitalScreenOptions, setDigitalScreenOptions] = useState([]);

  const { ad_type, selected_locations, selected_screens } = useWatch({
    control,
  });

  const minBannerDuration = userConfig?.DIGITAL_BANNER_MIN_DURATION || 0;
  const maxBannerDuration = userConfig?.DIGITAL_BANNER_MAX_DURATION || 0;

  const isInvalidScreen = useMemo(() => {
    return selected_screens?.some((screen) => !screen?.price_per_day);
  }, [selected_screens]);

  const searchLocation = (query, reason) => {
    if (reason === "reset" || !query) {
      setSearchedQuery("");
      return;
    }

    setSearchedQuery(query);

    if (debounceTime) {
      clearTimeout(debounceTime);
    }

    setDebounceTime(
      setTimeout(async () => {
        try {
          const response = await apiService.getLocations(
            query,
            "digital_screen",
          );
          const result = response?.data?.data;
          const formattedData = result?.map((item) => ({
            value: item,
            id: item?.id,
            label: commonUtils.getFullAddress(item),
          }));
          setLocationOptions(formattedData ?? []);
        } catch (error) {
          console.log(error);
        }
      }, 1000),
    );
  };

  const handleSelectLocation = (location) => {
    if (!location) return;

    const isExist = selected_locations?.some((item) => item.id === location.id);
    if (isExist) return;

    const temp = [...(selected_locations || []), location];
    setValue("selected_locations", temp);

    setSearchedQuery("");
    setLocationOptions([]);
    getDigitalScreensByAddressId(temp);
  };

  const handleRemoveLocation = async (location) => {
    if (location?.value?.advertisement_id) {
      const payload = new FormData();
      payload.append("type", "location");
      payload.append("id", location?.id);

      try {
        setIsDeleting(true);
        await apiService.deleteAdvertisementData(payload);
      } catch (error) {
        console.log(error);
      } finally {
        setIsDeleting(false);
      }
    }

    const temp = selected_locations.filter((item) => item.id !== location?.id);
    setValue("selected_locations", temp);
  };

  const getDigitalScreensByAddressId = async (addresses) => {
    if (!addresses?.length) return;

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
            repetition: item?.repetition ?? 0,
            category: item?.category?.name ?? null,
            price_per_day: item?.price_per_day ?? 0,
            price_per_second: item?.price_per_second ?? 0,
            free_ads_limit: item?.free_ads_limit ?? 0,
            max_ad_duration: item?.max_ad_duration ?? 0,
            max_number_of_ads: item?.max_number_of_ads ?? 0,
            label: `${item?.digital_partner?.name} - ${item?.id}`,
          });
        }

        setDigitalScreenOptions(temp);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSelectDigitalScreen = (screen) => {
    if (!screen) return;
    const temp = [...(selected_screens || []), screen];
    calculateNetBudget(temp);
    setValue("selected_screens", temp);
  };

  const handleRemoveScreen = async (screen) => {
    if (isDeleting) return;

    if (screen?.primary_key) {
      try {
        setIsDeleting(true);
        await apiService.deleteDigitalAdScreen(screen?.primary_key);
      } catch (error) {
        console.log(error);
      } finally {
        setIsDeleting(false);
      }
    }

    const temp = selected_screens.filter((item) => item.id !== screen?.id);
    calculateNetBudget(temp);
    setValue("selected_screens", temp);
  };

  const calculateNetBudget = (screens) => {
    const net_budget = (screens || [])?.reduce((acc, screen) => {
      if (Number(screen?.free_ads_limit) > 0) return acc;

      return acc + (Number(screen?.price_per_day) || 0);
    }, 0);

    setValue("net_budget", net_budget);
  };

  return (
    <div className="grid gap-20">
      <div className="grid gap-20 sm:grid-cols-2">
        {ad_type === "Banner" && (
          <div>
            <Controller
              control={control}
              name="digital_ad_duration"
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  type="number"
                  label="Banner Duration"
                  placeholder="Enter Banner Duration"
                  onChange={(ev) => field.onChange(ev)}
                  error={!!errors?.digital_ad_duration}
                  helperText={errors?.digital_ad_duration?.message}
                  onBlur={(ev) => {
                    const value = Number(ev.target.value);
                    const min = Number(minBannerDuration);
                    const max = Number(maxBannerDuration);

                    if (value < min) {
                      setValue("digital_ad_duration", min);
                    } else if (value > max) {
                      setValue("digital_ad_duration", max);
                    }
                  }}
                />
              )}
            />

            <Alert severity="info" className="mt-10 text-sm">
              Banner Duration should be between {minBannerDuration} to{" "}
              {maxBannerDuration} seconds.
            </Alert>
          </div>
        )}

        <div className="grid gap-10">
          <Autocomplete
            options={locationOptions}
            inputValue={searchedQuery}
            filterOptions={(options) => options}
            getOptionLabel={(option) => option?.label}
            onChange={(_, value) => handleSelectLocation(value)}
            onInputChange={(_, value, reason) => searchLocation(value, reason)}
            renderInput={(params) => (
              <TextField
                {...params}
                label={"Search Locations"}
                error={
                  !!errors?.selected_locations && !selected_locations?.length
                }
                helperText={
                  !selected_locations?.length
                    ? errors?.selected_locations?.message
                    : ""
                }
              />
            )}
          />

          {selected_locations?.length > 0 && (
            <div className="flex items-center gap-10 flex-wrap">
              {selected_locations.map((location) => (
                <Chip
                  key={location.id}
                  label={location.label}
                  color="primary"
                  variant="outlined"
                  disabled={isDeleting}
                  icon={<LocationOnOutlined fontSize="small" />}
                  onDelete={() => handleRemoveLocation(location)}
                />
              ))}
            </div>
          )}
        </div>

        <Autocomplete
          disablePortal
          options={digitalScreenOptions}
          onChange={(_, value) => handleSelectDigitalScreen(value)}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Digital Screens"
              error={!!errors?.selected_screens && !selected_screens?.length}
              helperText={
                !selected_screens?.length
                  ? errors?.selected_screens?.message
                  : ""
              }
            />
          )}
        />
      </div>

      {selected_screens?.length > 0 && (
        <div className="grid gap-20 sm:grid-cols-2">
          {selected_screens?.map((screen) => (
            <DigitalScreenCard
              screen={screen}
              key={screen?.id}
              handleRemove={() => handleRemoveScreen(screen)}
            />
          ))}
        </div>
      )}

      {selected_screens?.length > 0 && isInvalidScreen && (
        <Alert severity="error">
          Each selected screen must have a price greater than 1. Please remove
          any screen with a price of 0 or less than 1 to proceed.
        </Alert>
      )}
    </div>
  );
};

export default ScreenDetails;
