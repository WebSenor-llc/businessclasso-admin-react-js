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


export default function AdvanceFilter({ view, setFinalFilters }) {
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
        const checked = JSON.stringify(selectedFilter[type]?.find((el) => el.id === Number(value)))==="{}" ? true : false;
        const parent = data[type]?.find((el) => el.id === Number(value));
        console.log(value, checked, parent, type,data[type]?.find((el) => el.id === Number(value)))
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
                    temp[`${type}`] = childrens.map(({ id, name }) => ({ id: id, title: name }))
                })
                setData(temp);
            }
        })
    }, [])

    const onSubmit = (input) => {
        const formattedFilter = {}
        Object.entries(selectedFilter).map(([key, value], index) => formattedFilter[`${key}`] = JSON.stringify(value.map(({ id, label }) => (id))))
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
                        {view.includes('occupation') && <div>
                            <Typography>Occupation</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    id="checkboxes-tags-demo"
                                    options={data?.occupation}
                                    name={'occupation'}
                                    value={selectedFilter['occupation'] ?? []}
                                    disableCloseOnSelect
                                    getOptionLabel={(option) => option.title}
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
                                            {option.title}
                                        </li>
                                    )}

                                    renderInput={(params) => (
                                        <TextField {...params} label="Occupation" placeholder="Occupation" />
                                    )}
                                />

                            </div>
                        </div>}

                        {view.includes('religion') && <div className="mt-10">
                            <Typography>Religion</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    limitTags={2}
                                    id="checkboxes-tags-demo"
                                    options={data?.religion}
                                    disableCloseOnSelect
                                    value={selectedFilter["religion"] ?? []}
                                    disablePortal={true}
                                    getOptionLabel={(option) => option.label}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props}>
                                            <Checkbox
                                                icon={icon}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selectedFilter["religion"]?.find(
                                                    (elem) => elem?.id == option?.id
                                                )}
                                                name={option.label}
                                                value={option?.id}
                                                onChange={(e) => handleSelectCheckbox("religion", e)}
                                            />
                                            {option.label}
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
                                        <TextField {...params} label="Religion" placeholder="Search" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('income_group') && <div className="mt-10">
                            <Typography>Yearly Income</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    limitTags={2}

                                    id="checkboxes-tags-demo"
                                    options={data?.income_group}
                                    disableCloseOnSelect
                                    value={selectedFilter["income_group"] ?? []}
                                    disablePortal={true}
                                    getOptionLabel={(option) => option.label}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props}>
                                            <Checkbox
                                                icon={icon}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selectedFilter["income_group"]?.find(
                                                    (elem) => elem?.id == option?.id
                                                )}
                                                name={option.label}
                                                value={option?.id}
                                                onChange={(e) => handleSelectCheckbox("income_group", e)}
                                            />
                                            {option.label}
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
                                        <TextField {...params} label="Yearly Income" placeholder="Search" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('type_of_ownership') && <div className="mt-10">
                            <Typography>Type Of Ownership</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    limitTags={2}

                                    id="checkboxes-tags-demo"
                                    options={data?.type_of_ownership}
                                    disableCloseOnSelect
                                    value={selectedFilter["type_of_ownership"] ?? []}
                                    disablePortal={true}
                                    getOptionLabel={(option) => option.label}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props}>
                                            <Checkbox
                                                icon={icon}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selectedFilter["type_of_ownership"]?.find(
                                                    (elem) => elem?.id == option?.id
                                                )}
                                                name={option.label}
                                                value={option?.id}
                                                onChange={(e) => handleSelectCheckbox("type_of_ownership", e)}
                                            />
                                            {option.label}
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
                                        <TextField {...params} label="Type Of Ownership" placeholder="Search" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('type_of_registered_ownership') && <div className="mt-10">
                            <Typography>Type Of Registered Ownership</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    limitTags={2}

                                    id="checkboxes-tags-demo"
                                    options={data?.type_of_registered_ownership}
                                    disableCloseOnSelect
                                    value={selectedFilter["type_of_registered_ownership"] ?? []}
                                    disablePortal={true}
                                    getOptionLabel={(option) => option.label}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props}>
                                            <Checkbox
                                                icon={icon}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selectedFilter["type_of_registered_ownership"]?.find(
                                                    (elem) => elem?.id == option?.id
                                                )}
                                                name={option.label}
                                                value={option?.id}
                                                onChange={(e) => handleSelectCheckbox("type_of_registered_ownership", e)}
                                            />
                                            {option.label}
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
                                        <TextField {...params} label="Type Of Registered Ownership" placeholder="Search" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('qualification') && <div className="mt-10">
                            <Typography>Qualification</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    limitTags={2}

                                    id="checkboxes-tags-demo"
                                    options={data?.qualification}
                                    disableCloseOnSelect
                                    value={selectedFilter["qualification"] ?? []}
                                    disablePortal={true}
                                    getOptionLabel={(option) => option.label}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props}>
                                            <Checkbox
                                                icon={icon}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selectedFilter["qualification"]?.find(
                                                    (elem) => elem?.id == option?.id
                                                )}
                                                name={option.label}
                                                value={option?.id}
                                                onChange={(e) => handleSelectCheckbox("qualification", e)}
                                            />
                                            {option.label}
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
                                        <TextField {...params} label="Qualification" placeholder="Search" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('monthly_turnover') && <div className="mt-10">
                            <Typography>Monthly Turnover</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    limitTags={2}

                                    id="checkboxes-tags-demo"
                                    options={data?.monthly_turnover ?? []}
                                    disableCloseOnSelect
                                    value={selectedFilter["monthly_turnover"]}
                                    disablePortal={true}
                                    getOptionLabel={(option) => option.label}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props}>
                                            <Checkbox
                                                icon={icon}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selectedFilter["monthly_turnover"]?.find(
                                                    (elem) => elem?.id == option?.id
                                                )}
                                                name={option.label}
                                                value={option?.id}
                                                onChange={(e) => handleSelectCheckbox("monthly_turnover", e)}
                                            />
                                            {option.label}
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
                                        <TextField {...params} label="Monthly Turnover" placeholder="Search" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('interests') && <div className="mt-10">
                            <Typography>Interests</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    limitTags={2}

                                    id="checkboxes-tags-demo"
                                    options={data?.interests}
                                    disableCloseOnSelect
                                    value={selectedFilter["interests"] ?? []}
                                    disablePortal={true}
                                    getOptionLabel={(option) => option.label}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props}>
                                            <Checkbox
                                                icon={icon}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selectedFilter["interests"]?.find(
                                                    (elem) => elem?.id == option?.id
                                                )}
                                                name={option.label}
                                                value={option?.id}
                                                onChange={(e) => handleSelectCheckbox("interests", e)}
                                            />
                                            {option.label}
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
                                        <TextField {...params} label="Interests" placeholder="Search" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('gender') && <div className="mt-10">
                            <Typography>Gender</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    limitTags={2}

                                    id="checkboxes-tags-demo"
                                    options={data?.gender}
                                    disableCloseOnSelect
                                    value={selectedFilter["gender"] ?? []}
                                    disablePortal={true}
                                    getOptionLabel={(option) => option.label}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props}>
                                            <Checkbox
                                                icon={icon}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selectedFilter["gender"]?.find(
                                                    (elem) => elem?.id == option?.id
                                                )}
                                                name={option.label}
                                                value={option?.id}
                                                onChange={(e) => handleSelectCheckbox("gender", e)}
                                            />
                                            {option.label}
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
                                        <TextField {...params} label="Gender" placeholder="Search" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('business_work_category') && <div className="mt-10">
                            <Typography>Business Work Category</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    limitTags={2}

                                    id="checkboxes-tags-demo"
                                    options={data?.business_work_category}
                                    disableCloseOnSelect
                                    value={selectedFilter["business_work_category"] ?? []}
                                    disablePortal={true}
                                    getOptionLabel={(option) => option.label}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props}>
                                            <Checkbox
                                                icon={icon}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selectedFilter["business_work_category"]?.find(
                                                    (elem) => elem?.id == option?.id
                                                )}
                                                name={option.label}
                                                value={option?.id}
                                                onChange={(e) => handleSelectCheckbox("business_work_category", e)}
                                            />
                                            {option.label}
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
                                        <TextField {...params} label="Business Work Category" placeholder="Search" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('business_nature') && <div className="mt-10">
                            <Typography>Business Nature</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    limitTags={2}

                                    id="checkboxes-tags-demo"
                                    options={data?.business_nature}
                                    disableCloseOnSelect
                                    value={selectedFilter["business_nature"] ?? []}
                                    disablePortal={true}
                                    getOptionLabel={(option) => option.label}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props}>
                                            <Checkbox
                                                icon={icon}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selectedFilter["business_nature"]?.find(
                                                    (elem) => elem?.id == option?.id
                                                )}
                                                name={option.label}
                                                value={option?.id}
                                                onChange={(e) => handleSelectCheckbox("business_nature", e)}
                                            />
                                            {option.label}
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
                                        <TextField {...params} label="Business Nature" placeholder="Search" />
                                    )}
                                />
                            </div>
                        </div>}
                        {view.includes('business_category') && <div className="mt-10">
                            <Typography>Business Category</Typography>
                            <div className="mt-10">
                                <Autocomplete
                                    multiple
                                    limitTags={2}

                                    id="checkboxes-tags-demo"
                                    options={data?.business_category}
                                    disableCloseOnSelect
                                    value={selectedFilter["business_category"] ?? []}
                                    disablePortal={true}
                                    getOptionLabel={(option) => option.label}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props}>
                                            <Checkbox
                                                icon={icon}
                                                checkedIcon={checkedIcon}
                                                style={{ marginRight: 8 }}
                                                checked={selectedFilter["business_category"]?.find(
                                                    (elem) => elem?.id == option?.id
                                                )}
                                                name={option.label}
                                                value={option?.id}
                                                onChange={(e) => handleSelectCheckbox("business_category", e)}
                                            />
                                            {option.label}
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
                                        <TextField {...params} label="Business Category" placeholder="Search" />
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