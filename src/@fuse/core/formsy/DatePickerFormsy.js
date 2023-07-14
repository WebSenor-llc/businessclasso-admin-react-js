import _ from '@lodash';
import { FormControl } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
//import { KeyboardDatePicker } from '@material-ui/pickers';
import clsx from 'clsx';
import { parseISO } from 'date-fns';
import { withFormsy } from 'formsy-react';
import React from 'react';

function DatePickerFormsy(props) {
	const importedProps = _.pick(props, [
		'onChange',
		'onFileChange',
		'name',
		'id',
		'placeholder',
		'format',
		'src',
		'value',
		'required',
		'options',
		'errorMessage',
		'variant'
	]);
	// const { errorMessage } = props;

	function handleChange(e) {
		// setSelectedDate(e);			
		if (e?._isValid === true) {
			props.onDateChange(e, props.name);
		}
	}

	return (
		<FormControl
			error={Boolean((!props.isPristine && props.showRequired) || props.serverError)}
			className={clsx(props.className, 'z-10', props.showRequired ? 'required' : '', props.showError ? 'error' : null)}
			variant={importedProps.variant}
			enter={{
				animation: 'transition.slideUpBigIn'
			}}
		>
			{/* <KeyboardDatePicker
				margin="normal"
				id={props.id}
				className="mx-4 mt-8 mb-16"
				label={props.label}
				format={'DD/MM/yyyy'}
				name={props.name}
				value={props.value}
				onChange={handleChange}
				disableFuture={props.isFutureDate}
				error={props.serverError}
				helperText={props.serverError}
				showTodayButton
				disabled={props.disabled}
				clearable
				KeyboardButtonProps={{
					'aria-label': 'change date'
				}}
				inputVariant="outlined"
			/> */}
			<DatePicker
				label={props.label}
				type={props.type}
				name={props.name}
				className="mx-4 mt-8 mb-16"
				value={props.value}
			//onChange={handleChange}
			/>
		</FormControl>
	);
}
export default React.memo(withFormsy(DatePickerFormsy));
