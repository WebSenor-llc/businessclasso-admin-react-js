import _ from '@lodash';
import { Autocomplete, FormControl, FormHelperText, TextField } from '@mui/material';
import clsx from 'clsx';
import { withFormsy } from 'formsy-react';
import React, { useEffect, useState } from 'react';
import ApiService from 'src/app/services/apiService';
function AutoCompleteFormsy(props) {
	const [data, setData] = useState([]);
	const [selectedValue, setValue] = useState(null);

	const importedProps = _.pick(props, ['onChange', 'placeholder', 'required', 'options', 'errormessage', 'variant']);
	const { errormessage } = props;
	const [value, setNewValue] = useState();
	async function changeValue(value) {
		setNewValue(value);

		if (value.length === 3) {
			if (props.resource.includes('search-Banner-attribute')) {
				let _form = new FormData();
				_form.append('attribute_name', value);
				_form.append('type', props.name);
				ApiService.getBannerData(props.resource, _form).then(res => {
					let data = [];
					if (res.code === 200) {
						res.data.data.forEach(element => {
							data.push({ id: element.id, name: typeof props.name === 'offer' || props.name === 'contest' || props.name === 'cms' ? element.title : element.name === 'undefined' ? element.product_name : props.name === 'offer' || props.name === 'contest' || props.name === 'cms' ? element.title : element.name });
						});
						setData(data);
					}

				});

			} else {
				if (!props.resource.includes('allagent')) {
					ApiService.getSearchData(props.resource, value).then(res => {
						let data = [];
						res.data.forEach(element => {
							data.push({ id: element.system_id, name: element.name });
						});
						setData(data);
					});
				} else {
					ApiService.getSearchData(props.resource, value).then(res => {
						let data = [];
						res.data.forEach(element => {
							data.push({ id: element.id, name: element.name });
						});
						setData(data);
					});
				}
			}
			setValue(value);

		}
	}
	async function optionchangeValue(event, value, selectedOptions) {
		props.onSelectValueChange(props.name, value);

		setValue(value);
		if (props.multiple) {
			props.setValue(selectedOptions.map(option => option.value));
		} else {
			props.setValue(value);
		}
	}
	useEffect(() => {
		if (props.options) {
			setData(props.options);
		}
	}, [props.options]);

	return (
		<FormControl
			error={Boolean((!props.isPristine && props.showRequired) || errormessage)}
			className={clsx(props.className, 'z-10', props.showRequired ? 'required' : '', props.showError ? 'error' : null)}
			variant={importedProps.variant}
		>
			{typeof props.options === 'undefined' ? (
				<Autocomplete
					{...importedProps}
					id={props.name}
					// freeSolo
					value={props.value}
					clearOnBlur={true}
					disabled={props.disabled}
					name={props.name}
					onChange={(event, value) => {
						props.onSelectValueChange(props.name, value);
					}}
					getOptionLabel={data => (data ? data.name : '')}
					options={data}
					renderInput={params => (
						<TextField
							error={Boolean((!props.isPristine && props.showRequired) || props.serverError)}
							{...params}
							onChange={e => {
								changeValue(e.target.value);
							}}
							helperText={props.serverError}
							label={props.label}
							variant={props.variant}
						/>
					)}
					autoComplete={false}
				/>
			) : (
				<Autocomplete
					{...importedProps}
					id={props.name}
					freeSolo
					value={props.value}
					disabled={props.disabled}
					clearOnBlur={true}
					disableClearable
					name={props.name}
					onChange={(event, value) => {
						optionchangeValue(event, value);
					}}
					getOptionLabel={option => (option ? option.name : '')}
					options={data}
					renderInput={params => (
						<TextField
							error={Boolean((!props.isPristine && props.showRequired) || props.serverError)}
							{...params}
							helperText={props.serverError}
							label={props.label}
							variant={props.variant}
						/>
					)}
					autoComplete={false}
				/>
			)}
			{Boolean(errormessage) && <FormHelperText>{errormessage}</FormHelperText>}
		</FormControl>
	);




}
export default React.memo(withFormsy(AutoCompleteFormsy));
