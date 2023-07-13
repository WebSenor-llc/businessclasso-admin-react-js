import { FuseAutoCompleteFormsy, TextFieldFormsy } from "@fuse/core/formsy";
import { Slider, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { TreeItem, TreeView } from "@mui/lab";
import SearchLocation from "./SearchLocation";
import apiService from "src/app/services/apiService/apiService";

function AdvertisementFilters({
  form,
  setForm,
  setPrepaidData,
  prepaidData,
  selectedLocations,
  setSelectedLocations,
}) {
  const [locationFilterQueries, setLocationFilterQueries] = useState([]);

  const getViewerCounts = () => {
    const cities = [];
    const areas = [];
    const states = [];
    for (let i = 0; i < locationFilterQueries.length; i++) {
      if (locationFilterQueries[i]?.area) {
        cities.push(`area[${i}]=${locationFilterQueries[i].area}&`);
      }
      if (locationFilterQueries[i]?.city) {
        areas.push(`city[${i}]=${locationFilterQueries[i].city}&`);
      }
      if (locationFilterQueries[i]?.state) {
        states.push(`state[${i}]=${locationFilterQueries[i].state}&`);
      }
    }
    const combineArr = [...cities, ...areas, ...states];

    const finalQry =
      combineArr?.join("");

    apiService
      .audienceFilter(finalQry)
      .then((res) => {
        if (res?.data?.status == 200) {
          let tempObj = { ...form };
          tempObj.viewers = res?.data?.data;
          tempObj.total_budget =
            parseInt(res?.data?.data) * parseInt(form?.commission);

          setForm(tempObj);

          setPrepaidData({
            ...prepaidData,
            ["amount"]: form?.commission * res?.data?.data,
          });
        }
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    if (
      locationFilterQueries
    ) {
      getViewerCounts();
    }
  }, [
    locationFilterQueries,
  ]);

  return (
    <React.Fragment>
      <div className="my-7 max-w-3xl">
        <Typography className="font-medium mt-5" variant="h6">
          Budget
        </Typography>
        <div className="grid gap-10 grid-cols-2">
          <TextFieldFormsy
            className="mx-4 mt-8 mb-16"
            type="number"
            name="total_budget"
            label="Budget"
            value={form?.total_budget}
            variant="outlined"
            disabled
          />

          <Typography className="font-medium mt-8">
            Viewers: {form?.viewers}
          </Typography>
        </div>

        <SearchLocation
          setSelectedLocations={setSelectedLocations}
          selectedLocations={selectedLocations}
          locationFilterQueries={locationFilterQueries}
          setLocationFilterQueries={setLocationFilterQueries}
        />

      </div>
    </React.Fragment>
  );
}

export default AdvertisementFilters;
