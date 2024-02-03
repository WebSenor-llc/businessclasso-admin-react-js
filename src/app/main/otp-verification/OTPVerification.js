import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import { useLocation } from "react-router-dom"
import { useEffect, useState } from 'react';
import apiService from 'src/app/services/apiService/apiService';
import _ from "@lodash"
import store from 'app/store/index';
import { showMessage } from 'app/store/fuse/messageSlice';
import AppConfig from 'src/utils/appConfig';
import { setUser } from 'app/store/userSlice';
import { loginSuccess } from 'src/app/auth/store/loginSlice';
import JwtService from 'src/app/services/jwtService';

const schema = yup.object().shape({
    otp: yup.string().required("Please enter mobile otp.")
        .min(6, "OTP must be 6 digits only.").max(6, "OTP must be 6 digits only."),
    email_otp: yup.string().required("Please enter email otp.")
        .min(6, "OTP must be 6 digits only.").max(6, "OTP must be 6 digits only."),
});

function OTPVerification() {
    const location = useLocation()
    const [showOTP, setShowOTP] = useState(false)
    const [loading, setLoading] = useState(false)
    const [userData, setUserData] = useState(null)
    const { control, formState, handleSubmit } =
        useForm({ mode: 'onChange', resolver: yupResolver(schema) });
    const { isValid, dirtyFields, errors } = formState;

    useEffect(() => {
        if (location?.state?.userData) {
            setUserData(location?.state?.userData)
        }
    }, [])

    function handleKeyPress(event) {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };

    function onSubmit(data) {
        setLoading(true)
        const _payload = new FormData()
        _payload.append("user_id", userData?.id)
        _payload.append("otp", data?.otp)
        _payload.append("email_otp", data?.email_otp)
        apiService.otpVerify(_payload).then(res => {
            if (res) {
                let user = {
                    role: [res?.user?.roles[0]?.name],
                    data: {
                        redirectUrl: "/",
                        displayName: res?.user?.name,
                        photoURL: res?.user?.profile_image,
                        email: res?.user?.email,
                        id: res?.user?.id,
                        mobile: res?.user?.mobile ?? "",
                        shortcuts: [],
                        wallet_balance: res.user?.wallet_balance,
                        selected_store: res?.user?.selected_store
                    }
                }
                localStorage.setItem(
                    AppConfig.userUuid,
                    res?.user?.uuid
                )
                localStorage.setItem(
                    AppConfig.localRoleKey,
                    res.user?.roles[0]?.name
                );
                localStorage.setItem(
                    AppConfig.localUserIdkey,
                    res?.user?.id
                );
                store.dispatch(setUser(user));
                store.dispatch(loginSuccess())
                JwtService.setSession(res?.access_token)
                setTimeout(() => {
                    window.location.reload()
                }, 1000)
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => {
            console.log(error)
            if (error?.code == 422) {
                store.dispatch(showMessage({ message: error?.error || error?.message, variant: 'error' }))
            }
        }).finally(() => setLoading(false))
    }

    return (
        <div className="flex flex-col flex-auto items-center sm:justify-center min-w-0 md:p-32 bg-[#eaeaea]">
            <Paper className="flex w-full sm:w-auto min-h-full sm:min-h-auto md:w-full md:max-w-6xl rounded-0 sm:rounded-2xl sm:shadow overflow-hidden">
                <div className="w-full sm:w-auto py-32 px-16 sm:p-48 md:p-64 rtl:border-r-1 ltr:border-l-1">
                    <div className="w-full max-w-320 sm:w-320 mx-auto sm:mx-0">
                        <Typography className="mt-32 text-4xl font-extrabold tracking-tight leading-tight">
                            OTP Verification
                        </Typography>

                        <form
                            name="registerForm"
                            noValidate
                            className="flex flex-col justify-center w-full mt-32"
                            onSubmit={handleSubmit(onSubmit)}
                        >
                            <Controller
                                name="otp"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        className="mb-24"
                                        label="Mobile OTP"
                                        autoFocus
                                        type={"password"}
                                        error={!!errors.otp}
                                        helperText={errors?.otp?.message}
                                        variant="outlined"
                                        required
                                        fullWidth
                                        InputProps={{
                                            inputProps: {
                                                min: 0,
                                                inputMode: 'numeric',
                                                onKeyPress: handleKeyPress
                                            },
                                        }}
                                    />
                                )}
                            />

                            <Controller
                                name="email_otp"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        className="mb-24"
                                        label="Email OTP"
                                        type={"password"}
                                        error={!!errors.email_otp}
                                        helperText={errors?.email_otp?.message}
                                        variant="outlined"
                                        required
                                        fullWidth
                                        InputProps={{
                                            inputProps: {
                                                min: 0,
                                                inputMode: 'numeric',
                                                onKeyPress: handleKeyPress
                                            },
                                        }}
                                    />
                                )}
                            />

                            <Button
                                variant="contained"
                                color="secondary"
                                className=" w-full mt-4"
                                aria-label="Register"
                                disabled={_.isEmpty(dirtyFields) || !isValid || Boolean(loading)}
                                type="submit"
                                size="large"
                            >
                                Submit
                            </Button>

                            <Typography className="mt-32 text-md font-medium" color="text.secondary">
                                <span>Back to</span>
                                <Link className="ml-4" to={localStorage.getItem('authPath')==='super-admin'?'/super-admin/sign-in':"/sign-in"}>
                                    Sign In
                                </Link>
                            </Typography>
                        </form>
                    </div>
                </div>

                <Box
                    className="relative hidden md:flex flex-auto items-center justify-center h-full p-64 lg:px-112 overflow-hidden"
                    sx={{ backgroundColor: "#86bcde" }}
                >
                    <svg
                        className="absolute inset-0 pointer-events-none"
                        viewBox="0 0 960 540"
                        width="100%"
                        height="100%"
                        preserveAspectRatio="xMidYMax slice"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <Box
                            component="g"
                            sx={{ color: 'primary.light' }}
                            className="opacity-20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="100"
                        >
                            <circle r="234" cx="196" cy="23" />
                            <circle r="234" cx="790" cy="491" />
                        </Box>
                    </svg>
                    <Box
                        component="svg"
                        className="absolute -top-64 -right-64 opacity-20"
                        sx={{ color: 'primary.light' }}
                        viewBox="0 0 220 192"
                        width="220px"
                        height="192px"
                        fill="none"
                    >
                        <defs>
                            <pattern
                                id="837c3e70-6c3a-44e6-8854-cc48c737b659"
                                x="0"
                                y="0"
                                width="20"
                                height="20"
                                patternUnits="userSpaceOnUse"
                            >
                                <rect x="0" y="0" width="4" height="4" fill="currentColor" />
                            </pattern>
                        </defs>
                        <rect width="220" height="192" fill="url(#837c3e70-6c3a-44e6-8854-cc48c737b659)" />
                    </Box>

                    <div className="z-10 bg-white rounded-md relative w-full max-w-2xl">
                        <div className="text-7xl relative font-bold leading-none  ">
                            <div className="absolute top-64 left-44">Welcome to</div>
                            <div className="">
                                <img className="w-full" src="assets/images/logo/Logo.png" alt="logo" />
                            </div>
                        </div>
                    </div>
                </Box>
            </Paper>
        </div>
    )
}

export default OTPVerification