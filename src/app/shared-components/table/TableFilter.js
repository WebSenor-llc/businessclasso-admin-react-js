import { FuseAutoCompleteFormsy, TextFieldFormsy } from '@fuse/core/formsy';
import FuseAnimate from '@fuse/core/FuseAnimate';
// import { Button, Typography } from '@material-ui/core';
import { Button, Typography } from '@mui/material';
import Formsy from 'formsy-react';
import moment from 'moment';
import React, { useEffect, useState } from 'react';


function TableFilter(props) {
	const [cols, setCols] = useState([]);
	const [selectedFromDate, setFromDate] = useState(null);
	const [selectedToDate, setToDate] = useState(null);
	const [date, setDate] = useState(false);
	const [status, setStatus] = useState(null);
	const [filters, setFilters] = useState([
		{
			field: '',
			query: '',
			type: 'text',
			operators: '',
			mode: "",
			paymenttype: '',
			overwrite: false,
			status: ''
		}
	]);

	const operators = [
		{ id: 'like', name: 'Like' },
		{ id: '=', name: 'Equals' },
		{ id: 'IS NULL', name: 'Is Null' }
	];
	const status_type = [
		{ id: 'registryTrue', name: 'Registry Uploaded' },
		{ id: 'registryFalse', name: 'Registry Not Uploaded' },
		{ id: 'enachTrue', name: 'Enach Uploaded' },
		{ id: 'enachFalse', name: 'Enach Not Uploaded' },
		{ id: 'agreementTrue', name: 'Agreement Uploaded' },
		{ id: 'agreementFalse', name: 'Agreement Not Uploaded' }
	];
	const type = [
		{ id: 'Sale', name: 'Sale' },
		{ id: 'Agreement Charges', name: 'Agreement Charges' },
		{ id: 'DownPayment', name: 'DownPayment' },
		{ id: 'Membership Fee', name: 'Membership Fee' },
		{ id: 'Receipt', name: 'Receipt' },
		{ id: 'Bounce', name: 'Bounce' },
		{ id: 'Penalty', name: 'Penalty' },
		{ id: 'Sale Return', name: 'Sale Return' },
		{ id: 'Swapping Charges', name: 'Swapping Charges' },
		{ id: 'Plot Cancellation Charge', name: 'Plot Cancellation Charge' },
		{ id: 'Plot Cancellation Charge Refund', name: 'Plot Cancellation Charge Refund' },
		{ id: 'Transfer Charges', name: 'Transfer Charges' },
		{ id: 'Settled', name: 'Settled' },
		{ id: 'Payment', name: 'Payment' },

	]
	const mode = [
		{ id: 'Razorpay', name: 'Razorpay' },
		{ id: 'Cash', name: 'Cash' },
		{ id: 'UPI', name: 'UPI' },
		{ id: 'Enach', name: 'Enach' },
		{ id: 'Cheque', name: 'Cheque' },
		{ id: 'RTGS', name: 'RTGS' },
		{ id: 'IMPS', name: 'IMPS' },
		{ id: 'IMPS', name: 'IMPS' },
		{ id: 'Waive-Off', name: 'Waive-Off' },

	]
	useEffect(() => {
		let colsArray = [];
		if (props.cols) {
			props.cols.forEach(element => {
				if (!element.showInFilter) {
				} else {
					if (props.resource.includes('offer-list')) {
						if (element.id.includes('.')) {
							colsArray.push({ id: element.id.split('.')[1], name: element.label });
						} else {
							if (element.id === 'end_date') {
								setDate(true);
								colsArray.push({ id: element.id, name: element.label });
							} else {
								colsArray.push({ id: element.id, name: element.label });
							}
						}
					} else {
						colsArray.push({ id: element.id, name: element.label });
					}
				}
			});
			setCols(colsArray);
		}

		var month = new Date().getMonth() + 1;
		var year = new Date().getFullYear();
		var daysInMonth = new Date(year, month, 0).getDate();

		if (props.showCurrentDate === true) {
			setFromDate(month + '-' + '1' + '-' + year);
			setToDate(month + '/' + daysInMonth + '/' + year);
			let fromDate = month + '-' + '1' + '-' + year;
			let toDate = month + '/' + daysInMonth + '/' + year;
			let _filters = [];
			filters.forEach(element => {
				_filters.push({
					field: element.field?.id ?? '',
					operators: element.operators?.id ?? '',
					paymenttype: element.paymenttype ?? "",
					mode: element.mode ?? '',
					overwrite: false,
					query: element.query,
					type: 'text'
				});
			});

			let _filter = null;
			_filter = {
				query: _filters.field ?? '',
				from: fromDate ? moment(fromDate).format('YYYY-MM-DD') : '',
				to: toDate ? moment(toDate).format('YYYY-MM-DD') : ''
			};

			props.applyFilter(_filter);
		}
	}, []);

	useEffect(() => {
		if (props.isFilterRefresh) {
			props.filterRefresh(false);
		}
	}, [props.isFilterRefresh]);

	const onPropsReceiveChange = (childData, row) => {
		if (childData === 'status') {
			setStatus(row);
		} else if (childData.includes('operator')) {
			let key = childData.split('operator')[1];
			let filter_array = [...filters];
			let newObject = filter_array[key];
			newObject['operators'] = row;
			setFilters(filter_array);
		} else if (childData.includes('paymenttype')) {
			let key = childData.split('paymenttype')[1];
			let filter_array = [...filters];
			let newObject = filter_array[key];
			newObject['paymenttype'] = row;
			setFilters(filter_array);
		}
		else if (childData.includes('mode')) {
			let key = childData.split('mode')[1];
			let filter_array = [...filters];
			let newObject = filter_array[key];
			newObject['mode'] = row;
			setFilters(filter_array);
		}
		else {
			let key = childData.split('field')[1];
			let filter_array = [...filters];

			let newObject = filter_array[key];
			newObject['field'] = row;
			console.log('====================================');
			console.log(filter_array);
			console.log('====================================');
			setFilters(filter_array);
		}
	};

	const handleQueryChange = (event, key) => {
		let queryArray = [...filters];
		let newObject = queryArray[key];

		newObject[event.target.name.split(key)[0]] = event.target.value;

		setFilters(queryArray);
	};
	const handleFromDateChange = date => {
		setFromDate(date);
	};

	const handleToDateChange = date => {
		setToDate(date);
	};

	const handleApplyFilter = () => {
		let _filters = [];
		console.log(filters);
		filters.forEach(element => {
			if (element.field?.id === 'Agreementsrc') {
				_filters.push({
					field: 'agreement_document',
					operators: element.operators?.id ?? '',
					overwrite: false,
					query: element.query,
					type: 'text'
				});
			} else if (element.field?.id === 'Registrysrc') {
				_filters.push({
					field: 'registry_document',
					operators: element.operators?.id ?? '',
					overwrite: false,
					query: element.query,
					type: 'text'
				});
			} else if (typeof props.resource !== 'undefined' && props.resource.includes('offer-list')) {
				_filters.push({
					field: element.field?.id ?? '',
					operators: element.operators?.id ?? '',
					overwrite: false,
					value: element.query,
					type: 'text'
				});
			} else if (element.mode?.id || element.paymenttype?.id) {
				_filters.push({
					field: element.field?.id ?? '',
					operators: element.operators?.id ?? '',
					overwrite: false,
					query: element.query,
					paymenttype: element.paymenttype ?? '',
					mode: element.mode ?? '',
					type: 'text'
				});

			} else {
				_filters.push({
					field: element.field?.id ?? '',
					operators: element.operators?.id ?? '',
					overwrite: false,
					query: element.query,
					paymenttype: element.paymenttype ?? '',
					mode: element.mode ?? '',
					type: 'text'
				});
			}
		});

		let _filter = null;

		if (filters[0].field || filters[0].mode || filters[0].paymenttype) {

			if (typeof props.resource !== 'undefined' && props.resource.includes('offer-list')) {
				_filter = {
					query: _filters[0],
					from: selectedFromDate ? moment(selectedFromDate).format('YYYY-MM-DD 00:00:00') : '',
					to: selectedToDate ? moment(selectedToDate).format('YYYY-MM-DD 23:59:59') : ''
				};
			} else {
				_filter = {
					query: filters[0].mode?.id ? filters[0].paymenttype?.id ? "" : '' : filters[0].paymenttype?.id ? "" : _filters,
					field: filters[0].field?.id ?? '',
					operators: filters[0].operators?.id ?? '',
					overwrite: false,
					paymenttype: filters[0].paymenttype ?? '',
					mode: filters[0].mode ?? '',
					type: 'text',
					from: selectedFromDate ? moment(selectedFromDate).format('YYYY-MM-DD 00:00:00') : '',
					to: selectedToDate ? moment(selectedToDate).format('YYYY-MM-DD 23:59:59') : ''
				};
			}
		} else if (filters[0].mode?.id || filters[0].paymenttype?.id) {
			_filter = {
				field: filters[0].field?.id ?? '',
				operators: filters[0].operators?.id ?? '',
				overwrite: false,
				query: filters[0].query,
				paymenttype: filters[0].paymenttype ?? '',
				mode: filters[0].mode ?? '',
				type: 'text'
			}
		}
		else {

			if (selectedFromDate) {
				_filter = {
					from: selectedFromDate ? moment(selectedFromDate).format('YYYY-MM-DD 00:00:00') : '',
					to: selectedToDate ? moment(selectedToDate).format('YYYY-MM-DD 23:59:59') : ''
				};
			} else {
				_filter = {
					type: status?.id
				};
			}
		}
		props.applyFilter(_filter);
	};
	const handleClearFilter = () => {
		let _filter = null;
		setFilters([
			{
				field: '',
				query: '',
				type: 'text',
				operators: '',
				overwrite: false,
				mode: { id: null, name: null },
				paymenttype: { id: null, name: null },
				status: { id: null, name: null }
			}
		]);
		setFromDate(null);
		setToDate(null);
		props.clearFilter(_filter);
	};
	const handleDeleteRowFilter = key => {
		let newArray = [...filters];
		newArray.splice(key, 1);
		setFilters(newArray);
	};
	const handleAddFilter = () => {
		let newArray = [...filters];
		newArray.push({
			field: '',
			query: '',
			type: 'text',
			operators: '',
			overwrite: false
		});
		setFilters(newArray);
	};
	return (
		<React.Fragment>
			{filters.map((data, key) => (
				<Formsy key={key} className="flex flex-col justify-center w-full">
					<React.Fragment key={key}>
						<FuseAnimate animation="transition.slideLeftIn" delay={300}>
							<div className="grid gap-5 lg:grid-cols-2">

								{props.showInAccountReport ?
									<div className='grid gap-5 lg:grid-cols-2'>
										<React.Fragment>
											<FuseAutoCompleteFormsy
												label="Select Payment Mode"
												className="mx-4 mb-8 min-h-12"
												name={'mode' + key}
												options={mode}
												variant="outlined"
												value={data.mode}
												required
												onSelectValueChange={onPropsReceiveChange}
											/>
											<FuseAutoCompleteFormsy
												label="Select Transaction Type"
												className="mx-4 mb-8 min-h-12"
												name={'paymenttype' + key}
												options={type}
												variant="outlined"
												value={data.paymenttype}
												required
												onSelectValueChange={onPropsReceiveChange}
											/>
										</React.Fragment>
									</div>
									: <div className="grid gap-5 lg:grid-cols-3">
										{cols.length > 0 && (
											<React.Fragment>
												<FuseAutoCompleteFormsy
													label="Search In"
													className="mx-4 mb-8 min-h-12"
													name={'field' + key}
													options={cols}
													variant="outlined"
													value={data.field}
													required
													onSelectValueChange={onPropsReceiveChange}
												/>
											</React.Fragment>
										)}
										<React.Fragment>
											<FuseAutoCompleteFormsy
												label="Like In"
												className="mx-4 mb-8 min-h-12"
												name={'operator' + key}
												options={operators}
												variant="outlined"
												value={data.operators}
												onSelectValueChange={onPropsReceiveChange}
											/>
										</React.Fragment>

										<TextFieldFormsy
											className="mx-4 mb-8"
											type="text"
											name={'query' + key}
											label="Query"
											onChange={event => handleQueryChange(event, key)}
											value={data.query}
											variant="outlined"
											required
										/>
									</div>}

								{key === 0 && (filters[0].field || selectedFromDate || filters[0].mode || filters[0].paymenttype) && (
									<React.Fragment>
										<div className="grid gap-5 lg:grid-cols-3">
											<Button
												className="h-32 mx-4 mt-16 mb-16 normal-case whitespace-no-wrap"
												variant="contained"
												color="secondary"
												onClick={() => handleApplyFilter()}
												value="legacy"
											>
												Apply
											</Button>
											{!props.showInAccountReport && <Button
												className="h-32 mx-4 mt-16 mb-16 normal-case whitespace-no-wrap"
												variant="contained"
												color="primary"
												onClick={() => handleAddFilter()}
												value="legacy"
											>
												Add
											</Button>}
											<Button
												className="h-32 mx-4 mt-16 mb-16 text-white normal-case whitespace-no-wrap bg-gray-900 hover:bg-gray-900 hover:text-white"
												variant="contained"
												onClick={() => handleClearFilter()}
												value="legacy"
											>
												Clear
											</Button>
										</div>
									</React.Fragment>
								)}

								{key !== 0 && (
									<React.Fragment>
										<div className="grid gap-5 lg:grid-cols-3">
											<Button
												className="h-32 mx-4 mt-16 mb-16 text-white normal-case whitespace-no-wrap bg-red-900 hover:bg-red-900 hover:text-white"
												variant="contained"
												onClick={() => handleDeleteRowFilter(key)}
												value="legacy"
											>
												Delete
											</Button>
										</div>
									</React.Fragment>
								)}
							</div>
						</FuseAnimate>

						{data.field?.id === 'enach_payment_statusSchedule' && <Typography className="mx-3 text-green-700 text-11">* Scheduled Enach Status Code - 398</Typography>}
						{date && typeof data.field.id !== 'undefined' && data.field.id === 'end_date' && (
							<Typography className="mx-3 text-red-700 text-11">*Date Format should be 'YYYY-MM-dd'</Typography>
						)}
					</React.Fragment>
				</Formsy>
			))}
			<FuseAnimate animation="transition.slideRightIn" delay={300}>
				<Formsy>
					<div className="grid gap-5 lg:grid-cols-2">
						{props.documentShow === true && (
							<FuseAutoCompleteFormsy
								label="Status"
								className="mx-4 mt-8 mb-16"
								name="status"
								options={status_type}
								value={status}
								variant="outlined"
								required
								onSelectValueChange={onPropsReceiveChange}
							/>
						)}
					</div>
					{/* <div className="grid gap-5 lg:grid-cols-2">
						<KeyboardDatePicker
							margin="normal"
							id="dob"
							className="mx-4 mt-8 mb-16"
							label="From"
							format="DD-MM-yyyy"
							name="dob"
							value={selectedFromDate ? moment(selectedFromDate) : null}
							onChange={handleFromDateChange}
							KeyboardButtonProps={{
								'aria-label': 'change date'
							}}
							inputVariant="outlined"
						/>

						<KeyboardDatePicker
							margin="normal"
							id="dob"
							className="mx-4 mt-8 mb-16"
							label="To"
							format="DD-MM-yyyy"
							name="dob"
							value={selectedToDate ? moment(selectedToDate) : null}
							onChange={handleToDateChange}
							KeyboardButtonProps={{
								'aria-label': 'change date'
							}}
							inputVariant="outlined"
						/>
					</div> */}
				</Formsy>
			</FuseAnimate>
		</React.Fragment>
	);
}

export default TableFilter;
