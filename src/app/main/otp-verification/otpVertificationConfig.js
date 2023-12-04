import authRoles from '../../auth/authRoles';
import OTPVerification from './OTPVerification';
import en from "./i18n/en"
import tr from "./i18n/tr"
import i18next from 'i18next';

i18next.addResourceBundle('en', 'otp-verification', en);
i18next.addResourceBundle('tr', 'otp-verification', tr);

const OtpVertificationConfig = {
    settings: {
        layout: {
            config: {
                navbar: {
                    display: false,
                },
                toolbar: {
                    display: false,
                },
                footer: {
                    display: false,
                },
                leftSidePanel: {
                    display: false,
                },
                rightSidePanel: {
                    display: false,
                },
            },
        },
    },
    auth: authRoles.onlyGuest,
    routes: [
        {
            permission: '',
            path: 'otp-verification',
            element: <OTPVerification />
        }
    ]
}

export default OtpVertificationConfig