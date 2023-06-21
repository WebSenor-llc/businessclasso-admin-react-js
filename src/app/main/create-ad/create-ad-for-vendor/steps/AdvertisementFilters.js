import { FuseAutoCompleteFormsy, TextFieldFormsy } from "@fuse/core/formsy";
import { Slider, Typography } from "@mui/material";
import React from "react";
import { TreeItem, TreeView } from "@mui/lab";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import FuseCheckBox from "@fuse/core/formsy/FuseCheckBox";

const gender_options = [
  { id: "All", name: "All" },
  { id: "Male", name: "Male" },
  { id: "Female", name: "Female" },
];

function AdvertisementFilters({
  form,
  setForm,
  occupationData,
  religionData,
  incomeGroupData,
  interestsData,
}) {
  const handleDropdownChange = (name, data) => {
    console.log(name, data);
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
            name="campaign_name"
            label="Budget"
            // value={form?.campaign_name}
            // onChange={handleChange}
            variant="outlined"
          />

          <Typography className="font-medium mt-8">
            Viewers: {form?.viewers}
          </Typography>
        </div>

        <Typography className="font-medium mt-5" variant="h6">
          Select Filters
        </Typography>
        <div className="grid gap-10 grid-cols-2">
          <div className="mx-4 mt-8 mb-16">
            <Typography>Min Age</Typography>
            <Slider
              defaultValue={0}
              aria-label="Default"
              valueLabelDisplay="auto"
              max={65}
              onChange={(e) => console.log(e.target.value)}
            />
          </div>

          <div className="mx-4 mt-5 mb-16">
            <Typography>Max Age</Typography>
            <Slider
              defaultValue={0}
              aria-label="Default"
              valueLabelDisplay="auto"
              max={65}
              onChange={(e) => console.log(e.target.value)}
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
            options={gender_options}
            value={form?.gender}
            onSelectValueChange={handleDropdownChange}
            variant="outlined"
          />
        </div>

        <Typography className="font-medium mt-5" variant="h6">
          Occupation
        </Typography>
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
                              <input type="checkbox" name={"occupation"} />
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
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-3">
          {incomeGroupData[0]?.childrens?.map((item, index) => {
            return (
              <label className="mt-6 flex gap-6 cursor-pointer" key={index}>
                <input type="checkbox" name={"income_group"} />
                <Typography>{item?.name}</Typography>
              </label>
            );
          })}
        </div>

        <Typography className="font-medium mt-10" variant="h6">
          Religion
        </Typography>
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-3">
          {religionData[0]?.childrens?.map((item, index) => {
            return (
              <label className="mt-6 flex gap-6 cursor-pointer" key={index}>
                <input type="checkbox" name={"religion"} />
                <Typography>{item?.name}</Typography>
              </label>
            );
          })}
        </div>

        <Typography className="font-medium mt-10" variant="h6">
          Interest
        </Typography>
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
                        <input type="checkbox" name={"interest"} />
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
