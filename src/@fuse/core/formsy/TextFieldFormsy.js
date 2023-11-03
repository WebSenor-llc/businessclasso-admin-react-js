import _ from '@lodash';
import { TextField } from '@mui/material';
// import TextField from '@material-ui/core/TextField';
import { addValidationRule, withFormsy } from 'formsy-react';
import React, { useState } from 'react';

function TextFieldFormsy(props) {
	const importedProps = _.pick(props, [
		'autoComplete',
		'autoFocus',
		'children',
		'className',
		'defaultValue',
		'disabled',
		'FormHelperTextProps',
		'fullWidth',
		'id',
		'InputLabelProps',
		'inputProps',
		'InputProps',
		'inputRef',
		'label',
		'multiline',
		'name',
		'onBlur',
		'onChange',
		'onFocus',
		'placeholder',
		'required',
		'rows',
		'rowsMax',
		'select',
		'SelectProps',
		'type',
		'variant',
		'color'
	]);

	// const { errorMessage } = props;
	const value = props.value || '';
	const [dis, setdis] = useState(false);

	function changeValue(event) {
		if (props.onChange) {
			if (props.name === 'mobile' && event.currentTarget.value.length > 10) {
				// setdis(true);
			} else {
				props.onChange(event);
				props.setValue(event.currentTarget.value);
			}
			if (/\d/.test(props.name)) {
				let number = props.name.match(/\d+/)[0];
				props.onChange(event, number);
			} else {
				if (props.name === 'mobile' && event.currentTarget.value.length > 10) {
					// setdis(true);
				} else {
					props.onChange(event);
				}
			}
		}
	}

	const changekey = ele => {
		if (props.onkeyPress) {
			props.onkeyPress(ele);
		}
	};

	addValidationRule('min', function (values, value) {
		return value < 0 ? false : true;
	});

	return (
		<TextField
			{...importedProps}
			onChange={changeValue}
			value={props.type === 'number' ?Math.abs(value):value}
			// readOnly={dis === true && true}
			error={Boolean((!props.isPristine && props.showRequired) || props.serverError)}
			autoComplete="off"
			onWheel={e => e.target.blur()}
			// onKeyPress={e => {
			// 	changekey(e.key);
			// }}
			InputProps={{
				// readOnly: props.name === 'mobile' ? dis === true && true : props.readOnly,
				inputProps: { min: props.type === 'number' ? 1 : '' }
				// autoComplete: {props.autoComplete}
			}}
			helperText={props.serverError}
		/>
	);
}

export default React.memo(withFormsy(TextFieldFormsy));
