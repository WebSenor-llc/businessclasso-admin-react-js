import { Checkbox, FormControl, FormControlLabel, FormHelperText, FormLabel } from '@mui/material';
import { withFormsy } from 'formsy-react';
import React, { useEffect, useState } from 'react';

function FuseCheckBox(props) {
	const [checked, setChecked] = useState(false);
	const { errorMessage, value } = props;
	function changeValue(event) {
		setChecked(event.target.checked);
		props.onCheckBox(props.name, event.target.checked);
		// props.setValue(val);
		if (props.onChange) {
			props.onChange(event.target.checked);
		}
	}

	useEffect(() => {
		setChecked(props.checked);
	}, [props.checked]);

	return (
		<FormControl error={Boolean((!props.isPristine && props.showRequired) || errorMessage)} className={props.className}>
			<FormControl component="fieldset" required={props.required} error={Boolean(errorMessage)}>
				{props.label && (
					<FormLabel className="invisible" component="legend">
						{props.label}
					</FormLabel>
				)}
				<FormControlLabel
					control={<Checkbox checked={checked} error={props.serverError} onChange={changeValue} disabled={props.disabled} name={props.name} />}
					label={props.label}
				/>

				{props.serverError && <FormHelperText className="text-red-700">{props.serverError}</FormHelperText>}
			</FormControl>
		</FormControl>
	);
}

export default React.memo(withFormsy(FuseCheckBox));
