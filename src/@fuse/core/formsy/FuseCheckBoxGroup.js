import { Checkbox, FormControl, FormControlLabel, FormGroup, MenuItem, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { makeStyles } from '@mui/styles';
const useStyles = makeStyles(theme => ({
	root: {
		display: 'flex'
	},
	formControl: {
		wordBreak: 'break-word',
		marginTop: theme.spacing(1)
		// margin: theme.spacing(3)
	}
}));

export default function FuseCheckBoxGroup(props) {
	const classes = useStyles();

	const [givenPermissions, setGivenPermission] = React.useState([]);
	const [check, setCheck] = useState(props.isCheckedArray);

	const handleChange = (event, check) => {
		let allPermissionArray = [];

		if (check === false) {
			props.subTitle.forEach(element => {
				if (element.permission_group_id === event) {
					allPermissionArray.push(element.name);
				}
			});
			setCheck(true);
			setIsChecked(true);
		} else {
			allPermissionArray.push('');
			setCheck(false);
			setIsChecked(false);
		}
		setGivenPermission(allPermissionArray);

		props.onCheckBoxCheck(allPermissionArray);
		// if (event.target.checked === true) {
		// 	setIsChecked(props.subTitle.slice().fill(true));
		//
		// } else {
		// 	setIsChecked(props.subTitle.slice().fill(false));
		// 	props.onCheckBoxCheck('');
		// }
	};

	useEffect(() => {


		if (typeof props.givenPermissions !== 'undefined' && props.givenPermissions.length > 0) {
			setGivenPermission(props.givenPermissions);
		}

		setCheck(props.isCheckedArray);
	}, []);

	// const { gilad } = state;
	const [isChecked, setIsChecked] = React.useState(false);

	const toggleCheckboxValue = (index, name) => {
		let tempArray = [];
		tempArray.push({ name: name });

		let _copiedPermission = [...givenPermissions];
		if (_copiedPermission.includes(name)) {
			_copiedPermission.splice(_copiedPermission.indexOf(name), 1);
		} else {
			_copiedPermission.splice(index, 0, name);
		}

		setGivenPermission(_copiedPermission);
		props.onCheckBoxCheck(tempArray);
	};

	return (
		<div className={classes.root}>
			<div className="grid w-full grid-cols-1 p-10 mt-16 shadow-1" style={{ height: 'fit-content' }}>
				<FormControl component="fieldset" className={classes.formControl}>
					<FormGroup className="flex flex-row ">
						<Typography className="pt-10 font-light text-14">{props.title}</Typography>
						<FormControlLabel
							control={
								<Checkbox checked={check} onChange={() => handleChange(props.title_id, check)} name={props.title} />
							}
							label={props.caption}
							className="mx-10 "
						/>
					</FormGroup>
				</FormControl>

				<div className="grid grid-cols-1 gap-9 lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2">
					{typeof props.subTitle !== 'undefined' && props.subTitle.map((permission, key) => {
						return (
							<React.Fragment key={key}>
								<MenuItem
									value={permission.name}
								>
									<FormControlLabel
										control={
											<Checkbox
												checked={givenPermissions.includes(permission.name) ? true : false}
												onClick={() => toggleCheckboxValue(key, permission.name)}
											/>
										}
										label={permission.name}
									/>
								</MenuItem>
							</React.Fragment>
						)
					})}
				</div>
			</div>
		</div>
	);
}
