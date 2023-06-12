import FuseAnimate from '@fuse/core/FuseAnimate';
import { Paper, Typography } from '@material-ui/core';
import Avatar from '@material-ui/core/Avatar';
import Button from '@material-ui/core/Button';
import CircularProgress from '@material-ui/core/CircularProgress';
import { makeStyles } from '@material-ui/core/styles';
import apiService from 'app/services/apiService';
import clsx from 'clsx';
import React, { useEffect } from 'react';
import Tree from 'react-d3-tree';
import AppConfig from 'utils/appConfig';
const useStyles = makeStyles(theme => ({
	root: {
		display: 'flex',
		'& > *': {
			margin: theme.spacing(1)
		}
	},
	small: {
		width: theme.spacing(5),
		float: 'right',
		height: theme.spacing(5)
	},
	dialog: {
		position: 'absolute',
		right: 10,
		top: 50
	},
	large: {
		width: theme.spacing(7),
		float: 'left',
		height: theme.spacing(7)
	},
	treeWrapper: {
		backgroundColor: theme.palette.secondary.main
	},
	paper: { backgroundColor: theme.palette.primary.main }
}));
// This is a simplified example of an org chart with a depth of 2.
// Note how deeper levels are defined recursively via the `children` property.
const orgChart = {
	name: localStorage.getItem(AppConfig.localRoleKey),
	id: 553,
	children: [
		{
			name: 'Manager',
			id: 756,
			children: [
				{
					name: 'Foreman',
					id: 756,
					children: [
						{
							name: 'Worker',
							id: 756
						}
					]
				},
				{
					name: 'Foreman',
					id: 756,
					children: [
						{
							name: 'Worker'
						}
					]
				}
			]
		}
	]
};

const translate = { x: 450, y: 100 };

const nodeSize = {
	x: 150,
	y: 150
};

export default function AdvanceTree(props) {
	const [openUserDetailModal, setUserDetailModalClose] = React.useState(false);
	const [loading, setLoading] = React.useState(false);
	const [user, setUser] = React.useState(null);
	const [treeData, setTreeData] = React.useState(null);

	const classes = useStyles();

	useEffect(() => {
		if (props.treeData) {
			setTreeData(props.treeData);
		}
	}, []);

	const handleModalClose = () => {
		setUserDetailModalClose(false);
	};
	const nodeClick = event => {};
	const nodeOver = event => {
		if (event.data.id) {
			getUser(event.data.id);
		}

		setUserDetailModalClose(true);
	};

	const getUser = userId => {
		setLoading(true);
		apiService.getSingleUser(userId).then(res => {
			if (res.code === 200) {
				setUser(res.data);
				setLoading(false);
			}
		});
	};

	return (
		<React.Fragment>
			{openUserDetailModal && (
				<React.Fragment>
					{!loading && (
						<FuseAnimate animation="transition.slideRightIn" delay={100}>
							<React.Fragment>
								<Paper className={clsx('w-full  shadow-none h-80 rounded-8 fuse-detail-card', classes.paper)}>
									<div className="items-center content-start justify-between ">
										<div className="flex flex-col justify-center mx-5 ">
											<div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-1">
												<div className="grid col-span-2 lg:grid-cols-4">
													<div>
														{user?.Imagesrc && (
															<Avatar alt="Remy Sharp" src={user?.Imagesrc} className={classes.large} />
														)}
														{!user?.Imagesrc && (
															<Avatar
																alt="Remy Sharp"
																src={'assets/images/avatars/Shepard.jpg'}
																className={classes.large}
															/>
														)}
													</div>
													<div className="col-span-3">
														{(user?.system_id || user?.name) && (
															<React.Fragment>
																<Typography variant="subtitle1" color="secondary">
																	Sponsor ID: <strong>{user?.system_id}</strong>
																	<Typography variant="subtitle1" color="secondary">
																		Name: <strong>{user?.name}</strong>
																	</Typography>
																</Typography>
															</React.Fragment>
														)}
													</div>
												</div>
												<div className="">
													{(treeData.customer_count || treeData.agent_count) && (
														<React.Fragment>
															<Typography variant="subtitle1" color="secondary">
																Total Customers: <strong>{treeData.customer_count}</strong>
																<Typography variant="subtitle1" color="secondary">
																	Total IBP: <strong>{treeData.agent_count}</strong>
																</Typography>
															</Typography>
														</React.Fragment>
													)}
												</div>
												<div className="">
													{(user?.user_level || treeData.agent_customer_count) && (
														<Typography variant="subtitle1" color="secondary">
															User Level: <strong>{user?.user_level}</strong>
															<Typography variant="subtitle1" color="secondary">
																IBP With Customers: <strong>{treeData.agent_customer_count}</strong>
															</Typography>
														</Typography>
													)}
												</div>
												<div className="">
													{user?.mobile && (
														<React.Fragment>
															<div className="grid lg:grid-rows-2">
																<Typography variant="subtitle1" color="secondary">
																	Mobile No: <strong>{user?.mobile}</strong>
																</Typography>
																<Button
																	className="float-right h-32 normal-case whitespace-no-wrap w-96"
																	variant="contained"
																	color="secondary"
																	onClick={() =>
																		window.open(
																			process.env.PUBLIC_URL + '/apps/customers/customer-view/' + user?.id,
																			'_blank'
																		)
																	}
																>
																	More
																</Button>
															</div>
														</React.Fragment>
													)}
												</div>
											</div>
										</div>
									</div>
								</Paper>
							</React.Fragment>
						</FuseAnimate>
					)}
					{loading && (
						<React.Fragment>
							<FuseAnimate animation="transition.slideRightIn" delay={100}>
								<div className="grid grid-cols-1 gap-10 mx-10 justify-items-center ">
									<CircularProgress className="m-16 " />
								</div>
							</FuseAnimate>
						</React.Fragment>
					)}
				</React.Fragment>
			)}
			{treeData && (
				<React.Fragment>
					<div
						id="treeWrapper"
						style={{
							width: '100%',
							height: '100%',
							marginTop: '80px',
							position: 'fixed'
						}}
						className={classes.treeWrapper}
					>
						<Tree
							orientation={'vertical'}
							nodeSvgShape={{ shape: 'circle', shapeProps: { r: 30, fill: 'red' } }}
							enableLegacyTransition={true}
							transitionDuration={500}
							translate={translate}
							nodeSize={nodeSize}
							data={treeData.user_ree}
							onNodeClick={e => nodeClick(e)}
							onNodeMouseOver={e => nodeOver(e)}
							// onNodeMouseOut={e => nodeOut(e)}
							styles={{
								circle: {
									stroke: 'red',
									strokeWidth: '2px'
								}
							}}
						/>
					</div>
				</React.Fragment>
			)}
		</React.Fragment>
	);
}
