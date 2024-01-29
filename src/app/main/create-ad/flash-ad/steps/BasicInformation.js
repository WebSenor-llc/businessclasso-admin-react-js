import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import CancelIcon from "@mui/icons-material/Cancel";
import { Autocomplete, Box, Button, Card, CardContent, Checkbox, CircularProgress, FormControlLabel, FormGroup, TextField, Typography, lighten } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import "cropperjs/dist/cropper.css";
import dayjs from "dayjs";
import React, { useRef, useState } from "react";
import { Cropper } from "react-cropper";
import { Controller } from "react-hook-form";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import apiService from "src/app/services/apiService/apiService";
import CropperModal from "./CropperModal";

function BasicInformation({ control, errors, setValue, watch, banners, setBanners, croppedImg, setCroppedImg }) {
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [modalData, setModalData] = useState({ data: "", type: "" });
    const [loading, setLoading] = useState(false);
    const [openOptionsDrawer, setOpenOptionsDrawer] = useState(false);
    const [locationOptions, setLocationOptions] = useState([]);
    const [locationLoading, setLocationLoading] = useState(false);
    const [debounceTimeout, setDebounceTimeout] = useState(null);
    const [selectedLocation, setSelectedLocations] = useState(watch("selected_locations"));
    const [singleBanner, setSingleBanner] = useState([]);
    const [bannerStyles, setBannerStyles] = useState([]);
    const [selectedAspectRatio, setSelectedAspectRatio] = useState(1 / 1);
    const [showCropperModal, setShowCropperModal] = useState(false)

    const handleFileChange = (e) => {
        const ratio = '1:3'
        const defaultDimention = 100
        const requiredHieght = ratio?.split(":")?.[0] * defaultDimention
        const requiredWidth = ratio?.split(":")?.[1] * defaultDimention
        let file = e.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onload = (event) => {
                const image = new Image()
                image.onload = () => {
                    const height = image.height
                    const width = image.height
                    // if (height >= requiredHieght && width >= requiredWidth) {
                    if (watch("ad_type")?.id == "Banners") {
                        const temp = [...banners];
                        temp.push({ url: file });
                        setBanners(temp);
                        setValue("banners", temp);
                        setShowCropperModal(true)
                    } else {
                        setShowCropperModal(true)
                        setValue("banners", [{ url: file }]);
                        setBanners([{ url: file }]);
                    }
                    // } else {
                    //     alert("Note: Banner minimun dimention is 100 x 300px")
                    //     return
                    // }
                }
                image.src = event.target.result
            }
            reader.readAsDataURL(file)
        }
    };

    const handleRemoveMedia = (item, key) => {
        if (item?.primary_key) {
            setShowDeleteModal(true);
            setModalData({ data: item, type: "media" });
        } else {
            const updated = banners?.filter((item, index) => index !== key && item);
            setBanners(updated);
            setCroppedImg(updated);
            setSingleBanner([]);
            setValue("banners", updated);
        }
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
        if (searchValue === event.target.value) {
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

    const handleDeleteFilters = () => {
        setLoading(true);
        const _form = new FormData();
        _form.append("type", modalData?.type);
        _form.append("id", modalData?.data?.banner_id);
        apiService
            .deleteAdvertisementData(_form)
            .then((res) => {
                if (res?.code == 200) {
                    const updated = banners?.filter(
                        (item) => item?.banner_id != modalData?.data?.banner_id
                    );
                    setBanners(updated);
                    setCroppedImg(updated);
                    setSingleBanner([]);
                    setValue("banners", updated);
                    setShowDeleteModal(false);
                    store.dispatch(
                        showMessage({ message: res?.message, variant: "success" })
                    );
                }
            })
            .catch((error) => console.log(error))
            .finally(() => setLoading(false));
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

            <Card className="py-24">
                <CardContent>
                    <div className="grid gap-10 lg:grid-cols-2">
                        <Controller
                            name="ad_type"
                            defaultValue=""
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <Autocomplete
                                    className="mx-4 mt-8 mb-16"
                                    onChange={(event, item) => {
                                        onChange(item);
                                        setValue("ad_type", item);
                                        setValue("banners", []);
                                        setBanners([]);
                                    }}
                                    value={value}
                                    options={[{ id: "Banner", label: "Banner" }]}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label="Ad Type*"
                                            error={errors?.ad_type || ""}
                                            helperText={errors?.ad_type?.id?.message || ""}
                                        />
                                    )}
                                />
                            )}
                        />

                        <Controller
                            name="campaign_name"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    className="mx-4 mt-8 mb-16"
                                    label="Campaign Name*"

                                    type="text"
                                    variant="outlined"
                                    error={errors?.campaign_name || ""}
                                    helperText={errors?.campaign_name?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="campaign_description"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    className="mx-4 mt-8 mb-16"
                                    label="Campaign Description"

                                    type="text"
                                    variant="outlined"
                                    error={errors?.campaign_description || ""}
                                    helperText={errors?.campaign_description?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="captions"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    className="mx-4 mt-8 mb-16"
                                    label="Ad Caption"

                                    type="text"
                                    variant="outlined"
                                    error={errors?.captions || ""}
                                    helperText={errors?.captions?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="start_date"
                            control={control}
                            defaultValue={dayjs() || ""}
                            render={({ field }) => (
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DemoContainer components={["DatePicker", "DatePicker"]}>
                                        <DatePicker
                                            {...field}
                                            minDate={dayjs()}
                                            className="w-full"
                                            format="DD-MM-YYYY"
                                            label="Start Date"
                                            slotProps={{
                                                textField: {
                                                    helperText: errors?.start_date?.message || "",
                                                    error: errors?.start_date?.message || "",
                                                },
                                            }}
                                        />
                                    </DemoContainer>
                                </LocalizationProvider>
                            )}
                        />

                        <Controller
                            name="end_date"
                            control={control}
                            defaultValue=""
                            render={({ field: { onChange, value } }) => (
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DemoContainer components={["DatePicker", "DatePicker"]}>
                                        <DatePicker
                                            className="w-full"
                                            format="DD-MM-YYYY"
                                            label="End Date"
                                            disablePast
                                            value={value}
                                            onChange={(value) => {
                                                onChange(value)
                                            }}
                                            slotProps={{
                                                textField: {
                                                    helperText: errors?.end_date?.message || "",
                                                    error: errors?.end_date?.message || "",
                                                },
                                            }}
                                        />
                                    </DemoContainer>
                                </LocalizationProvider>
                            )}
                        />
                    </div>

                    <div className="mt-20">
                        <div className="grid grid-cols-1">
                            <Autocomplete
                                open={openOptionsDrawer}
                                onOpen={() => setOpenOptionsDrawer(true)}
                                onClose={() => setOpenOptionsDrawer(false)}
                                options={locationOptions}
                                loading={locationLoading}
                                getOptionLabel={(option) => option?.label}
                                onInputChange={(event, value) => handleSearchLocation(event, value)}
                                onChange={(event, value) => handleSelectLocation(value)}
                                filterOptions={(option) => option}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Search Locations*"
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
                            <div className="mt-16 pb-4">
                                <FormGroup className="grid sm:grid-cols-3 gap-10 max-h-[15rem] overflow-y-scroll px-16">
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
                    <div className="mt-10">
                        {watch("ad_type")?.id && <Typography variant="caption" className="text-gray-600 py-16  ps-4">Banner Image</Typography>}
                        {watch("ad_type")?.id && (
                            <div className="mt-10">
                                {watch("ad_type")?.id &&
                                    (banners?.length == 0) && <>
                                        <Box
                                            sx={{
                                                backgroundColor: (theme) =>
                                                    theme.palette.mode === "light"
                                                        ? lighten(theme.palette.background.default, 0.4)
                                                        : lighten(theme.palette.background.default, 0.02),
                                            }}
                                            component="label"
                                            htmlFor="button-file"
                                            className="productImageUpload flex items-center justify-center relative 
                        min-w-128 w-128 h-128 rounded-16 mx-12  overflow-hidden cursor-pointer 
                        shadow hover:shadow-lg"
                                        >
                                            <input
                                                accept={"image/*"}
                                                className="hidden"
                                                id="button-file"
                                                type="file"
                                                onChange={handleFileChange}
                                            />
                                            <FuseSvgIcon size={32} color="action">
                                                heroicons-outline:upload
                                            </FuseSvgIcon>
                                        </Box>
                                        <div className="text-black ps-10 text-sm mt-10 font-300 mb-16">*Banner minimum dimention is 100 x 300px.</div>
                                    </>}
                                <div className="grid ">
                                    {banners?.length > 0 && (
                                        croppedImg?.length > 0 ? (
                                            croppedImg?.map((item, index) => {
                                                return (
                                                    <div key={index} className="relative w-max">
                                                        <img
                                                            src={item?.primary_key ? item?.url : URL.createObjectURL(item?.url)}
                                                            className="h-[150px] w-[300px] rounded-md ml-4"
                                                        />
                                                        <div
                                                            className="absolute bg-red-500 text-white text-sm 
                                            font-medium rounded-full p-2 cursor-pointer -top-[10px] -right-[10px]"
                                                            onClick={() => handleRemoveMedia(item, index)}
                                                        >
                                                            <CancelIcon />
                                                        </div>
                                                    </div>
                                                );
                                            })
                                        ) : (
                                            <>
                                                <CropperModal
                                                    show={showCropperModal}
                                                    setShow={setShowCropperModal}
                                                    banners={banners}
                                                    setBanners={setBanners}
                                                    croppedImg={croppedImg}
                                                    setCroppedImg={setCroppedImg}
                                                    setValue={setValue}
                                                    bannerStyles={bannerStyles}
                                                    setBannerStyles={setBannerStyles}
                                                    selectedAspectRatio={selectedAspectRatio}
                                                    setSelectedAspectRatio={setSelectedAspectRatio}
                                                    setSingleBanner={setSingleBanner}
                                                    singleBanner={singleBanner}
                                                    watch={watch}
                                                    handleRemoveMedia={handleRemoveMedia}
                                                />

                                                {/* <Cropper
                                                    ref={cropperRef}
                                                    src={banners?.[0]?.primary_key ? banners?.[0]?.url : URL.createObjectURL(banners?.[0]?.url)}
                                                    style={{ height: 400, width: "100%" }}
                                                    aspectRatio={1/1}
                                                    guides={true}
                                                    scale={1}
                                                    viewMode={2}
                                                    crop={crop}
                                                /> */}
                                                {/* <div className="mt-4">
                                    <Typography>Select Aspect Ratio:</Typography>
                                      <div className="flex gap-3 my-4">
                                        {aspectRatios?.map((ratio, index) => (
                                          <Typography
                                            className={clsx("mx-3 cursor-pointer border-2 border-[#595959!important] px-6 rounded-md ",
                                              selectedAspectRatio == ratio?.width / ratio?.height ? "bg-[#595959] text-white" : ""
                                            )}
                                            key={index}
                                            onClick={() => selectAspectRatio(ratio)}
                                          >
                                            {ratio?.name}
                                          </Typography>
                                        ))}
                                      </div>
                                    </div> */}
                                                {/* <div className="flex gap-10 items-center">
                                                <Button variant="contained" className="mr-4 mt-8 w-max" color="secondary" onClick={() => onCrop()}>
                                                    Crop
                                                </Button>
                                                <Button
                                                  variant="contained"
                                                  className="mr-4 mt-8 w-max"
                                                  color="secondary"
                                                  onClick={() => handleRemoveMedia(banners?.[0], 0)}
                                                >
                                                  Remove
                                                </Button>
                                                </div> */}
                                            </>
                                        )
                                    )}
                                </div>
                                {errors?.banners &&
                                    (banners?.length == 0 || banners?.length > 3) && (
                                        <Typography className="mt-2 text-sm text-red-600">
                                            {errors?.banners?.message}
                                        </Typography>
                                    )}
                                {/* <FuseInformation content={""} /> */}
                            </div>
                        )}
                    </div>

                    <div className="mt-20 grid lg:grid-cols-2 gap-10">
                        <Controller
                            name="isVote"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <FormGroup {...field}>
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                checked={watch("isVote") ? true : false}
                                                onChange={(e) =>
                                                    setValue("isVote", e.target.checked ? true : false)
                                                }
                                            />
                                        }
                                        label={"Enable for Vote"}
                                    />
                                </FormGroup>
                            )}
                        />
                    </div>
                </CardContent>
            </Card>
        </React.Fragment>
    )
}

export default BasicInformation