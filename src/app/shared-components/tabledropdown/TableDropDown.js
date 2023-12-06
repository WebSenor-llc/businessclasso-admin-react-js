// import { Icon, IconButton } from '@material-ui/core';
// import Checkbox from '@material-ui/core/Checkbox';
// import ListItemIcon from '@material-ui/core/ListItemIcon';
// import ListItemText from '@material-ui/core/ListItemText';
// import Menu from '@material-ui/core/Menu';
// import MenuItem from '@material-ui/core/MenuItem';
// import Select from '@material-ui/core/Select';
import React, { useEffect, useState } from 'react';
// import { MenuProps, useStyles } from './Include';
import { Checkbox, Icon, IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Select } from '@mui/material';

function TableDropDown(props) {
	// const classes = useStyles();
	const [selected, setSelected] = useState([]);
	const isAllSelected = props.cols.length > 0 && selected.length === props.cols.length;
	const [anchorEl, setAnchorEl] = React.useState(null);

	const handleClick = event => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};
	const handleChange = event => {
		const value = event.target.value;
		if (value[value.length - 1] === 'all') {
			setSelected(selected.length === props.cols.length ? [] : props.cols);
			return;
		}

		setSelected(value);
		props.updateCols(value, colIndex, _option, value[colIndex]?.name, selected.indexOf(_option) > -1);
	};

	let colIndex = '';
	let _option = {};

	const selectedCol = (option, key) => {
		if (option.showInTableKey === 'hide') {
			if (option.showInTable) {
				option['showInTable'] = false;
			} else {
				option['showInTable'] = true;
			}
		} else {
			option['showInTable'] = true;
		}

		_option = option;
		colIndex = key;
	};

	useEffect(() => {
		setSelected(props.cols);
	}, []);

	return (
		<React.Fragment>
			<IconButton className="float-right m-10" aria-haspopup="true" onClick={handleClick}>
				<Icon>more_horiz</Icon>
			</IconButton>
			<Menu id="simple-menu" anchorEl={anchorEl} keepMounted open={Boolean(anchorEl)} onClose={handleClose}>
				<Select
					labelId="mutiple-select-label"
					multiple
					anchorEl={anchorEl}
					keepMounted
					onClose={handleClose}
					open={Boolean(anchorEl)}
					value={selected}
					onChange={handleChange}
					renderValue={selected => console.log()}
					// MenuProps={MenuProps}
				>
					<MenuItem
						value="all"
						className="cursor-default"
						// classes={{
						// 	root: isAllSelected ? classes.selectedAll : ''
						// }}
					>
						<ListItemIcon>
							{/* <Checkbox
								classes={{ indeterminate: classes.indeterminateColor }}
								checked={isAllSelected}
								indeterminate={selected.length > 0 && selected.length < props.cols.length}
							/> */}
						</ListItemIcon>
						<ListItemText 
						// classes={{ primary: classes.selectAllText }} 
						primary="Select from List" />
					</MenuItem>

					{props.cols.map((option, key) => {
						if (option.showInTableKey === 'show') {
							return (
								<MenuItem onClick={() => selectedCol(option, key)} key={key} value={option}>
									<ListItemIcon>
										{/* <Checkbox checked={selected.indexOf(option) > -1} /> */}
										<Checkbox checked={selected.indexOf(option) > -1 && option.showInTable} />
									</ListItemIcon>
									<ListItemText primary={option.label} />
								</MenuItem>
							);
						} else {
							return (
								<MenuItem onClick={() => selectedCol(option, key)} key={key} value={option}>
									<ListItemIcon>
										<Checkbox checked={option.showInTable} />
									</ListItemIcon>
									<ListItemText primary={option.label} />
								</MenuItem>
							);
						}
					})}
				</Select>
			</Menu>
		</React.Fragment>
	);
}

export default TableDropDown;
