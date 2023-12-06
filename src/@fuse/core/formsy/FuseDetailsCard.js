import { Icon, Paper } from '@material-ui/core';
import Typography from '@material-ui/core/Typography';
import React from 'react';

function FuseCard(props) {
	return (
		<Paper className="w-full rounded-8 shadow-1 fuse-detail-card ">
			<div className="items-center content-start justify-between p-16">
				<div className="grid w-full grid-cols-1 mt-12 ">
					<Typography className="float-left font-700 text-24">{props.title}</Typography>
				</div>

				{props.icon ? (
					<div className="grid w-full grid-cols-2 mt-12 ">
						{props.subTitle ? (
							<React.Fragment>
								<div className="grid w-full h-48 grid-rows-2">
									<Typography className="pt-12 text-left text-12">Credit</Typography>
									<Typography className="text-left text-24">{props.subTitle}</Typography>
								</div>
								<div className="grid w-full h-48 grid-rows-2">
									<Typography className="justify-end pt-12 ml-20 text-12">Debit</Typography>
									<Typography className="justify-end ml-20 text-24">{props.name}</Typography>
								</div>
								{/* <Typography className="justify-end mt-16 ml-20 text-24 font-700">{props.name}</Typography> */}
							</React.Fragment>
						) : (
							<React.Fragment>
								<Typography className="mt-12 text-left font-600 ">{props.name}</Typography>

								<Icon className="justify-end mt-16 ml-48 text-40 ">{props.icon}</Icon>
							</React.Fragment>
						)}
					</div>
				) : props.subTitle ? (
					<div className="grid w-full grid-cols-2 mt-12 ">
						<div className="grid w-full h-48 grid-rows-2">
							<Typography className="pt-12 text-left text-13">Credit</Typography>
							<Typography className="mt-6 text-left text-20">{props.subTitle}</Typography>
						</div>
						<div className="grid w-full h-48 grid-rows-2">
							<Typography className="justify-end pt-12 ml-20 text-13">Debit</Typography>
							<Typography className="justify-end mt-6 ml-20 text-20">{props.name}</Typography>
						</div>
						{/* <Typography className="justify-end mt-16 ml-20 text-24 font-700">{props.name}</Typography> */}
					</div>
				) : (
					<React.Fragment>
						<div className="grid w-full grid-cols-1 mt-12 ">
							<Typography className="mt-12 text-left font-400" style={{ fontSize: '20px' }}>
								{props.name}
							</Typography>
						</div>
					</React.Fragment>
				)}
			</div>
		</Paper>
	);
}
export default FuseCard;
