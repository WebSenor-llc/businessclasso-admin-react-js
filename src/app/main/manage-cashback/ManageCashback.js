import FusePageCarded from "@fuse/core/FusePageCarded";
import SavingsIcon from '@mui/icons-material/Savings';
import { Button, Card, CardContent, CardHeader, CircularProgress, TextField } from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";
import hasActionPermission from "src/utils/hasActionPermission";

export default function ManageCashback() {
    const allPermissions = useSelector(({ auth }) => auth.permissions)
    const [hasPermission, setHasPermission] = useState(false)
    const dispatch = useDispatch()
    const navigate = useNavigate();
    const [form, setForm] = useState({
        after_sale: {},
        after_review: {},
        b2b_after_sale: {},
        todo_list: {}
    })
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState('')
    const [errors, setErrors] = useState({
        after_sale: {},
        after_review: {},
        b2b_after_sale: {},
        todo_list: {}
    })
    const { handleSubmit, setValue, control, } =
        useForm({
            mode: "onChange",
            /*  resolver: yupResolver(ManageCommissionSchema) */
        })
    const type_opt = [
        { id: "after_sale", label: "Manage Sell Cashback" },
        { id: "after_review", label: "Manage Review Cashback" },
        { id: "ads_agent", label: "Ads Cashback" },
        { id: "todo_list", label: "Manage Today List Cashback" },
        { id: "b2b_after_sale", label: "Manage B2B Sell Cashback" },
    ]

    const getData = () => {
        apiService.getCashbackData().then(res => {
            if (res.code === 200) {
                if (res.data?.data?.length > 0) {
                    let option = {};
                    res.data?.data.map((item) => {
                        option[item.type] = item
                    })
                    setForm(option)
                }
            }
        })
    }
    useEffect(() => {
        getData();
        if (hasActionPermission("admin_cashback_update", allPermissions)) {
            setHasPermission(true)
        }
    }, [])

    const onSubmit = async (data, type) => {
        setLoading(true)
        const _form = new FormData()
        _form.append('referral', data?.referral || 0)
        _form.append('customer', data?.customer || 0)
        _form.append('admin', data?.admin || 0)
        _form.append('agent', data?.agent || 0)
        _form.append('type', type);
        _form.append('customer_cashback_duration', data?.customer_cashback_duration || 0)
        _form.append('vendor_cashback_duration', data?.vendor_cashback_duration || 0)
        _form.append('_method', 'PUT')

        apiService
            .updateMasterCashback(data?.id, _form)
            .then((res) => {
                if (res?.code === 200) {
                    // navigate("/apps/manage-printing/list");
                    if (type == 'after_sale') {
                        const _payload = new FormData()
                        _payload.append("customer", form['after_review'].customer)
                        _payload.append("type", "after_review")
                        _payload.append("_method", "PUT")
                        apiService
                            .updateMasterCashback(form['after_review'].id, _payload).then(_res => {
                                dispatch(
                                    showMessage({
                                        message: "Master cashback updated successfully",
                                        variant: "success",
                                    })
                                );
                                setSelected('')
                            }).catch(err => console.log(err))
                    }
                    getData()
                    dispatch(
                        showMessage({
                            message: "Master cashback updated successfully",
                            variant: "success",
                        })
                    );
                    setSelected('')
                }
            })
            .catch((error) => {
                setSelected('')
                /*  if (code.error === 422) {
                     setErrors(error.errors);
                 } */
            })
            .finally(() => setLoading(false));
    };

    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };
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
                            title={"Cashback Management"}
                            navigateBack={() => { navigate(-1) }}
                        />
                    </React.Fragment>
                }
                content={
                    <div className=" gap-10 flex  flex-col p-14">
                        {/* *************************Multiple Banner/Banner/Video******************************* */}
                        <div className="grid grid-cols-2 gap-28 bg-grey-200 p-20  -mt-10">
                            {type_opt.map((child, index) => (
                                <>
                                    <>
                                        <Card className="my-14">
                                            <CardHeader title={<div><SavingsIcon className='mx-4 text-32 -mt-4 bg-primary-color' />{child.label}</div>} sx={{ fontSize: "18px" }} className="bg-primary-color  text-white text-md">
                                            </CardHeader>
                                            <CardContent>
                                                <div className="grid md:grid-cols-2 grid-cols-1">
                                                    {child?.id != 'after_review' && child?.id != 'ads_agent' && <Controller
                                                        name="admin"
                                                        defaultValue=""
                                                        control={control}
                                                        render={({ field }) => (
                                                            <TextField
                                                                {...field}
                                                                className="mx-4 mt-8 mb-16"
                                                                value={form[child.id] ? form[child.id]?.admin : ""}
                                                                onChange={(e) => {
                                                                    delete errors[child.id]?.admin;
                                                                    const isValidInput = /^\d+(\.\d{0,2})?$/.test(e.target.value);
                                                                    if (isValidInput||e.target.value === '' || e.target.value === '.') {
                                                                        let states = { ...form };
                                                                        if (e.target.value <= 100) {
                                                                            form[child.id].admin = e.target.value;
                                                                            if (child?.id === 'after_sale') {
                                                                                form[child?.id].customer = (Math.abs(100 - e.target.value - (parseInt(form['after_sale'].referral) || 0))).toFixed(2)
                                                                                // states['after_review'].customer = Math.abs(100 - ((parseInt(form['after_sale'].admin) || 0) + (parseInt(form['after_sale']?.customer) || 0)))
                                                                            } else if (child?.id == "b2b_after_sale"){
                                                                                form[child?.id].customer = (Math.abs(100 - e.target.value - (parseInt(form['b2b_after_sale'].referral) || 0))).toFixed(2)
                                                                            }
                                                                            else {
                                                                                form[child?.id].customer = (100 - e.target.value).toFixed(2)
                                                                            }
                                                                            if (e.target.value === "0" || !e.target.value) {
                                                                                form[child.id].agent = 0;
                                                                            } else {
                                                                                form[child.id].agent = '';
                                                                            }
                                                                        }
                                                                        setForm(states)
                                                                    }
                                                                }}
                                                                InputLabelProps={{
                                                                    shrink: true,
                                                                }}
                                                                InputProps={{
                                                                    inputProps: {
                                                                        min: 0,
                                                                        inputMode: 'numeric',
                                                                    },
                                                                    onKeyPress: handleKeyPress,
                                                                }}
                                                                type="number"
                                                                variant="outlined"
                                                                label="Admin Cashback (In %)"
                                                                error={errors[child.id] ? errors[child.id]?.admin : ""}
                                                                helperText={errors[child.id] ? errors[child.id]?.admin : ""}
                                                            />
                                                        )}
                                                    />}

                                                    {child.id !== 'ads_agent' && <Controller
                                                        name="customer"
                                                        defaultValue=""
                                                        control={control}
                                                        render={({ field }) => (
                                                            <TextField
                                                                {...field}
                                                                className="mx-4 mt-8 mb-16"
                                                                type="number"
                                                                value={form[child.id] ? form[child.id]?.customer : ""}
                                                                onChange={(e) => {
                                                                    delete errors[child.id]?.customer;
                                                                    const isValidInput = /^\d+(\.\d{0,2})?$/.test(e.target.value);
                                                                    let states = { ...form }
                                                                    if (isValidInput||e.target.value === '' || e.target.value === '.') {
                                                                        if (child?.id == 'after_sale') {
                                                                            form['after_review'].customer = (Math.abs(100 - ((parseInt(e.target.value) || 0) + (parseInt(form['after_sale']?.admin) || 0)))).toFixed(2)
                                                                        }
                                                                        if (child.id === 'after_review' && e.target.value <= 100) {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], customer: e.target.value } })
                                                                        }
                                                                        if(child?.id == "b2b_after_sale"){
                                                                            form['after_review'].customer = (Math.abs(100 - ((parseInt(e.target.value) || 0) + (parseInt(form['b2b_after_sale']?.admin) || 0)))).toFixed(2)
                                                                        }
                                                                    }
                                                                }}
                                                                InputLabelProps={{
                                                                    shrink: true,
                                                                }}
                                                                InputProps={{
                                                                    inputProps: {
                                                                        min: 0,
                                                                        inputMode: 'numeric',
                                                                    },
                                                                    onKeyPress: handleKeyPress,
                                                                }}
                                                                disabled={
                                                                    child?.id !== "after_review" ? true : false
                                                                }
                                                                variant="outlined"
                                                                label="Customer Cashback (In %)"
                                                                error={errors[child.id] ? errors[child.id]?.customer : ""}
                                                                helperText={errors[child.id] ? errors[child.id]?.customer : ""}
                                                            />
                                                        )}
                                                    />}
                                                    {child.id !== 'todo_list' && child?.id != 'after_review' && <Controller
                                                        name="agent"
                                                        defaultValue=""
                                                        control={control}
                                                        render={({ field }) => (
                                                            <TextField
                                                                {...field}
                                                                className="mx-4 mt-8 mb-16"
                                                                type="number"
                                                                value={form[child.id] ? form[child.id]?.agent : ""}
                                                                onChange={(e) => {
                                                                    delete errors[child.id]?.agent;
                                                                    const isValidInput = /^\d+(\.\d{0,2})?$/.test(e.target.value);
                                                                    if ((isValidInput||e.target.value === '' || e.target.value === '.') && e.target.value <= 100) {
                                                                        setForm({ ...form, [child.id]: { ...form[child.id], agent: e.target.value } })
                                                                    }
                                                                }}
                                                                InputLabelProps={{
                                                                    shrink: true,
                                                                }}
                                                                InputProps={{
                                                                    inputProps: {
                                                                        min: 0,
                                                                        inputMode: 'numeric',
                                                                    },
                                                                    onKeyPress: handleKeyPress,
                                                                }}
                                                                variant="outlined"
                                                                // disabled={form[child.id] ? form[child.id]?.agent === 0 ? true : false : false}
                                                                label="Promoters Cashback (In %)"
                                                                error={errors[child.id] ? errors[child.id]?.agent : ""}
                                                                helperText={errors[child.id] ? errors[child.id]?.agent : ""}
                                                            />
                                                        )}
                                                    />}

                                                    {child.id !== 'todo_list' && child?.id != 'after_review' && child.id !== 'ads_agent' && <Controller
                                                        name="referral"
                                                        defaultValue=""
                                                        control={control}
                                                        render={({ field }) => (
                                                            <TextField
                                                                {...field}
                                                                className="mx-4 mt-8 mb-16"
                                                                type="number"
                                                                value={form[child.id] ? form[child.id]?.referral : ""}
                                                                onChange={(e) => {
                                                                    delete errors[child.id]?.referral;
                                                                    const isValidInput = /^\d+(\.\d{0,2})?$/.test(e.target.value);
                                                                    if ((isValidInput||e.target.value === '' || e.target.value === '.') && e.target.value <= (100 - parseInt(form[child?.id]?.admin))) {
                                                                        setForm({ ...form, [child.id]: { ...form[child.id], referral: e.target.value, customer: (child.id === 'after_sale' || child?.id == "b2b_after_sale") ? (Math.abs((100 - Number(form[child?.id]?.admin)) - (Number(e.target.value)))).toFixed(2) : form[child?.id]?.customer } })
                                                                    }

                                                                }}
                                                                InputLabelProps={{
                                                                    shrink: true,
                                                                }}
                                                                InputProps={{
                                                                    inputProps: {
                                                                        min: 0,
                                                                        inputMode: 'numeric',
                                                                    },
                                                                    onKeyPress: handleKeyPress,
                                                                }}
                                                                variant="outlined"
                                                                label="Referral Cashback (In %)"
                                                                error={errors[child.id] ? errors[child.id]?.referral : ""}
                                                                helperText={errors[child.id] ? errors[child.id]?.referral : ""}
                                                            />
                                                        )}
                                                    />}
                                                    {(child.id === "b2b_after_sale" || child.id == 'after_sale') && (
                                                        <>
                                                            <Controller
                                                                name="customer_cashback_duration"
                                                                defaultValue=""
                                                                control={control}
                                                                render={({ field }) => (
                                                                    <TextField
                                                                        {...field}
                                                                        className="mx-4 mt-8 mb-16"
                                                                        type="number"
                                                                        value={form[child.id] ? form[child.id]?.customer_cashback_duration : ""}
                                                                        onChange={(e) => {
                                                                            delete errors[child.id]?.customer_cashback_duration;
                                                                            const isValidInput = /^\d+(\.\d{0,2})?$/.test(e.target.value);
                                                                            if (isValidInput||e.target.value === '' || e.target.value === '.') {
                                                                                setForm({ ...form, [child.id]: { ...form[child.id], customer_cashback_duration: e.target.value } })
                                                                            }
                                                                        }}
                                                                        InputLabelProps={{
                                                                            shrink: true,
                                                                        }}
                                                                        InputProps={{
                                                                            inputProps: {
                                                                                min: 0,
                                                                                inputMode: 'numeric',
                                                                            },
                                                                            onKeyPress: handleKeyPress,
                                                                        }}
                                                                        variant="outlined"
                                                                        label="Promoter Cashback Duration (In Days)"
                                                                        error={errors[child.id] ? errors[child.id]?.customer_cashback_duration : ""}
                                                                        helperText={errors[child.id] ? errors[child.id]?.customer_cashback_duration : ""}
                                                                    />
                                                                )}
                                                            />
                                                        </>
                                                    )}

                                                    {(child?.id === 'after_sale' || child?.id == 'b2b_after_sale') && (
                                                        <Controller
                                                            name="vendor_cashback_duration"
                                                            defaultValue=""
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    className="mx-4 mt-8 mb-16"
                                                                    type="number"
                                                                    value={form[child.id] ? form[child.id]?.vendor_cashback_duration : ""}
                                                                    onChange={(e) => {
                                                                        delete errors[child.id]?.vendor_cashback_duration;
                                                                        const isValidInput = /^\d+(\.\d{0,2})?$/.test(e.target.value);
                                                                        if (isValidInput||e.target.value === '' || e.target.value === '.') {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], vendor_cashback_duration: e.target.value } })
                                                                        }
                                                                    }}
                                                                    InputLabelProps={{
                                                                        shrink: true,
                                                                    }}
                                                                    InputProps={{
                                                                        inputProps: {
                                                                            min: 0,
                                                                            inputMode: 'numeric',
                                                                        },
                                                                        onKeyPress: handleKeyPress,
                                                                    }}
                                                                    variant="outlined"
                                                                    label="Referral Cashback Duration (In Days)"
                                                                    error={errors[child.id] ? errors[child.id]?.vendor_cashback_duration : ""}
                                                                    helperText={errors[child.id] ? errors[child.id]?.vendor_cashback_duration : ""}
                                                                />
                                                            )}
                                                        />
                                                    )}

                                                    {child.id === 'ads_agent' && child?.id != 'after_review' && (
                                                        <Controller
                                                            name="agent_cashback_duration"
                                                            defaultValue=""
                                                            control={control}
                                                            render={({ field }) => (
                                                                <TextField
                                                                    {...field}
                                                                    className="mx-4 mt-8 mb-16"
                                                                    type="number"
                                                                    value={form[child.id] ? form[child.id]?.agent_cashback_duration : ""}
                                                                    onChange={(e) => {
                                                                        delete errors[child.id]?.agent_cashback_duration;
                                                                        const isValidInput = /^\d+(\.\d{0,2})?$/.test(e.target.value);
                                                                        if (isValidInput||e.target.value === '' || e.target.value === '.') {
                                                                            setForm({ ...form, [child.id]: { ...form[child.id], agent_cashback_duration: e.target.value } })
                                                                        }
                                                                    }}
                                                                    InputLabelProps={{
                                                                        shrink: true,
                                                                    }}
                                                                    InputProps={{
                                                                        inputProps: {
                                                                            min: 0,
                                                                            inputMode: 'numeric',
                                                                        },
                                                                        onKeyPress: handleKeyPress,
                                                                    }}
                                                                    variant="outlined"
                                                                    label="Promoters Cashback Duration (In Days)"
                                                                    error={errors[child.id] ? errors[child.id]?.agent_cashback_duration : ""}
                                                                    helperText={errors[child.id] ? errors[child.id]?.agent_cashback_duration : ""}
                                                                />
                                                            )}
                                                        />
                                                    )}

                                                </div>

                                                {hasPermission && (
                                                    <>
                                                        {child?.id != 'after_review' && (
                                                            <Button type="submit" disabled={selected !== '' ? child.id !== selected ? true : loading : false} onClick={() => { setSelected(child.id); onSubmit(form[child.id] ? form[child.id] : "", child.id); }} variant="contained" className="text-white w-fit flex items-center float-right mb-10" color="secondary">{child.id === selected ? loading ? <CircularProgress size={18} style={{ height: 18, width: 18 }} /> : "Submit" : "Submit"}</Button>
                                                        )}
                                                    </>
                                                )}
                                            </CardContent>
                                        </Card>
                                    </>
                                </>))}
                        </div>
                    </div>
                }
            />
        </React.Fragment>
    )
}