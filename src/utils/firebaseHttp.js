import axios from 'axios';
import AppConfig from './appConfig';
import JwtService from 'src/app/services/jwtService';

const firebaseHttp = axios.create({
	baseURL: AppConfig.firebaseUrl,
	timeout: 55000,
	headers: {
		Accept: 'application/json',
		'Content-Type': 'multipart/form-data'
	}
});

firebaseHttp.interceptors.request.use(async config => {
	if (JwtService.getAccessToken()) {
		const token = AppConfig.firebaseFCMKEY;
		config.headers.Authorization = token ? 'key=' + token : 'key=';
	}

	return config;
});

firebaseHttp.interceptors.response.use(
	async function (response) {
		return { status: true, code: response.status, data: response.data };
	},
	function ({ response }) {
		// return Promise.reject({status: false, code: response.status, ...response.data});
		if (typeof response !== 'undefined') {
			return { status: false, code: response.status, ...response.data };
		} else {
			return { status: false, code: 504, message: 'Gateway Timeout.' };
		}
	}
);

export default {
	/**
	 *
	 * @param {*} url
	 * @param {*} data
	 * @returns
	 */

	get: async function (url, data) {
		return new Promise((resolve, reject) => {
			firebaseHttp
				.get(url, { params: data })
				.then(res => {
					resolve(res);
				})
				.catch(error => {
					reject(error);
				});
		});
	},

	/**
	 *
	 * @param {*} url
	 * @param {*} data
	 * @returns
	 */
	getSync: function (url, data) {
		return new Promise((resolve, reject) => {
			firebaseHttp
				.get(url, { params: data })
				.then(res => {
					resolve(res);
				})
				.catch(error => {
					reject(error);
				});
		});
	},

	/**
	 *
	 * @param {*} url
	 * @param {*} data
	 * @returns
	 */

	post: async function (url, data) {
		return new Promise((resolve, reject) => {
			firebaseHttp
				.post(url, data)
				.then(res => {
					resolve(res);
				})
				.catch(error => {
					reject(error);
				});
		});
	},

	/**
	 *
	 * @param {*} url
	 * @param {*} data
	 * @returns
	 */

	put: async function (url, data) {
		return new Promise((resolve, reject) => {
			firebaseHttp
				.put(url, data)
				.then(res => {
					resolve(res);
				})
				.catch(error => {
					reject(error);
				});
		});
	},

	/**
	 *
	 * @param {*} url
	 * @param {*} data
	 * @returns
	 */

	delete: async function (url, data) {
		return new Promise((resolve, reject) => {
			firebaseHttp
				.delete(url, data)
				.then(res => {
					resolve(res);
				})
				.catch(error => {
					reject(error);
				});
		});
	},

	/**
	 *
	 * @param {*} url
	 * @param {*} data
	 * @returns
	 */

	options: async function (url, data) {
		return new Promise((resolve, reject) => {
			firebaseHttp
				.options(url, data)
				.then(res => {
					resolve(res);
				})
				.catch(error => {
					reject(error);
				});
		});
	},
	fetch: options => firebaseHttp(options)
};
