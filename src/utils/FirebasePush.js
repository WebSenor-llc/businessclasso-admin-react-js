import JwtService from 'app/services/jwtService';
import React, { Component } from 'react';
import AppConfig from './appConfig';
import firebase from './firebase';
import http from './http';
class FirebasePush extends Component {
	constructor(props) {
		super(props);

		this.state = {
			// badge: true,
			open: false
		};
	}

	noticount = async () => { };
	componentDidMount() {
		let token = '';

		if (JwtService.getAccessToken()) {
			this.noticount();
			const messaging = firebase.messaging();

			if (firebase.messaging.isSupported()) {
				messaging
					.requestPermission()
					.then(function () {
						return messaging.getToken();
					})
					.then(function (token) {
						token = token;
						localStorage.setItem('pushToken', token);
						let formData = new FormData();
						formData.append('token', token);
						formData.append(
							'topic',
							AppConfig.apiUrl.search('backend_staging') > 0
								? 'T' + '_User_ID_' + localStorage.getItem(AppConfig.localUserIdkey)
								: 'L' + '_User_ID_' + localStorage.getItem(AppConfig.localUserIdkey)
						);
						http.post('/subscribe', formData).then(response => { });
					})
					.catch(function (err) {
						// console.log('Unable to get permission to notify.', err);
					});

				messaging.onMessage(function (payload) {
					let action_id = payload.data.action_id;
					// localStorage.setItem('action', action_id);
					const notificationOption = {
						body: payload.notification.body,
						icon: payload.notification.icon
					};

					if (Notification.permission === 'granted') {
						var notification = new Notification(payload.notification.title, notificationOption);

						notification.onclick = function (ev) {
							ev.preventDefault();
							window.open('/chats', '_blank');
							notification.close();
						};
					}
				});
			} else {
				//do nothing
			}
		}
	}
	render() {
		return <React.Fragment></React.Fragment>;
	}
}

export default FirebasePush;
