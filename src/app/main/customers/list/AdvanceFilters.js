import { Autocomplete, Button, Card, CardActions, CardContent, CardHeader, Checkbox, Chip, SvgIcon, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import apiService from "src/app/services/apiService/apiService";
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import { Controller, useForm } from "react-hook-form";

const MySVGComponent = ({ onclick }) => {
    return (
        <SvgIcon className="customClose bg-gray-400 pl-5 cursor-pointer pt-5 rounded-full" viewBox='0 0 11 11' onClick={onclick}>
            <svg className="MuiSvgIcon-root MuiChip-deleteIcon " width="8" height="8" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.82831 8.82837L3.17145 3.17151" stroke="#808080"></path>
                <path d="M3.17145 8.82837L8.8283 3.17152" stroke="#808080"></path>
            </svg>
        </SvgIcon>
    )
}
const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;


export default function AdvanceFilter({ isBusinessName, view, setFinalFilters }) {
    const [data, setData] = useState({});
    const [selectedFilter, setSelectedFilter] = useState({});

    const {
        control,
        setValue,
        getValues,
        handleSubmit,
        resetField,
        watch,
        formState: { errors },
    } = useForm({
        mode: "onChange",
    });
    const handleSelectCheckbox = (type, e) => {
        const value = e.target.value;
        const checked = selectedFilter[type] === undefined ? true : selectedFilter[type]?.find((el) => el.id === Number(value)) === undefined ? true : false;
        const parent = data[type]?.find((el) => el.id === Number(value));
        console.log(value, checked, parent, type,selectedFilter[type], selectedFilter[type]?.find((el) => el.id === Number(value)))
        if (parent !== undefined) {
            if (checked) {
                const temp = selectedFilter[type] || [];
                temp.push(parent);
                setSelectedFilter({ ...selectedFilter, [type]: temp });
            } else {
                const updated = selectedFilter[type]?.filter(
                    (item) => item?.id != e.target.value
                );
                setSelectedFilter({ ...selectedFilter, [type]: updated });
            }
        }
    };
    const resetFilter = () => {
        resetField('occupation');
        setFinalFilters({})
        setSelectedFilter({});
    }

    useEffect(() => {
        apiService.getMetaCategory('custom').then(res => {
            if (res.code === 200) {
                let temp = {};
                res.data?.data?.map(({ type, childrens }) => {
                    temp[`${type}`] = childrens.map(({ id, name }) => ({ id: id, label: name }))
                })
                setData(temp);
            }
        })
    }, [])

    const onSubmit = (input) => {
        const formattedFilter = {}
        Object.entries(selectedFilter).map(([key, value], index) => formattedFilter[`${key}`] = typeof value === "string" ? value : JSON.stringify(value.map(({ id, label }) => (id))))
        console.log(selectedFilter, '***********', formattedFilter)
        setFinalFilters(formattedFilter);
        console.log(input, '-------', getValues('occupation'))
    }

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                {JSON.stringify(data) !== "{}" && <Card className="py-20">
                    <CardHeader
                        title="Advance Filters"
                        className="border-b-1 flex mx-auto my-0"
                    />
                    <CardContent>
                        {isBusinessName !== undefined && isBusinessName && (
                            <>
                                <Typography className='mb-16'>Business Name</Typography>
                                <TextField
                                    className="mx-4 mt-10 w-full"
                                    type="text"
                                    name="name"
                                    label="Name"
                                    value={selectedFilter['business_name'] ?? ""}
                                    onChange={(e) => setSelectedFilter({ ...selectedFilter, ['business_name']: e.target.value })}
                                /></>
                        )}
                        {view.includes('occupation') && <div>
                            <Typography className='mb-16'>Occupation</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    id="checkboxes-occupation"
                                    options={data?.occupation}
                                    onClose={(e) => { console.log(e) }}
                                    name={'occupation'}
                                    value={selectedFilter['occupation'] ?? []}
                                    disableCloseOnSelect
                                    getOptionLabel={(option) => option?.label}
                                    onChange={(e) => {
                                        if (e.target.value !== undefined)
                                            handleSelectCheckbox("occupation", { target: { value: e.target.value } })
                                    }}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props} name={'occupation'}
                                            value={option.id}>
                                            <Checkbox
                                                icon={icon}
                                                name={'occupation'}
                                                value={option.id}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selected}
                                            />
                                            {option?.label}
                                        </li>
                                    )}
                                    renderTags={(value, getTagProps) =>
                                        <div className="max-h-[10rem] overflow-y-scroll">
                                            {value.map((option, index) => (
                                                <Chip variant="filled" label={option.label} deleteIcon={<MySVGComponent onclick={() => handleSelectCheckbox("occupation", { target: { value: option.id, checked: false } })} />}   {...getTagProps({ index })} />
                                            ))}
                                        </div>
                                    }

                                    renderInput={(params) => (
                                        <TextField {...params} label="Occupation" placeholder="Occupation" />
                                    )}
                                />

                            </div>
                        </div>}

                        {view.includes('religion') && <div className="mt-10">
                            <Typography className='mb-16'>Religion</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    id="checkboxes-religion"
                                    options={data?.religion}
                                    name={'religion'}
                                    value={selectedFilter['religion'] ?? []}
                                    disableCloseOnSelect
                                    getOptionLabel={(option) => option?.label}
                                    onChange={(e) => {
                                        if (e.target.value !== undefined)
                                            handleSelectCheckbox("religion", { target: { value: e.target.value } })
                                    }}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props} name={'religion'}
                                            value={option.id}>
                                            <Checkbox
                                                icon={icon}
                                                name={'religion'}
                                                value={option.id}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selected}
                                            />
                                            {option?.label}
                                        </li>
                                    )}
                                    renderTags={(value, getTagProps) =>
                                        <div className="max-h-[10rem] overflow-y-scroll">
                                            {value.map((option, index) => (
                                                <Chip variant="filled" label={option.label} deleteIcon={<MySVGComponent onclick={() => handleSelectCheckbox("religion", { target: { value: option.id, checked: false } })} />}   {...getTagProps({ index })} />
                                            ))}
                                        </div>
                                    }

                                    renderInput={(params) => (
                                        <TextField {...params} label="Religion" placeholder="Religion" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('income_group') && <div className="mt-10">
                            <Typography className='mb-16'>Yearly Income</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    id="checkboxes-income_group"
                                    options={data?.income_group}
                                    name={'income_group'}
                                    value={selectedFilter['income_group'] ?? []}
                                    disableCloseOnSelect
                                   
                                    getOptionLabel={(option) => option?.label}
                                    onChange={(e) => {
                                        if (e.target.value !== undefined)
                                            handleSelectCheckbox("income_group", { target: { value: e.target.value } })
                                    }}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props} name={'income_group'}
                                            value={option.id}>
                                            <Checkbox
                                                icon={icon}
                                                name={'income_group'}
                                                value={option.id}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selected}
                                            />
                                            {option?.label}
                                        </li>
                                    )}
                                    renderTags={(value, getTagProps) =>
                                        <div className="max-h-[10rem] overflow-y-scroll">
                                            {value.map((option, index) => (
                                                <Chip variant="filled" label={option.label} deleteIcon={<MySVGComponent onclick={() => handleSelectCheckbox("income_group", { target: { value: option.id, checked: false } })} />}   {...getTagProps({ index })} />
                                            ))}
                                        </div>
                                    }
                                    renderInput={(params) => (
                                        <TextField {...params} label="Yearly Income" placeholder="Yearly Income" />
                                    )}
                                />
                                
                            </div>
                        </div>}
                        {view.includes('type_of_ownership') && <div className="mt-10">
                            <Typography className='mb-16'>Type Of Ownership</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    id="checkboxes-type_of_ownership"
                                    options={data?.type_of_ownership}
                                    name={'type_of_ownership'}
                                    value={selectedFilter['type_of_ownership'] ?? []}
                                    disableCloseOnSelect
                                    getOptionLabel={(option) => option?.label}
                                    onChange={(e) => {
                                        if (e.target.value !== undefined)
                                            handleSelectCheckbox("type_of_ownership", { target: { value: e.target.value } })
                                    }}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props} name={'type_of_ownership'}
                                            value={option.id}>
                                            <Checkbox
                                                icon={icon}
                                                name={'type_of_ownership'}
                                                value={option.id}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selected}
                                            />
                                            {option?.label}
                                        </li>
                                    )}
                                    renderTags={(value, getTagProps) =>
                                        <div className="max-h-[10rem] overflow-y-scroll">
                                            {value.map((option, index) => (
                                                <Chip variant="filled" label={option.label} deleteIcon={<MySVGComponent onclick={() => handleSelectCheckbox("type_of_ownership", { target: { value: option.id, checked: false } })} />}   {...getTagProps({ index })} />
                                            ))}
                                        </div>
                                    }
                                    renderInput={(params) => (
                                        <TextField {...params} label="Type Of Ownership" placeholder="Type Of Ownership" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('type_of_registered_ownership') && <div className="mt-10">
                            <Typography className='mb-16'>Type Of Registered Ownership</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    id="checkboxes-type_of_registered_ownership"
                                    options={data?.type_of_registered_ownership}
                                    name={'type_of_registered_ownership'}
                                    value={selectedFilter['type_of_registered_ownership'] ?? []}
                                    disableCloseOnSelect
                                    getOptionLabel={(option) => option?.label}
                                    onChange={(e) => {
                                        if (e.target.value !== undefined)
                                            handleSelectCheckbox("type_of_registered_ownership", { target: { value: e.target.value } })
                                    }}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props} name={'type_of_registered_ownership'}
                                            value={option.id}>
                                            <Checkbox
                                                icon={icon}
                                                name={'type_of_registered_ownership'}
                                                value={option.id}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selected}
                                            />
                                            {option?.label}
                                        </li>
                                    )}
                                    renderTags={(value, getTagProps) =>
                                        <div className="max-h-[10rem] overflow-y-scroll">
                                            {value.map((option, index) => (
                                                <Chip variant="filled" label={option.label} deleteIcon={<MySVGComponent onclick={() => handleSelectCheckbox("type_of_registered_ownership", { target: { value: option.id, checked: false } })} />}   {...getTagProps({ index })} />
                                            ))}
                                        </div>
                                    }
                                    renderInput={(params) => (
                                        <TextField {...params} label="Type Of Registered Ownership" placeholder="Type Of Registered Ownership" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('qualification') && <div className="mt-10">
                            <Typography className='mb-16'>Qualification</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    id="checkboxes-qualification"
                                    options={data?.qualification}
                                    name={'qualification'}
                                    value={selectedFilter['qualification'] ?? []}
                                    disableCloseOnSelect
                                    getOptionLabel={(option) => option?.label}
                                    onChange={(e) => {
                                        if (e.target.value !== undefined)
                                            handleSelectCheckbox("qualification", { target: { value: e.target.value } })
                                    }}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props} name={'qualification'}
                                            value={option.id}>
                                            <Checkbox
                                                icon={icon}
                                                name={'qualification'}
                                                value={option.id}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selected}
                                            />
                                            {option?.label}
                                        </li>
                                    )}
                                    renderTags={(value, getTagProps) =>
                                        <div className="max-h-[10rem] overflow-y-scroll">
                                            {value.map((option, index) => (
                                                <Chip variant="filled" label={option.label} deleteIcon={<MySVGComponent onclick={() => handleSelectCheckbox("qualification", { target: { value: option.id, checked: false } })} />}   {...getTagProps({ index })} />
                                            ))}
                                        </div>
                                    }
                                    renderInput={(params) => (
                                        <TextField {...params} label="Qualification" placeholder="Qualification" />
                                    )}
                                />

                            </div>
                        </div>}
                        {view.includes('monthly_turnover') && <div className="mt-10">
                            <Typography className='mb-16'>Monthly Turnover</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    id="checkboxes-monthly_turnover"
                                    options={data?.monthly_turnover}
                                    name={'monthly_turnover'}
                                    value={selectedFilter['monthly_turnover'] ?? []}
                                    disableCloseOnSelect
                                    getOptionLabel={(option) => option?.label}
                                    onChange={(e) => {
                                        if (e.target.value !== undefined)
                                            handleSelectCheckbox("monthly_turnover", { target: { value: e.target.value } })
                                    }}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props} name={'monthly_turnover'}
                                            value={option.id}>
                                            <Checkbox
                                                icon={icon}
                                                name={'monthly_turnover'}
                                                value={option.id}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selected}
                                            />
                                            {option?.label}
                                        </li>
                                    )}
                                    renderTags={(value, getTagProps) =>
                                        <div className="max-h-[10rem] overflow-y-scroll">
                                            {value.map((option, index) => (
                                                <Chip variant="filled" label={option.label} deleteIcon={<MySVGComponent onclick={() => handleSelectCheckbox("monthly_turnover", { target: { value: option.id, checked: false } })} />}   {...getTagProps({ index })} />
                                            ))}
                                        </div>
                                    }
                                    renderInput={(params) => (
                                        <TextField {...params} label="Monthly Turnover" placeholder="Monthly Turnover" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('interests') && <div className="mt-10">
                            <Typography className='mb-16'>Interests</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    id="checkboxes-interests"
                                    options={data?.interests}
                                    name={'interests'}
                                    value={selectedFilter['interests'] ?? []}
                                    disableCloseOnSelect
                                    getOptionLabel={(option) => option?.label}
                                    onChange={(e) => {
                                        if (e.target.value !== undefined)
                                            handleSelectCheckbox("interests", { target: { value: e.target.value } })
                                    }}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props} name={'interests'}
                                            value={option.id}>
                                            <Checkbox
                                                icon={icon}
                                                name={'interests'}
                                                value={option.id}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selected}
                                            />
                                            {option?.label}
                                        </li>
                                    )}
                                    renderTags={(value, getTagProps) =>
                                        <div className="max-h-[10rem] overflow-y-scroll">
                                            {value.map((option, index) => (
                                                <Chip variant="filled" label={option.label} deleteIcon={<MySVGComponent onclick={() => handleSelectCheckbox("interests", { target: { value: option.id, checked: false } })} />}   {...getTagProps({ index })} />
                                            ))}
                                        </div>
                                    }
                                    renderInput={(params) => (
                                        <TextField {...params} label="Interests" placeholder="Interests" />
                                    )}
                                />

                            </div>
                        </div>}
                        {view.includes('gender') && <div className="mt-10">
                            <Typography className='mb-16'>Gender</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    id="checkboxes-gender"
                                    options={data?.gender}
                                    name={'gender'}
                                    value={selectedFilter['gender'] ?? []}
                                    disableCloseOnSelect
                                    getOptionLabel={(option) => option?.label}
                                    onChange={(e) => {
                                        if (e.target.value !== undefined)
                                            handleSelectCheckbox("gender", { target: { value: e.target.value } })
                                    }}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props} name={'gender'}
                                            value={option.id}>
                                            <Checkbox
                                                icon={icon}
                                                name={'gender'}
                                                value={option.id}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selected}
                                            />
                                            {option?.label}
                                        </li>
                                    )}
                                    renderTags={(value, getTagProps) =>
                                        <div className="max-h-[10rem] overflow-y-scroll">
                                            {value.map((option, index) => (
                                                <Chip variant="filled" label={option.label} deleteIcon={<MySVGComponent onclick={() => handleSelectCheckbox("gender", { target: { value: option.id, checked: false } })} />}   {...getTagProps({ index })} />
                                            ))}
                                        </div>
                                    }
                                    renderInput={(params) => (
                                        <TextField {...params} label="Gender" placeholder="Gender" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('business_work_category') && <div className="mt-10">
                            <Typography className='mb-16'>Business Work Category</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    id="checkboxes-business_work_category"
                                    options={data?.business_work_category}
                                    name={'business_work_category'}
                                    value={selectedFilter['business_work_category'] ?? []}
                                    disableCloseOnSelect
                                    getOptionLabel={(option) => option?.label}
                                    onChange={(e) => {
                                        if (e.target.value !== undefined)
                                            handleSelectCheckbox("business_work_category", { target: { value: e.target.value } })
                                    }}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props} name={'business_work_category'}
                                            value={option.id}>
                                            <Checkbox
                                                icon={icon}
                                                name={'business_work_category'}
                                                value={option.id}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selected}
                                            />
                                            {option?.label}
                                        </li>
                                    )}
                                    renderTags={(value, getTagProps) =>
                                        <div className="max-h-[10rem] overflow-y-scroll">
                                            {value.map((option, index) => (
                                                <Chip variant="filled" label={option.label} deleteIcon={<MySVGComponent onclick={() => handleSelectCheckbox("business_work_category", { target: { value: option.id, checked: false } })} />}   {...getTagProps({ index })} />
                                            ))}
                                        </div>
                                    }

                                    renderInput={(params) => (
                                        <TextField {...params} label="Business Work Category" placeholder="Business Work Category" />
                                    )}
                                />

                            </div>
                        </div>}
                        {view.includes('business_nature') && <div className="mt-10">
                            <Typography className='mb-16'>Business Nature</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    id="checkboxes-business_nature"
                                    options={data?.business_nature}
                                    name={'business_nature'}
                                    value={selectedFilter['business_nature'] ?? []}
                                    disableCloseOnSelect
                                    getOptionLabel={(option) => option?.label}
                                    onChange={(e) => {
                                        if (e.target.value !== undefined)
                                            handleSelectCheckbox("business_nature", { target: { value: e.target.value } })
                                    }}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props} name={'business_nature'}
                                            value={option.id}>
                                            <Checkbox
                                                icon={icon}
                                                name={'business_nature'}
                                                value={option.id}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selected}
                                            />
                                            {option?.label}
                                        </li>
                                    )}
                                    renderTags={(value, getTagProps) =>
                                        <div className="max-h-[10rem] overflow-y-scroll">
                                            {value.map((option, index) => (
                                                <Chip variant="filled" label={option.label} deleteIcon={<MySVGComponent onclick={() => handleSelectCheckbox("business_nature", { target: { value: option.id, checked: false } })} />}   {...getTagProps({ index })} />
                                            ))}
                                        </div>
                                    }
                                    renderInput={(params) => (
                                        <TextField {...params} label="Business Nature" placeholder="Business Nature" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('business_category') && <div className="mt-10">
                            <Typography className='mb-16'>Business Category</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    id="checkboxes-business_category"
                                    options={data?.business_category}
                                    name={'business_category'}
                                    value={selectedFilter['business_category'] ?? []}
                                    disableCloseOnSelect
                                    getOptionLabel={(option) => option?.label}
                                    onChange={(e) => {
                                        if (e.target.value !== undefined)
                                            handleSelectCheckbox("business_category", { target: { value: e.target.value } })
                                    }}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props} name={'business_category'}
                                            value={option.id}>
                                            <Checkbox
                                                icon={icon}
                                                name={'business_category'}
                                                value={option.id}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selected}
                                            />
                                            {option?.label}
                                        </li>
                                    )}
                                    renderTags={(value, getTagProps) =>
                                        <div className="max-h-[10rem] overflow-y-scroll">
                                            {value.map((option, index) => (
                                                <Chip variant="filled" label={option.label} deleteIcon={<MySVGComponent onclick={() => handleSelectCheckbox("business_category", { target: { value: option.id, checked: false } })} />}   {...getTagProps({ index })} />
                                            ))}
                                        </div>
                                    }
                                    renderInput={(params) => (
                                        <TextField {...params} label="Business Category" placeholder="Business Category" />
                                    )}
                                />
                            </div>
                        </div>}

                    </CardContent>
                    <CardActions className="flex justify-center gap-10">
                        <Button variant="outlined" className="rounded-md " onClick={() => { setShowFilter(false) }}>Close</Button>
                        <Button variant="contained" className="rounded-md p-8 " style={{ background: "#134697" }} onClick={() => { resetFilter() }}>Reset</Button>
                        <Button variant="outlined" className="rounded-md " type="submit" >Filter</Button>
                    </CardActions>
                </Card>}
            </form>
        </div>
    )
}