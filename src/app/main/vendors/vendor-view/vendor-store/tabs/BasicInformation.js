import FuseWebCam from "@fuse/core/FuseWebcam/FuseWebcam";
import FuseUploadAvatar from "@fuse/core/formsy/FuseUploadAvatar";
import { Autocomplete, Button, Checkbox, TextField, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import apiService from "src/app/services/apiService/apiService";
import { VendorStoreSchema } from "../schema";
import { yupResolver } from "@hookform/resolvers/yup";

function BasicInformation(props) {
    let {  control,store_id,handleSubmit,setValue,handleDaysChange,shift_options, watch,errors, onCaptureImage,changeImage,link ,area,getPincodes,options,daysOptions}=props;
   
    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
          event.preventDefault();
        }
      };
    
     /* const {
     handleSubmit } = useForm({
          mode: "onChange",
          resolver: yupResolver(VendorStoreSchema)
        })
    const onSubmit = (data) => {
        setLoading(true);
        const _form = new FormData();
        _form.append('mobile', data?.business_mobile)
        _form.append('whatsapp_number', data?.business_mobile)
    
        for (const key in data) {
          
          if (key == 'status' || key == 'area' || key == 'working_days' || key == 'working_time'||key==='monthly_turnover'||key==='type_of_ownership'||key==='type_of_registered_ownership'||key==='income_group'||key==='business_type'||key==='business_nature'||key==='business_work_category') {
            _form.append(key, data[key]?.label)
          } else if (key == 'business_logo_src' && isUpload) {
            _form.append(key, data[key])
          } else {
            _form.append(key, data[key])
          }
        }
    
        _form.append('step',tabValue===0?'business_details':tabValue===2?"bank_details":'')
        if (store_id) {
          _form.append("id", store_id);
    
          apiService
            .updateVendorStore(_form)
            .then((res) => {
              if (res.code === 200) {
                navigate(-1);
                store.dispatch(showMessage({
                  message: "Store Updated Successfully",
                  variant: "success",
                }))
              }
            })
            .catch((error) => console.log(error))
            .finally(() => setLoading(false));
        } else {
          apiService
            .addVendorStore(current_vendor_id, _form)
            .then((res) => {
              if (res.code === 200) {
                navigate(-1);
                store.dispatch(showMessage({
                  message: "Store Created Successfully",
                  variant: "success",
                }))
              }
            })
            .catch((error) => console.log(error))
            .finally(() => setLoading(false));
        }
      };
     */
    return (
        <>
                <div className="grid grid-cols-2 mb-14 ">
                    <FuseUploadAvatar
                        name="business_logo_src"
                        className=" rounded-full"
                        value={link || watch("business_logo_src")}
                        src={link || watch("business_logo_src")}
                        onFileChange={changeImage}
                        required
                        serverError={errors?.link}
                    />
                </div>
        <div className="grid gap-10 lg:grid-cols-2">
            
            <Controller
                name="business_name"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        name="name"
                        label="Business Name"
                        error={errors?.business_name?.message || ""}
                        helperText={errors?.business_name?.message || ""}
                    />
                )}
            />

            <Controller
                name="long_description"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label="Description"
                        error={errors?.long_description?.message || ""}
                        helperText={errors?.long_description?.message || ""}
                    />
                )}
            />

            
            {options?.type_of_ownership.length>0&&<Controller
                name="type_of_ownership"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("type_of_ownership", item);
                        }}
                        value={value}
                        options={options?.type_of_ownership}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Type Of Ownership"
                                error={errors?.type_of_ownership || ""}
                                helperText={errors?.type_of_ownership?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />}
            {watch('type_of_ownership')?.label==='Register'&&
            <>
           {options?.business_nature?.length>0&& <Controller
                name="business_nature"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("business_nature", item);
                        }}
                        value={value}
                        options={options?.business_nature}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Business Nature"
                                error={errors?.business_nature || ""}
                                helperText={errors?.business_nature?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />}
           {options?.type_of_registered_ownership?.length>0&& <Controller
                name="type_of_registered_ownership"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("type_of_registered_ownership", item);
                        }}
                        value={value}
                        options={options?.type_of_registered_ownership}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Type Of Registration"
                                error={errors?.type_of_registered_ownership || ""}
                                helperText={errors?.type_of_registered_ownership?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />}
             {options?.business_work_category?.length>0&&<Controller
                name="business_work_category"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("business_work_category", item);
                        }}
                        value={value}
                        options={options?.business_work_category}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Business Work Category"
                                error={errors?.business_work_category || ""}
                                helperText={errors?.business_work_category?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />}
            {options?.business_type?.length>0&&<Controller
                name="business_category"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("business_category", item);
                        }}
                        value={value}
                        options={options?.business_type}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Business Category"
                                error={errors?.business_category || ""}
                                helperText={errors?.business_category?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />}
            </>
            }
            {options?.income_group?.length>0&&<Controller
                name="monthly_turnover"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("monthly_turnover", item);
                        }}
                        value={value}
                        options={options?.income_group}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Monthly Turnover"
                                error={errors?.monthly_turnover || ""}
                                helperText={errors?.monthly_turnover?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />}

            
          <div>
            <Typography className="px-2">First Shift Time:</Typography>
        </div>
        <div className="grid gap-10 lg:grid-cols-2 mt-5">
            <Controller
                name="first_shift_from"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        onChange={(event, item) => {
                            onChange(item);
                        }}
                        value={value}
                        className="mx-4 mt-8 mb-16"
                        disablePortal
                        options={shift_options}
                        renderInput={(params) => <TextField {...params} label="From" />}
                    />
                )}
            />

            <Controller
                name="first_shift_to"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        onChange={(event, item) => {
                            onChange(item);
                        }}
                        value={value}
                        className="mx-4 mt-8 mb-16"
                        disablePortal
                        options={shift_options}
                        renderInput={(params) => <TextField {...params} label="To" />}
                    />
                )}
            />
        </div>

        <div>
            <Typography className="px-2">Second Shift Time:</Typography>
        </div>
        <div className="grid gap-10 lg:grid-cols-2 mt-5">
            <Controller
                name="second_shift_from"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        onChange={(event, item) => {
                            onChange(item);
                        }}
                        value={value}
                        className="mx-4 mt-8 mb-16"
                        disablePortal
                        options={shift_options}
                        renderInput={(params) => <TextField {...params} label="From" />}
                    />
                )}
            />

            <Controller
                name="second_shift_to"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        onChange={(event, item) => {
                            onChange(item);
                        }}
                        value={value}
                        className="mx-4 mt-8 mb-16"
                        disablePortal
                        options={shift_options}
                        renderInput={(params) => <TextField {...params} label="To" />}
                    />
                )}
            />
        </div>

                <div className="mb-3">
                <Typography className="px-2">Select your working days:</Typography>
                <div className="mt-4 flex flex-wrap gap-4">
                    {daysOptions.map((item, index) => {
                        return (
                            <Controller
                                name="working_days"
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                    <Checkbox
                                        {...field}
                                        key={index}
                                        value={item.id}
                                        onChange={() => handleDaysChange(item)}
                                        checked={item?.group_id ? true : false}
                                        icon={
                                            <p className="h-[60px] w-[70px] flex items-center justify-center">
                                                {item.label}
                                            </p>
                                        }
                                        checkedIcon={
                                            <p
                                                className="h-[60px] w-[70px] flex items-center justify-center 
                                                rounded-full border-2 border-blue-900"
                                            >
                                                {item.label}
                                            </p>
                                        }
                                    />
                                )}
                            />
                        );
                    })}
                </div>
                {errors?.working_days && (
                    <Typography className="text-sm mt-2 text-red-600">
                        {errors?.working_days?.message}
                    </Typography>
                )}
            </div>

        </div>
        
        <Typography className="font-medium my-10">Address Information</Typography>
        <div className="grid gap-10 lg:grid-cols-2">
            
            <Controller
                name="pincode"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        name="pincode"
                        label="Pincode"
                        onChange={(e) => {
                            field.onChange(e)
                            getPincodes(e.target.value);
                            // handleChange(e);
                          }}
                        error={errors?.pincode?.message || ""}
                        helperText={errors?.pincode?.message || ""}
                    />
                )}
            /> 
            <Controller
            name="area"
            defaultValue=""
            control={control}
            render={({ field: { onChange, value } }) => (
                <Autocomplete
                    className="mx-4 mt-8 mb-16"
                    onChange={(event, item) => {
                        onChange(item);
                        setValue("area", item);
                    }}
                    value={value}
                    options={area}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            label="Area"
                            error={errors?.area || ""}
                            helperText={errors?.area?.id?.message || ""}
                        />
                    )}
                />
            )}
        />

            <Controller
                name="country"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label="Country"
                        disabled
                        error={errors?.country?.message || ""}
                        helperText={errors?.country?.message || ""}
                    />
                )}
            />

            <Controller
                name="state"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label="State"
                        disabled
                        error={errors?.state?.message || ""}
                        helperText={errors?.state?.message || ""}
                    />
                )}
            />

                <Controller
                    name="city"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            label="City"
                            disabled
                            error={errors?.city?.message || ""}
                            helperText={errors?.city?.message || ""}
                        />
                    )}
                />
            
           
                <Controller
                    name="tehsil"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            label="Tehsil"
                            error={errors?.tehsil?.message || ""}
                            helperText={errors?.tehsil?.message || ""}
                        />
                    )}
                />
 <Controller
                name="ward_no"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label="Ward No"
                        error={errors?.ward_no?.message || ""}
                        helperText={errors?.ward_no?.message || ""}
                    />
                )}
            />

            <Controller
                name="sector"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label="Sector Number"
                        error={errors?.sector?.message || ""}
                        helperText={errors?.sector?.message || ""}
                    />
                )}
            />
             <Controller
                name="shop_no"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="number"
                        InputProps={{
                            inputProps: {
                                min: 0,
                                inputMode: 'numeric',
                            },
                            onKeyPress: handleKeyPress,
                        }}
                        label="Shop no/House no/Office no"
                        error={errors?.shop_no?.message || ""}
                        helperText={errors?.shop_no?.message || ""}
                    />
                )}
            />
            <Controller
                name="street_name"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label="Street Name"
                        error={errors?.street_name?.message || ""}
                        helperText={errors?.street_name?.message || ""}
                    />
                )}
            />
            <Controller
                name="street_no"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label="Street Number"
                        error={errors?.street_no?.message || ""}
                        helperText={errors?.street_no?.message || ""}
                    />
                )}
            />

            <Controller
                name="status"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("status", item);
                        }}
                        value={value}
                        options={[
                            { id: "Active", label: "Active" },
                            { id: "Inactive", label: "Inactive" },
                        ]}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Status"
                                error={errors?.status || ""}
                                helperText={errors?.status?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />

       

           

           
          
        </div>
        </>
    )
}

export default BasicInformation