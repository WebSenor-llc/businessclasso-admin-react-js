import { yupResolver } from "@hookform/resolvers/yup";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Button, CircularProgress,IconButton, InputAdornment, TextField } from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import ApiService from "src/app/services/apiService";
import * as yup from "yup";


const schema = yup.object().shape({
  secretKey: yup
    .string()
    .required("Secret Key is required."),
})

const defaultValues = {
  secretKey: ""
}

const SignInAuthModal = ({ loginAuth, setLoginAuth }) => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };
  const [loading, setLoading] = useState(false);
  const { control, formState, handleSubmit } = useForm({
    mode: "onChange",
    defaultValues,
    resolver: yupResolver(schema),
  });

  const { errors } = formState;

  const handleVerifySecretKey = ({ secretKey }) => {
    setLoading(true);
    const _form = new FormData();
    _form.append('code', secretKey);
    ApiService.verifySecretKey(_form).then((res)=>{
      dispatch(showMessage({message: res?.data?.message, variant: "success"}));
      setLoginAuth(false);
    })
    .catch((error)=>{
      dispatch(showMessage({message: error.message, variant: "error"}));
      setLoginAuth(true);
    })
    .finally(()=>{
      setLoading(false);
    })
  };

  return (
    <CommonActionModal
      open={loginAuth}
      title={"Secret Key Verification"}
      content={
        <>
          <form
            noValidate
            className="flex flex-col items-end justify-end w-full mt-32"
            onSubmit={handleSubmit(handleVerifySecretKey)}
          >
            <Controller
              name="secretKey"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  className="mb-24"
                  label="Enter Secret Key"
                  autoFocus
                 
                  error={!!errors.secretKey}
                  helperText={errors?.secretKey?.message}
                  variant="outlined"
                  required
                  fullWidth
                  type={showPassword?"text":"password"}
                  InputProps={{
                  endAdornment:(
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff className="text-20"/> : <Visibility className="text-20"/>}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
                />
              )}
            />
            {loading ?
              <Button
              variant="disabled"
              color="secondary"
              className="w-max mt-10"
            >
              <CircularProgress size={20} color="inherit" /> 
            </Button>
            :
            <Button
              variant="contained"
              color="secondary"
              className="w-max mt-10"
              type="submit"
            >
              Verify
            </Button>}
          </form>
        </>
      }
    />
  );
};

export default SignInAuthModal;
