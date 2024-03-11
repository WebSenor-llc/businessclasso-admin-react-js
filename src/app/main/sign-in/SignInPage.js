import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Link, useLocation, useNavigate } from "react-router-dom";
import * as yup from "yup";
import _ from "@lodash";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import EmailIcon from '@mui/icons-material/Email';
import { useDispatch } from "react-redux";
import { CircularProgress, IconButton, InputAdornment } from "@mui/material";
import JwtService from "src/app/services/jwtService";
import { setUser } from "app/store/userSlice";
import { showMessage } from "app/store/fuse/messageSlice";
import SignInAuthModal from "./SignInAuthModal";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import PersonIcon from '@mui/icons-material/Person';
import { username_reg } from "src/utils/regex";

/**
 * Form Validation Schema
 */
const schema = yup.object().shape({
  username: yup
    .string()
    .required("You must enter a username.")
    .matches(username_reg, "Space not allowed in username."),
  email: yup
    .string()
    .email("You must enter a valid email")
    .required("You must enter a email"),
  password: yup
    .string()
    .required("Please enter your password.")
    .min(4, "Password is too short - must be at least 4 chars."),
});

const defaultValues = {
  username: "",
  email: "",
  password: "",
  remember: true,
};

function SignInPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch();
  const location=useLocation();
  const [loading, setLoading] = useState(false);
  const [loginAuth, setLoginAuth] = useState(true);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };
  const { control, formState, handleSubmit, setValue } = useForm({
    mode: "onChange",
    defaultValues,
    resolver: yupResolver(schema),
  });

  const { isValid, dirtyFields, errors } = formState;

  function onSubmit({ username, email, password }) {
    setLoading(true);

    JwtService.signInWithEmailAndPassword(username, email, password)
      .then((res) => {
        // let user = {
        //   role: [response?.data?.user?.roles[0]?.name],
        //   data: {
        //     redirectUrl: "/",
        //     displayName: response?.data?.user?.name,
        //     photoURL: response?.data?.user?.profile_image,
        //     email: response?.data?.user?.email,
        //     id: response?.data?.user?.id,
        //     mobile: response?.data?.user?.mobile ?? "",
        //     shortcuts: [],
        //     wallet_balance: response?.data.user?.wallet_balance,
        //   },
        // };
        // localStorage.setItem(
        //   AppConfig.userUuid,
        //   response?.data?.user?.uuid
        // )
        // localStorage.setItem(
        //   AppConfig.localRoleKey,
        //   response?.data.user?.roles[0]?.name
        // );
        // localStorage.setItem(
        //   AppConfig.localUserIdkey,
        //   response?.data?.user?.id
        // );
        // response.data["user"] = user;
        dispatch(showMessage({ message: "OTP sent successfully", variant: 'success' }))
        navigate("/otp-verification", { state: { userData: res?.user } })

        // setTimeout(() => {
        //   window.location.reload()
        // }, 1000)
        // dispatch(setUser(user));
        // return dispatch(loginSuccess());
      })
      .catch((error) => {
        setError(error?.message);
        setLoading(false)
        // return dispatch(loginError(error));
      }).finally(() => setLoading(false));
  }

  /* if(loginAuth){
    return (
      
    )
  }
 */
useEffect(()=>{
  if(location.pathname.includes('super-admin')){
    localStorage.setItem('authPath','super-admin')
    sessionStorage.setItem('authPath','super-admin')
  }else{
    localStorage.setItem('authPath','admin');
    sessionStorage.setItem('authPath','admin')
  }
},[])
  return (
    loginAuth&&location.pathname.includes('super-admin') ?
      <SignInAuthModal
        loginAuth={loginAuth}
        setLoginAuth={setLoginAuth}
      />
      : <div className="flex flex-col sm:flex-row items-center md:items-start sm:justify-center md:justify-start flex-1 min-w-0">
        <Paper className="h-full sm:h-auto md:flex md:items-center md:justify-end w-full sm:w-auto md:h-full md:w-1/3 py-8 px-16 sm:p-48 md:p-64 sm:rounded-2xl md:rounded-none sm:shadow md:shadow-none ltr:border-r-1 rtl:border-l-1">
          <div className="w-full max-w-320 sm:w-320 mx-auto sm:mx-0">


            <Typography className="mt-32 text-4xl font-extrabold tracking-tight leading-tight">
              Sign in
            </Typography>

            <form
              name="loginForm"
              noValidate
              className="flex flex-col justify-center w-full mt-32"
              onSubmit={handleSubmit(onSubmit)}
            >
             
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    className="mb-24"
                    label="Email"
                    type="email"
                    error={!!errors.email}
                    helperText={errors?.email?.message}
                    variant="outlined"
                    required
                    autoFocus
                    fullWidth
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            edge="end"
                          >
                            <EmailIcon className="text-20" />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                )}
              />
                <Controller
                name="username"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    className="mb-24"
                    label="Username"
                    
                    type="text"
                    onChange={(e) => {
                      field.onChange(e)
                      setValue("username", e.target?.value?.toLowerCase())
                    }}
                    error={!!errors.username}
                    helperText={errors?.username?.message}
                    variant="outlined"
                    required
                    fullWidth
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            edge="end"
                          >
                            <PersonIcon className="text-20" />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                )}
              />

              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    className="mb-24"
                    label="Password"

                    error={!!errors.password}
                    helperText={errors?.password?.message}
                    variant="outlined"
                    required
                    fullWidth
                    type={showPassword ? "text" : "password"}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label="toggle password visibility"
                            onClick={handleClickShowPassword}
                            onMouseDown={handleMouseDownPassword}
                            edge="end"
                          >
                            {showPassword ? <Visibility className="text-20" /> : <VisibilityOff className="text-20" />}
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                )}
              />

              {error && (
                <div className="text-center">
                  <Typography className="mx-3 text-red-600 text-sm">
                    {error}
                  </Typography>
                </div>
              )}

              {!loading ? (
                <Button
                  variant="contained"
                  color="secondary"
                  className=" w-full mt-16"
                  aria-label="Sign in"
                  disabled={_.isEmpty(dirtyFields) || !isValid}
                  type="submit"
                  size="large"
                >
                  Sign in
                </Button>
              ) : (
                <Button
                  variant="contained"
                  color="secondary"
                  className=" w-full mt-16"
                  size="large"
                >
                  <CircularProgress color="inherit" size={22} />
                </Button>
              )}
            </form>
          </div>
        </Paper>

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
              sx={{ color: "primary.light" }}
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
            sx={{ color: "primary.light" }}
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
            <rect
              width="220"
              height="192"
              fill="url(#837c3e70-6c3a-44e6-8854-cc48c737b659)"
            />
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
      </div>
  );
}

export default SignInPage;
