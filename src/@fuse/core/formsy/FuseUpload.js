import _ from '@lodash';
import { GridListTileBar } from '@material-ui/core';
import { FormControl, FormHelperText, Icon, IconButton, Typography, makeStyles } from '@mui/material';
// import GridListTileBar from '@material-ui/core/GridListTileBar';
import store from 'app/store';
import { showMessage } from 'app/store/fuse/messageSlice';
import clsx from 'clsx';
import { withFormsy } from 'formsy-react';
import React, { useState } from 'react';
const doc = 'assets/images/excel.jpg';
/* const useStyles = makeStyles(theme => ({
	productImageUpload: {
		transitionProperty: 'box-shadow',
		transitionDuration: theme.transitions.duration.short,
		transitionTimingFunction: theme.transitions.easing.easeInOut
	},
	pointerEvents: { pointerEvents: 'none !important' },
	titleBar: {
		background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, ' + 'rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)'
	},
	icon: {
		color: 'white',
		align: 'right'
	}
})); */

function FuseUpload(props) {
	/* const classes = useStyles(props); */
	const [sizeError, setSizeError] = useState(false);
	const importedProps = _.pick(props, [
		'onChange',
		'onFileChange',
		'name',
		'id',
		'placeholder',
		'src',
		'value',
		'required',
		'options',
		'errorMessage',
		'variant'
	]);
	const { errorMessage } = props;
	const [fileType, setFileType] = useState();
	function onChildChange(e, name) {
		if (typeof e.target.files[0] !== 'undefined') {
			if (e.target.files[0].size <= 8388608) {
				if (typeof e.target.files[0] !== 'undefined') {
					let data = e.target.files[0];
					setFileType(data.type);
					if (/\d/.test(props.name)) {
						let number = props.name.match(/\d+/)[0];
						props.onFileChange(URL.createObjectURL(e.target.files[0]), e.target.files[0], name, number, data.type);
					} else {
						props.onFileChange(URL.createObjectURL(e.target.files[0]), e.target.files[0], name, data.type);
					}
				}
			} else {
				setSizeError(true);
				store.dispatch(showMessage({ message: 'Size must be smaller than 8 MB.', variant: 'error' }));
			}
		}
		return false
	}

	const removeImage = name => {
		if (/\d/.test(props.name)) {
			let number = props.name.match(/\d+/)[0];
			props.removeImg('', '', name, number);
		} else {
			props.removeImg('', '', name);
		}
	};

	return (
		<FormControl
			error={Boolean((!props.isPristine && props.showRequired) || props.serverError)}
			className={clsx(props.className, 'z-10', props.showRequired ? 'required' : '', props.showError ? 'error' : null)}
			variant={importedProps.variant}
			enter={{
				animation: 'transition.slideUpBigIn'
			}}
		>
			<Typography gutterBottom variant="subtitle1">
				{props.label}
			</Typography>
			<label
				id={props.name}
				htmlFor={props.id}
				className={clsx(
					
					'flex items-center border mt-10 justify-center relative w-128 h-128 rounded-8 mx-8 mb-16 overflow-hidden cursor-pointer shadow-1 hover:shadow-5',
					props.serverError ? 'border-red-800' : ''
				)}
				style={{transitionProperty: 'box-shadow',}}
			>
				{typeof props.remove !== undefined && props.remove === false ? (
					''
				) : (
					<>
						<input
							name={props.name}
							// accept="image/*"
							accept={props.accept}
							className="invisible w-0"
							id={props.id}
							onClick={(event)=> { 
								event.target.value = null
						   }}
				 
							type="file"
							data-id={props.name}
							onChange={e => onChildChange(e, props.name)}
						/>
					</>
				)}
				{props.src && (
					<React.Fragment>
						{
							<React.Fragment>
								<img
									className="w-auto h-full max-w-none "
									value={props.value}
									id={props.name}
									name={props.name}
									src={typeof props.inputType !== 'undefined' ? props.inputType.includes('image') ? props.src : doc : props.src.includes('jpg', 'png', 'jpeg') ? props.src : doc}
								/>
							</React.Fragment>
						}
						{typeof props.remove !== undefined && props.remove === false ? (
							''
						) : (
							<GridListTileBar
								titlePosition="top"
								actionIcon={
									<IconButton className={'text-white text-right'}>
										<Icon className="z-9999" onClick={() => removeImage(props.name)}>
											delete
										</Icon>
									</IconButton>
								}
								actionPosition="right"
								style={{background:'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, ' + 'rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)'}}
							/>
						)}
					</React.Fragment>
				)}
				{!props.src && (
					<Icon fontSize="large" color="action">
						cloud_upload
					</Icon>
				)}
			</label>
			{sizeError && <FormHelperText className="text-red-700">Size must be smaller than 8 MB.</FormHelperText>}
			{props.serverError && <FormHelperText className="text-red-700">{props.serverError}</FormHelperText>}
		</FormControl>
	);
}
export default React.memo(withFormsy(FuseUpload));
