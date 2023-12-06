import JwtService from 'app/services/jwtService';
import React, { useEffect, useRef, useState } from 'react';
import IdleTimer from 'react-idle-timer';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router';
import AuthUtils from './AuthUtils';
import SessionTimeoutDialog from './SessionTimeoutDialog';
let countdownInterval;
let timeout;
const SessionTimeout = ({ isAuthenticated, logOut }) => {
	const history = useHistory();
	const [timeoutModalOpen, setTimeoutModalOpen] = useState(false);
	const user = useSelector(({ auth }) => auth.user);
	const [timeoutCountdown, setTimeoutCountdown] = useState(0);
	const idleTimer = useRef(null);
	const clearSessionTimeout = () => {
		clearTimeout(timeout);
	};
	const clearSessionInterval = () => {
		clearInterval(countdownInterval);
	};
	const [authUtils, setAuthUtils] = useState(false);

	useEffect(() => {
		setTimeout(() => {
			setAuthUtils(true);
		}, 2000);
	}, []);
	const handleLogout = async (isTimedOut = false) => {
		setTimeoutModalOpen(false);
		clearSessionInterval();
		clearSessionTimeout();
		logOut();
		JwtService.logout();
		JwtService.removeUserData(user);
	};
	const handleContinue = () => {
		setTimeoutModalOpen(false);
		clearSessionInterval();
		clearSessionTimeout();
	};
	const onActive = () => {
		if (!timeoutModalOpen) {
			clearSessionInterval();
			clearSessionTimeout();
		}
	};
	const onIdle = () => {
		const delay = 1000 * 5;
		if (isAuthenticated && !timeoutModalOpen) {
			timeout = setTimeout(() => {
				let countDown = 10;
				setTimeoutModalOpen(true);
				setTimeoutCountdown(countDown);
				countdownInterval = setInterval(() => {
					if (countDown > 0) {
						setTimeoutCountdown(--countDown);
					} else {
						handleLogout(true);
					}
				}, 1000);
			}, delay);
		}
	};

	return (
		<React.Fragment>
			{JwtService.getAccessToken() && (
				<React.Fragment>
					<IdleTimer
						ref={idleTimer}
						onActive={onActive}
						onIdle={onIdle}
						debounce={250}
						// timeout={150000}
						timeout={600000}
					/>
					<SessionTimeoutDialog
						countdown={timeoutCountdown}
						onContinue={handleContinue}
						onLogout={() => handleLogout(false)}
						open={timeoutModalOpen}
					/>
					{authUtils && <AuthUtils />}
				</React.Fragment>
			)}
		</React.Fragment>
	);
};
export default SessionTimeout;
