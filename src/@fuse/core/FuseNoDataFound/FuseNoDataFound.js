import React from 'react';
// import FuseAnimate from '.';
import { Typography } from '@mui/material';
import FuseAnimate from '../FuseAnimate/FuseAnimate';
function FuseNoDataFound(props) {
	return (
		<React.Fragment>
			<FuseAnimate animation="transition.slideUpIn" delay={100}>
				<div className="flex items-center justify-center flex-1 h-full">
					<Typography color="textSecondary" variant="h5">
						There are no {props.title}!
					</Typography>
				</div>
			</FuseAnimate>
		</React.Fragment>
	);
}
export default FuseNoDataFound;
