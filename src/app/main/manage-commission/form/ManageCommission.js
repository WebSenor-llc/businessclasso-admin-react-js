import React, { useEffect, useState } from "react";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Create } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import ListTable from "app/shared-components/table/ListTable";
import { AppBar, Autocomplete, Button, Card, CardContent, CardHeader, Checkbox, CircularProgress, FormControlLabel, TextField, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import ApiService from "src/app/services/apiService";
import apiService from "src/app/services/apiService/apiService";
import { ManageCommissionSchema } from "./schema";
import { banners_option, other_platform_opt, status_otp, type_opt } from "./fields_options";
import clsx from "clsx";
import store from "app/store/index";
import { id } from "date-fns/locale";
import AdsClickIcon from '@mui/icons-material/AdsClick';
const defaultValues = {
    type: { id: "", label: "" },
    action_type: { id: "", label: "" },
    status: { id: "Active", label: "Active" },
}
function ManageCommission() {
    const [currenType, setCurrentType] = useState('');
    const [loading,setLoading]=useState(false)
    const [actionType, setActionType] = useState({
        other_platform: false,
        multiple_banner: false,
        banner: true,
        video: false
    })
    const [form, setForm] = useState({
        Other_platforms: {},
        Banners: {},
        Banner: {},
        Video: {}
    });
    const [errors, setErrors] = useState({
        Other_platforms: {},
        Banners: {},
        Banner: {},
        Video: {}
    });
    const { handleSubmit, setValue, control, } =
        useForm({
            mode: "onChange",
            defaultValues,
            /*  resolver: yupResolver(ManageCommissionSchema) */
        })

    const onSubmit = async (data, action_type, type) => {
        setLoading(true)
        const _form = new FormData()
  
        if (data === undefined || data === "") {
            setLoading(false)
            setErrors({ ...errors, [`${type}`]: { ...errors[`${type}`], [`${action_type}`]: { amount: 'Rate is required.', other_fee: 'Other fee is required.', admin_fee: 'Admin Commission is required.', status: 'Status is required.', commission: "User Commission is required" } } })
        }else if(data!==undefined&&(data?.other_fee===undefined||data?.commission===undefined||data?.admin_fee===undefined||data?.amount===undefined||data?.status===undefined)){
            setLoading(false)
            const err={...errors};
            if(data?.other_fee===undefined){
                err[`${type}`]={...err[`${type}`],[`${action_type}`]:{...err[`${type}`][`${action_type}`],other_fee:'Other Fee is required.'}}
            }
            if(data?.amount===undefined){
                err[`${type}`]={...err[`${type}`],[`${action_type}`]:{...err[`${type}`][`${action_type}`],amount:'Rate is required.'}}
            }
            if(data?.admin_fee===undefined){
                err[`${type}`]={...err[`${type}`],[`${action_type}`]:{...err[`${type}`][`${action_type}`],admin_fee:'Admin Commission is required.'}}
            }
            if(data?.commission===undefined){
                err[`${type}`]={...err[`${type}`],[`${action_type}`]:{...err[`${type}`][`${action_type}`],commission:'User Commission is required.'}}
            }
            if(data?.status===undefined){
                err[`${type}`]={...err[`${type}`],[`${action_type}`]:{...err[`${type}`][`${action_type}`],status:'Status is required.'}}
            }
            setErrors(err)

        } else if ((errors[type][action_type]&&Object.keys(errors[type][action_type]).length === 0)||(errors[type]&&Object.keys(errors[type]).length === 0)) {
            _form.append('other_fee', data?.other_fee)
            _form.append('commission', data?.commission)
            _form.append('admin_fee', data?.admin_fee)
            _form.append('amount', data?.amount)
            _form.append('status', data?.status)
            _form.append('action_type', action_type)
            _form.append('type', type)

            if (data.id) {
                _form.append("_method", "PUT");

                await ApiService
                    .updateMasterCommission(data.id, _form)
                    .then((res) => {
                        if (res.code === 200) {
                            store.dispatch(
                                showMessage({
                                    message: "Commission Updated Successfully",
                                    variant: "success",
                                })
                            )
                        }
                    })
                    .catch((error) => console.log(error))
                    .finally(() => setLoading(false)
                    );
            } else {
                await apiService
                    .addMasterCommission(_form)
                    .then((res) => {
                        if (res.code === 200) {
                            store.dispatch(
                                showMessage({
                                    message: "Commission Created Successfully",
                                    variant: "success",
                                })
                            );

                        }else{
                            setLoading(false)
                        }
                    })
                    .catch((error) => console.log(error))
                    .finally(() => setLoading(false)
                    );
            }

        }
    };
    const getData = () => {
        apiService.getCommissionData().then(res => {
            if (res.code === 200) {
                if (res.data.length > 0) {
                    let option = {};
                    res.data.map((item) => {
                        option[item.type] = { ...option[item.type], [`${item.action_type}`]: { ...item } }
                    })
                    setForm(option)
                }
            }
        })
    }
    useEffect(() => {
        getData();
    }, [])

    return (
        <React.Fragment>
            <FusePageCarded
                classes={{
                    content: "flex",
                    contentCard: "overflow-hidden",
                    header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
                }}
                header={
                    <React.Fragment>
                        <CommonListHeader
                            title={"Commission Management"}
                        />
                    </React.Fragment>
                }
                content={
                    <div className="py-20 px-24 gap-10 flex flex-col">
                        {/* *************************Multiple Banner/Banner/Video******************************* */}
                        {type_opt.map((child, index) => (
                            <>
                                <div  onClick={() => { setActionType({ ...actionType, [child.id.toLowerCase()]: !actionType[child.id.toLowerCase()] }) }} className='bg-[#838383] text-white p-14 py-20 text-15 rounded cursor-pointer'   ><AdsClickIcon className='mx-4'/>{child.label}</div>
                                <div className="grid md:grid-cols-2 gap-28 grid-cols-1 bg-grey-200 px-14 -mt-10">
                                    {actionType[child.id.toLowerCase()] === true &&
                                        <>
                                            <Card className="my-14">
                                                <CardHeader title={'View'} color="primary" sx={{ fontSize: "18px" }} className="bg-[#006565] text-white text-md">
                                                </CardHeader>
                                                <CardContent>
                                                    <div className="grid md:grid-cols-2 grid-cols-1">

                                                        <Controller
                                                            name="amount"
                                                            defaultValue=""
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    value={form[child.id] ? form[child.id]['view']?.amount : ""}
                                                                    onChange={(e) => {
                                                                        delete errors[child.id]['view']?.amount;
                                                                        if (form[child.id] && form[child.id]['view']) {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['view']: { ...form[child.id]['view'], amount: e.target.value } } })
                                                                        } else {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['view']: { amount: e.target.value } } })
                                                                        }

                                                                    }}
                                                                    InputLabelProps={{
                                                                        shrink: true,
                                                                      }}
                                                                    className="mx-4 mt-8 mb-16"
                                                                    type="number"
                                                                    variant="outlined"
                                                                    label="Rate(To be seen to be Vendor)"
                                                                    error={errors[child.id] && errors[child.id]['view'] ? errors[child.id]['view']?.amount : ""}
                                                                    helperText={errors[child.id] && errors[child.id]['view'] ? errors[child.id]['view']?.amount : ""}
                                                                />
                                                            )}
                                                        />

                                                        <Controller
                                                            name="admin_fee"
                                                            defaultValue=""
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    className="mx-4 mt-8 mb-16"
                                                                    value={form[child.id] ? form[child.id]['view']?.admin_fee : ""}
                                                                    onChange={(e) => {
                                                                        delete errors[child.id]['view']?.admin_fee;
                                                                        if (form[child.id] && form[child.id]['view']) {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['view']: { ...form[child.id]['view'], admin_fee: e.target.value } } })
                                                                        } else {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['view']: { admin_fee: e.target.value } } })
                                                                        }
                                                                    }}
                                                                    InputLabelProps={{
                                                                        shrink: true,
                                                                      }}
                                                                    type="number"
                                                                    variant="outlined"
                                                                    label="Admin Commission"
                                                                    error={errors[child.id] && errors[child.id]['view'] ? errors[child.id]['view']?.admin_fee : ""}
                                                                    helperText={errors[child.id] && errors[child.id]['view'] ? errors[child.id]['view']?.admin_fee : ""}
                                                                />
                                                            )}
                                                        />

                                                        <Controller
                                                            name="commission"
                                                            defaultValue=""
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    className="mx-4 mt-8 mb-16"
                                                                    type="number"
                                                                    value={form[child.id] ? form[child.id]['view']?.commission : ""}
                                                                    onChange={(e) => {
                                                                        delete errors[child.id]['view']?.commission;
                                                                        if (form[child.id] && form[child.id]['view']) {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['view']: { ...form[child.id]['view'], commission: e.target.value } } })
                                                                        } else {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['view']: { commission: e.target.value } } })
                                                                        }
                                                                    }}
                                                                    InputLabelProps={{
                                                                        shrink: true,
                                                                      }}
                                                                    variant="outlined"
                                                                    label="User Commission"
                                                                    error={errors[child.id] && errors[child.id]['view'] ? errors[child.id]['view']?.commission : ""}
                                                                    helperText={errors[child.id] && errors[child.id]['view'] ? errors[child.id]['view']?.commission : ""}
                                                                />
                                                            )}
                                                        />


                                                        <Controller
                                                            name="other_fee"
                                                            defaultValue=""
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    className="mx-4 mt-8 mb-16"
                                                                    type="number"
                                                                    value={form[child.id] ? form[child.id]['view']?.other_fee : ""}
                                                                    onChange={(e) => {
                                                                        delete errors[child.id]['view']?.other_fee;
                                                                        if (form[child.id] && form[child.id]['view']) {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['view']: { ...form[child.id]['view'], other_fee: e.target.value } } })
                                                                        } else {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['view']: { other_fee: e.target.value } } })
                                                                        }
                                                                    }}
                                                                    InputLabelProps={{
                                                                        shrink: true,
                                                                      }}
                                                                    variant="outlined"
                                                                    label="Other Fee"
                                                                    error={errors[child.id] && errors[child.id]['view'] ? errors[child.id]['view']?.other_fee : ""}
                                                                    helperText={errors[child.id] && errors[child.id]['view'] ? errors[child.id]['view']?.other_fee : ""}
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
                                                                    onChange={(event, el) => {
                                                                        onChange(el);
                                                                        setValue("status", el);
                                                                        delete errors[child.id]['view']?.status;
                                                                        if (form[child.id] && form[child.id]['view']) {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['view']: { ...form[child.id]['view'], status: el.id } } })
                                                                        } else {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['view']: { ...form[child.id]['view'], status: el.id } } })
                                                                        }
                                                                    }}
                                                                    value={form[child.id] && form[child.id]['view'] && form[child.id]['view'].status ? { id: form[child.id] ? form[child.id]['view']?.status : "", label: form[child.id] ? form[child.id]['view']?.status : "" } : ""}
                                                                    options={status_otp}
                                                                    variant="outlined"
                                                                    renderInput={(params) => (
                                                                        <TextField
                                                                            {...params}
                                                                            label="Status"
                                                                            error={errors[child.id] && errors[child.id]['view'] ? errors[child.id]['view']?.status : ""}
                                                                            helperText={errors[child.id] && errors[child.id]['view'] ? errors[child.id]['view']?.status : ""}
                                                                        />
                                                                    )}
                                                                />
                                                            )}
                                                        />

                                                    </div>
                                                    <Button type="submit" onClick={() => { onSubmit(form[child.id] ? form[child.id]['view'] : "", 'view', child.id); setCurrentType(child.id) }} variant="contained" className="text-white w-fit flex items-center float-right mb-10" color="secondary">{loading?<CircularProgress size={18} style={{height:18,width:18}} />:"Submit"}</Button>
                                                </CardContent>
                                            </Card>
                                            <Card className="my-14">
                                                <CardHeader title={'Share'} color="primary" sx={{ fontSize: "18px" }} className="bg-[#006565] text-white text-md">
                                                </CardHeader>
                                                <CardContent>
                                                    <div className="grid md:grid-cols-2 grid-cols-1">

                                                        <Controller
                                                            name="amount"
                                                            defaultValue=""
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    value={form[child.id] ? form[child.id]['share']?.amount : ""}
                                                                    onChange={(e) => {
                                                                        delete errors[child.id]['share']?.amount;
                                                                        if (form[child.id] && form[child.id]['share']) {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['share']: { ...form[child.id]['share'], amount: e.target.value } } })
                                                                        } else {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['share']: { amount: e.target.value } } })
                                                                        }

                                                                    }}
                                                                    InputLabelProps={{
                                                                        shrink: true,
                                                                      }}
                                                                    className="mx-4 mt-8 mb-16"
                                                                    type="number"
                                                                    variant="outlined"
                                                                    label="Rate(To be seen to be Vendor)"
                                                                    error={errors[child.id] && errors[child.id]['share'] ? errors[child.id]['share']?.amount : ""}
                                                                    helperText={errors[child.id] && errors[child.id]['share'] ? errors[child.id]['share']?.amount : ''}
                                                                />
                                                            )}
                                                        />

                                                        <Controller
                                                            name="admin_fee"
                                                            defaultValue=""
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    className="mx-4 mt-8 mb-16"
                                                                    value={form[child.id] ? form[child.id]['share']?.admin_fee : ""}
                                                                    onChange={(e) => {
                                                                        delete errors[child.id]['share']?.admin_fee;
                                                                        if (form[child.id] && form[child.id]['share']) {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['share']: { ...form[child.id]['share'], admin_fee: e.target.value } } })
                                                                        } else {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['share']: { admin_fee: e.target.value } } })
                                                                        }
                                                                    }}
                                                                    InputLabelProps={{
                                                                        shrink: true,
                                                                      }}
                                                                    type="number"
                                                                    variant="outlined"
                                                                    label="Admin Commission"
                                                                    error={errors[child.id] && errors[child.id]['share'] ? errors[child.id]['share']?.admin_fee : ""}
                                                                    helperText={errors[child.id] && errors[child.id]['share'] ? errors[child.id]['share']?.admin_fee : ""}
                                                                />
                                                            )}
                                                        />

                                                        <Controller
                                                            name="commission"
                                                            defaultValue=""
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    className="mx-4 mt-8 mb-16"
                                                                    type="number"
                                                                    value={form[child.id] ? form[child.id]['share']?.commission : ""}
                                                                    onChange={(e) => {
                                                                        delete errors[child.id]['share']?.commission;
                                                                        if (form[child.id] && form[child.id]['share']) {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['share']: { ...form[child.id]['share'], commission: e.target.value } } })
                                                                        } else {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['share']: { commission: e.target.value } } })
                                                                        }
                                                                    }}
                                                                    InputLabelProps={{
                                                                        shrink: true,
                                                                      }}
                                                                    label="User Commission"
                                                                    variant="outlined"
                                                                    error={errors[child.id] && errors[child.id]['share'] ? errors[child.id]['share']?.commission : ""}
                                                                    helperText={errors[child.id] && errors[child.id]['share'] ? errors[child.id]['share']?.commission : ""}
                                                                />
                                                            )}
                                                        />



                                                        <Controller
                                                            name="other_fee"
                                                            defaultValue=""
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    value={form[child.id] ? form[child.id]['share']?.other_fee : ""}
                                                                    onChange={(e) => {
                                                                        delete errors[child.id]['share']?.other_fee;
                                                                        if (form[child.id] && form[child.id]['share']) {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['share']: { ...form[child.id]['share'], other_fee: e.target.value } } })
                                                                        } else {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['share']: { other_fee: e.target.value } } })
                                                                        }
                                                                    }}
                                                                    InputLabelProps={{
                                                                        shrink: true,
                                                                      }}
                                                                    className="mx-4 mt-8 mb-16"
                                                                    type="number"
                                                                    variant="outlined"
                                                                    label="Other Fee"
                                                                    error={errors[child.id] && errors[child.id]['share'] ? errors[child.id]['share']?.other_fee : ""}
                                                                    helperText={errors[child.id] && errors[child.id]['share'] ? errors[child.id]['share']?.other_fee : ""}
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
                                                                    onChange={(event, el) => {
                                                                        onChange(el);
                                                                        setValue("status", el);
                                                                        delete errors[child.id]['share'].status;
                                                                        if (form[child.id] && form[child.id]['share']) {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['share']: { ...form[child.id]['share'], status: el.id } } })
                                                                        } else {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], ['share']: { status: el.id } } })
                                                                        }
                                                                    }}
                                                                    
                                                                    value={form[child.id] && form[child.id]['share'] && form[child.id]['share'].status ? { id: form[child.id] ? form[child.id]['share']?.status : "", label: form[child.id] ? form[child.id]['share']?.status : "" } : ""}
                                                                    variant="outlined"
                                                                    options={status_otp}
                                                                    renderInput={(params) => (
                                                                        <TextField
                                                                            {...params}
                                                                            label="Status"
                                                                           
                                                                            error={errors[child.id] && errors[child.id]['share'] ? errors[child.id]['share']?.status : ""}
                                                                            helperText={errors[child.id] && errors[child.id]['share'] ? errors[child.id]['share']?.status : ""}
                                                                        />
                                                                    )}
                                                                />
                                                            )}
                                                        />
                                                    </div>
                                                    <Button type="submit" onClick={() => { onSubmit(form[child.id] ? form[child.id]['share'] : "", 'share', child.id); setCurrentType('multiple_banner') }} variant="contained" className="text-white w-fit flex items-center float-right mb-10" color="secondary">{loading?<CircularProgress size={18} style={{height:18,width:18}} />:"Submit"}</Button>
                                                </CardContent>
                                            </Card>
                                        </>
                                    }
                                </div>
                            </>))}
                        {/* *********************Other Platforms************************ */}
                        <div  onClick={() => { setActionType({ ...actionType, other_platform: !actionType.other_platform }) }}  className='bg-[#838383] text-white p-14 py-20 text-15 rounded cursor-pointer'  ><AdsClickIcon className='mx-4'/>Other Platforms Ads</div>
                        <div className="grid md:grid-cols-2 gap-28 grid-cols-1  bg-grey-200 -mt-10 px-14">
                            {actionType.other_platform === true && other_platform_opt.map((item, index) => (
                                <Card key={index} className='my-14 '>
                                    <CardHeader title={item.label} color="primary" sx={{ fontSize: "18px" }} className="bg-[#006565] text-white text-md">
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid md:grid-cols-2 grid-cols-1">
                                            <Controller
                                                name="amount"
                                                /* defaultValue="" */
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}

                                                        value={form?.Other_platforms ? form?.Other_platforms[item.id]?.amount : ""}
                                                        onChange={(e) => {
                                                            delete errors?.Other_platforms[item.id]?.amount;
                                                            setForm({ ...form, Other_platforms: { ...form.Other_platforms, [item.id]: { ...form.Other_platforms[item.id], amount: e.target.value } } })
                                                        }}
                                                        className="mx-4 mt-8 mb-16"
                                                        type="number"
                                                        label="Rate(To be seen to be Vendor)"
                                                        variant="outlined"
                                                        InputLabelProps={{
                                                            shrink: true,
                                                          }}
                                                        error={errors?.Other_platforms ? errors?.Other_platforms[item.id]?.amount : ""}
                                                        helperText={errors?.Other_platforms ? errors?.Other_platforms[item.id]?.amount : ""}
                                                    />
                                                )}
                                            />

                                            <Controller
                                                name="admin_fee"
                                                defaultValue=""
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}

                                                        value={form?.Other_platforms ? form?.Other_platforms[item.id]?.admin_fee : ""}
                                                        onChange={(e) => {
                                                            delete errors?.Other_platforms[item.id]?.admin_fee;
                                                            setForm({ ...form, Other_platforms: { ...form.Other_platforms, [item.id]: { ...form.Other_platforms[item.id], admin_fee: e.target.value } } })
                                                        }}
                                                        className="mx-4 mt-8 mb-16"
                                                        type="number"
                                                        variant="outlined"
                                                        label="Admin Commission"
                                                        InputLabelProps={{
                                                            shrink: true,
                                                          }}
                                                        error={errors?.Other_platforms ? errors?.Other_platforms[item.id]?.admin_fee : ""}
                                                        helperText={errors?.Other_platforms ? errors?.Other_platforms[item.id]?.admin_fee : ""}
                                                    />
                                                )}
                                            />

                                            <Controller
                                                name="commission"
                                                defaultValue=""
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}

                                                        value={form?.Other_platforms ? form?.Other_platforms[item.id]?.commission : ""}
                                                        onChange={(e) => {
                                                            delete errors?.Other_platforms[item.id]?.commission;
                                                            setForm({ ...form, Other_platforms: { ...form.Other_platforms, [item.id]: { ...form.Other_platforms[item.id], commission: e.target.value } } })
                                                        }}
                                                        className="mx-4 mt-8 mb-16"
                                                        type="number"
                                                        variant="outlined"
                                                        label="User Commission"
                                                        InputLabelProps={{
                                                            shrink: true,
                                                          }}
                                                        error={errors?.Other_platforms ? errors?.Other_platforms[item.id]?.commission : ""}
                                                        helperText={errors?.Other_platforms ? errors?.Other_platforms[item.id]?.commission : ""}
                                                    />
                                                )}
                                            />
                                            <Controller
                                                name="other_fee"
                                                defaultValue=""
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}

                                                        value={form?.Other_platforms ? form?.Other_platforms[item.id]?.other_fee : ""}
                                                        onChange={(e) => {
                                                            delete errors?.Other_platforms[item.id]?.other_fee;
                                                            setForm({ ...form, Other_platforms: { ...form.Other_platforms, [item.id]: { ...form.Other_platforms[item.id], other_fee: e.target.value } } })
                                                        }}
                                                        className="mx-4 mt-8 mb-16"
                                                        type="number"
                                                        label="Other Fee"
                                                        variant="outlined"
                                                        InputLabelProps={{
                                                            shrink: true,
                                                          }}
                                                        error={errors?.Other_platforms ? errors?.Other_platforms[item.id]?.other_fee : ""}
                                                        helperText={errors?.Other_platforms ? errors?.Other_platforms[item.id]?.other_fee : ""}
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

                                                        onChange={(event, el) => {
                                                            onChange(el);
                                                            console.log(el)
                                                            setValue("status", el);
                                                            delete errors?.Other_platforms[item.id]?.status;
                                                            setForm({ ...form, Other_platforms: { ...form.Other_platforms, [item.id]: { ...form.Other_platforms[item.id], status: el.id } } })
                                                        }}
                                                        value={form?.Other_platforms[item.id] && form?.Other_platforms[item.id].status ? { id: form?.Other_platforms ? form?.Other_platforms[item.id]?.status : "", label: form?.Other_platforms ? form?.Other_platforms[item.id]?.status : "" } : ""}
                                                        options={status_otp}
                                                        variant="outlined"
                                                        renderInput={(params) => (
                                                            <TextField
                                                                {...params}
                                                                label="Status"
                                                                error={errors?.Other_platforms ? errors?.Other_platforms[item.id]?.status : ""}
                                                                helperText={errors?.Other_platforms ? errors?.Other_platforms[item.id]?.status : ""}
                                                            />
                                                        )}
                                                    />
                                                )}
                                            />


                                        </div>
                                        <Button type="submit" onClick={() => { setCurrentType(item?.id); onSubmit(form?.Other_platforms ? form?.Other_platforms[item.id] : "", item?.id, 'Other_platforms') }} variant="contained" className="text-white w-fit flex items-center float-right mb-10" color="secondary">{loading?<CircularProgress size={18} style={{height:18,width:18}} />:"Submit"}</Button>

                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                        {/* ****************************************************************** */}
                      
                    </div>
                }
            />
        </React.Fragment>
    );
}

export default ManageCommission;
