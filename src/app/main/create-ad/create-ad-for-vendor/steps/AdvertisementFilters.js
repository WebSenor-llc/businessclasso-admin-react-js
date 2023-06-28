import { FuseAutoCompleteFormsy, TextFieldFormsy } from "@fuse/core/formsy";
import { Slider, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { TreeItem, TreeView } from "@mui/lab";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import SearchLocation from "./SearchLocation";
import apiService from "src/app/services/apiService/apiService";

function AdvertisementFilters({
  form,
  setForm,
  occupationData,
  religionData,
  incomeGroupData,
  interestsData,
  genderOptions,
  gender,
  setGender,
  selectedOccupations,
  setSelectedOccupation,
  selectedReligions,
  setSelectedReligions,
  selectedIncomeGroup,
  setSelectedIncomeGroup,
  selectedInterests,
  setSelectedInterests,
  setPrepaidData,
  prepaidData,
  selectedLocations,
  setSelectedLocations,
}) {
  const [sliderValue, setSliderValue] = useState([0, 12]);
  const [locationFilterQueries, setLocationFilterQueries] = useState([]);
  const [isAllIntSelected, setIsAllIntSelected] = useState(false);
  const [isAllOccSelected, setIsAllOccSelected] = useState(false);
  const [ageFilterQueries, setAgeFilterQueries] = useState({
    minAge: "",
    maxAge: "",
  });

  const handleDropdownChange = (name, data) => {
    setForm({ ...form, ["gender"]: { id: data?.id, name: data?.name } });

    const allGender = genderOptions?.filter((item) => item?.id !== "all");

    if (name === "gender" && data?.id == "all") {
      setGender(allGender);
    } else {
      setGender([data]);
    }
  };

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

    const genderQry = [];
    for (let i = 0; i < gender?.length; i++) {
      genderQry.push(`gender[${i}]=${gender[i].id}&`);
    }

    const occupationQry = [];
    for (let i = 0; i < selectedOccupations?.length; i++) {
      occupationQry.push(`occupation[${i}]=${selectedOccupations[i]}&`);
    }

    const religionQry = [];
    for (let i = 0; i < selectedReligions?.length; i++) {
      religionQry.push(`religion[${i}]=${selectedReligions[i]}&`);
    }

    const incomeQry = [];
    for (let i = 0; i < selectedIncomeGroup?.length; i++) {
      incomeQry.push(`income_group[${i}]=${selectedIncomeGroup[i]}&`);
    }

    const interestQry = [];
    for (let i = 0; i < selectedInterests?.length; i++) {
      interestQry.push(`interests[${i}]=${selectedInterests[i]}&`);
    }

    const finalQry =
      ageFilterQueries?.minAge +
      ageFilterQueries?.maxAge +
      combineArr?.join("") +
      genderQry?.join("") +
      occupationQry?.join("") +
      religionQry?.join("") +
      incomeQry?.join("") +
      interestQry?.join("");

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
      locationFilterQueries ||
      (ageFilterQueries?.minAge && ageFilterQueries?.maxAge) ||
      gender?.length ||
      selectedOccupations?.length ||
      selectedReligions?.length ||
      selectedIncomeGroup?.length ||
      selectedInterests?.length
    ) {
      getViewerCounts();
    }
  }, [
    locationFilterQueries,
    ageFilterQueries,
    gender,
    selectedOccupations,
    selectedReligions,
    selectedIncomeGroup,
    selectedInterests,
  ]);

  const handleAgeChange = (e, newValue) => {
    setSliderValue(newValue);

    let tempObj = { ...form };
    tempObj.start_age = newValue[0];
    tempObj.end_age = newValue[1];
    setForm(tempObj);

    setAgeFilterQueries({
      ...ageFilterQueries,
      minAge: `start_age[0]=${newValue[0]}&`,
      maxAge: `end_age[0]=${newValue[1]}&`,
    });
  };

  const handleCheckboxSelect = (e) => {
    if (e.target.name === "occupation") {
      if (e.target.checked) {
        const tempOcc = [...selectedOccupations];
        tempOcc.push(e.target.value);
        setSelectedOccupation(tempOcc);
        setForm({ ...form, [e.target.name]: tempOcc });
      } else {
        const temp = selectedOccupations?.filter(
          (item) => item != e.target.value
        );
        setSelectedOccupation(temp);
        setForm({ ...form, [e.target.name]: temp });
        setIsAllOccSelected(false);
      }
    } else if (e.target.name === "religion") {
      if (e.target.checked) {
        const tempRel = [...selectedReligions];
        tempRel.push(e.target.value);
        setSelectedReligions(tempRel);
        setForm({ ...form, [e.target.name]: tempRel });
      } else {
        const temp = selectedReligions?.filter(
          (item) => item != e.target.value
        );
        setSelectedReligions(temp);
        setForm({ ...form, [e.target.name]: temp });
      }
    } else if (e.target.name === "interests") {
      if (e.target.checked) {
        const tempInt = [...selectedInterests];
        tempInt.push(e.target.value);
        setSelectedInterests(tempInt);
        setForm({ ...form, [e.target.name]: tempInt });
      } else {
        const temp = selectedInterests?.filter(
          (item) => item != e.target.value
        );
        setSelectedInterests(temp);
        setForm({ ...form, [e.target.name]: temp });
        setIsAllIntSelected(false);
      }
    } else {
      if (e.target.checked) {
        const tempInco = [...selectedIncomeGroup];
        tempInco.push(e.target.value);
        setSelectedIncomeGroup(tempInco);
        setForm({ ...form, [e.target.name]: tempInco });
      } else {
        const temp = selectedIncomeGroup?.filter(
          (item) => item != e.target.value
        );
        setSelectedIncomeGroup(temp);
        setForm({ ...form, [e.target.name]: temp });
      }
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.name === "select_all_income") {
      if (e.target.checked) {
        const tempIncome = [];
        incomeGroupData[0]?.childrens?.forEach((item) => {
          tempIncome.push(item?.id?.toString());
        });
        setSelectedIncomeGroup(tempIncome);
        setForm({ ...form, ["income_group"]: tempIncome });
      } else {
        setSelectedIncomeGroup([]);
        setForm({ ...form, ["income_group"]: [] });
      }
    } else if (e.target.name === "select_all_religion") {
      if (e.target.checked) {
        const tempReligion = [];
        religionData[0]?.childrens?.forEach((item) => {
          tempReligion.push(item?.id?.toString());
        });
        setSelectedReligions(tempReligion);
        setForm({ ...form, ["religion"]: tempReligion });
      } else {
        setSelectedReligions([]);
        setForm({ ...form, ["religion"]: [] });
      }
    }
  };

  const handleSelectAllInterest = (e) => {
    if (e.target.checked) {
      let tempData = [];
      interestsData?.forEach((item) => {
        item?.childrens?.forEach((elem) => {
          tempData.push(elem?.id?.toString());
        });
      });

      setSelectedInterests(tempData);
      setForm({ ...form, ["interests"]: tempData });
      setIsAllIntSelected(true);
    } else {
      setIsAllIntSelected(false);
      setSelectedInterests([]);
      setForm({ ...form, ["interests"]: [] });
    }
  };

  const handleSelectAllOccupation = (e) => {
    if (e.target.checked) {
      let tempData = [];
      occupationData?.forEach((item) => {
        item?.childrens?.forEach((elem) => {
          elem?.childrens?.forEach((node) => {
            tempData.push(node?.id?.toString());
          });
        });
      });

      setSelectedOccupation(tempData);
      setForm({ ...form, ["occupation"]: tempData });
      setIsAllOccSelected(true);
    } else {
      setIsAllOccSelected(false);
      setSelectedOccupation([]);
      setForm({ ...form, ["occupation"]: [] });
    }
  };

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

        <Typography className="font-medium mt-5" variant="h6">
          Select Filters
        </Typography>
        <div className="grid gap-10 grid-cols-2">
          <div className="mx-4 mt-8 mb-16">
            <Slider
              getAriaLabel={() => "Minimum distance"}
              value={sliderValue}
              onChange={handleAgeChange}
              valueLabelDisplay="auto"
              max={65}
              disableSwap
            />
          </div>
        </div>

        <Typography className="font-medium mt-5" variant="h6">
          Gender
        </Typography>
        <div className="grid gap-10 grid-cols-2">
          <FuseAutoCompleteFormsy
            label="Gender"
            className="mx-4 mt-8 mb-16"
            name="gender"
            options={genderOptions}
            value={form?.gender}
            onSelectValueChange={handleDropdownChange}
            variant="outlined"
          />
        </div>

        <Typography className="font-medium mt-5" variant="h6">
          Occupation
        </Typography>
        {occupationData?.length > 0 && (
          <div className="mt-4">
            <label className="mt-6 flex gap-6 cursor-pointer">
              <input
                type="checkbox"
                name={"select_all_occupation"}
                checked={isAllOccSelected}
                onChange={handleSelectAllOccupation}
              />
              <Typography>Select All</Typography>
            </label>
          </div>
        )}
        <div className="grid grid-cols-1">
          <TreeView
            aria-label="file system navigator"
            defaultCollapseIcon={<ExpandMoreIcon />}
            defaultExpandIcon={<ChevronRightIcon />}
            className="mt-5"
          >
            {occupationData?.map((item) => {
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
                          return (
                            <label className="mt-3 flex gap-6 cursor-pointer">
                              <input
                                type="checkbox"
                                name={"occupation"}
                                value={node?.id}
                                checked={
                                  form?.occupation?.includes(
                                    node?.id?.toString()
                                  )
                                    ? true
                                    : false
                                }
                                onChange={handleCheckboxSelect}
                              />
                              <Typography>{node?.name}</Typography>
                            </label>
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

        <Typography className="font-medium mt-10" variant="h6">
          Income Group
        </Typography>
        {incomeGroupData[0]?.childrens?.length > 0 && (
          <div className="mt-4">
            <label className="mt-6 flex gap-6 cursor-pointer">
              <input
                type="checkbox"
                name={"select_all_income"}
                checked={
                  incomeGroupData[0]?.childrens?.length ==
                  selectedIncomeGroup?.length
                    ? true
                    : false
                }
                onChange={handleSelectAll}
              />
              <Typography>Select All</Typography>
            </label>
          </div>
        )}
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-3">
          {incomeGroupData[0]?.childrens?.map((item, index) => {
            return (
              <label className="mt-6 flex gap-6 cursor-pointer" key={index}>
                <input
                  type="checkbox"
                  name={"income_group"}
                  value={item?.id}
                  checked={
                    form?.income_group?.includes(item?.id?.toString())
                      ? true
                      : false
                  }
                  onChange={handleCheckboxSelect}
                />
                <Typography>{item?.name}</Typography>
              </label>
            );
          })}
        </div>

        <Typography className="font-medium mt-10" variant="h6">
          Religion
        </Typography>
        {religionData[0]?.childrens?.length > 0 && (
          <div className="mt-4">
            <label className="mt-6 flex gap-6 cursor-pointer">
              <input
                type="checkbox"
                name={"select_all_religion"}
                checked={
                  religionData[0]?.childrens?.length ==
                  selectedReligions?.length
                    ? true
                    : false
                }
                onChange={handleSelectAll}
              />
              <Typography>Select All</Typography>
            </label>
          </div>
        )}
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-3">
          {religionData[0]?.childrens?.map((item, index) => {
            return (
              <label className="mt-6 flex gap-6 cursor-pointer" key={index}>
                <input
                  type="checkbox"
                  name={"religion"}
                  value={item?.id}
                  checked={
                    form?.religion?.includes(item?.id?.toString())
                      ? true
                      : false
                  }
                  onChange={handleCheckboxSelect}
                />
                <Typography>{item?.name}</Typography>
              </label>
            );
          })}
        </div>

        <Typography className="font-medium mt-10" variant="h6">
          Interest
        </Typography>
        {interestsData?.length > 0 && (
          <div className="mt-4">
            <label className="mt-6 flex gap-6 cursor-pointer">
              <input
                type="checkbox"
                name={"select_all_interest"}
                checked={isAllIntSelected}
                onChange={handleSelectAllInterest}
              />
              <Typography>Select All</Typography>
            </label>
          </div>
        )}
        <div className="grid gap-10 grid-cols-2">
          <TreeView
            aria-label="file system navigator"
            defaultCollapseIcon={<ExpandMoreIcon />}
            defaultExpandIcon={<ChevronRightIcon />}
            className="mt-5"
          >
            {interestsData?.map((item) => {
              return (
                <TreeItem
                  nodeId={item?.id?.toString()}
                  key={item?.id}
                  label={item?.name}
                  sx={{ marginTop: "10px", fontSize: "20px" }}
                >
                  {item?.childrens?.map((elem) => {
                    return (
                      <label className="mt-3 flex gap-6 cursor-pointer">
                        <input
                          type="checkbox"
                          name={"interests"}
                          value={elem?.id}
                          checked={
                            form?.interests?.includes(elem?.id?.toString())
                              ? true
                              : false
                          }
                          onChange={handleCheckboxSelect}
                        />
                        <Typography>{elem?.name}</Typography>
                      </label>
                    );
                  })}
                </TreeItem>
              );
            })}
          </TreeView>
        </div>
      </div>
    </React.Fragment>
  );
}

export default AdvertisementFilters;
