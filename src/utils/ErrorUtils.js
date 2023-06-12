import React, { useEffect } from 'react';
import { useHistory } from 'react-router';
function ErrorUtils() {
	const history = useHistory();
	useEffect(() => {
		history.push('/pages/errors/error-500');
	});
	return <React.Fragment></React.Fragment>;
}

export default ErrorUtils;
