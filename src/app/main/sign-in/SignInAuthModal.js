import { Button, TextField } from "@mui/material";
import React, { useState } from "react";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";

const SignInAuthModal = ({ loginAuth, setLoginAuth }) => {
  const [secretKey, setSecretKey] = useState("");

  const handleVerifySecretKey = () => {
    setLoginAuth(false);
  };

  return (
    <CommonActionModal
      open={loginAuth}
      title={"Please Enter Secret Key"}
      content={
        <>
          <form
            noValidate
            className="flex flex-col justify-end w-full mt-32"
          >
            <TextField
              className="w-full"
              type="password"
              value={secretKey}
              onChange={(e) => setSecretKey(e?.target?.value)}
            />
            <Button
              variant="contained"
              color="secondary"
              disabled={secretKey == "" ? true : false}
              onClick={handleVerifySecretKey}
            >
              Verify
            </Button>
          </form>
        </>
      }
    />
  );
};

export default SignInAuthModal;
