import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import store from "app/store/index";
import apiService from "src/app/services/apiService/apiService";
import { useEffect } from "react";

function SignOutPage({ signOut }) {
  const { user, userConfig } = store.getState()

  function handleUnsubscribeTopic() {
    const topic1 = `${userConfig?.data?.mode}_user_id_${user?.data?.id}`
    const topic2 = `${userConfig?.data?.mode}_businessclasso`
    const token = localStorage.getItem("FcmToken")

    const _payload = new FormData()
    _payload.append("topic[0]", topic1)
    _payload.append("topic[1]", topic2)
    _payload.append("token", token)

    if (token) {
      apiService.notificationUnsubscribe(_payload).then(res => {
      }).catch(error => console.log(error))
    }
  }

  useEffect(() => {
    handleUnsubscribeTopic()
  }, []);

  return (
    <CommonActionModal
      open={signOut}
      title={""}
      content={
        <>
          <div className="flex flex-col flex-auto items-center sm:justify-center min-w-0">
            <Paper className="flex items-center w-full sm:w-auto min-h-full sm:min-h-auto rounded-0 py-32 px-16 sm:p-48 sm:rounded-2xl sm:shadow">
              <div className="w-full max-w-320 sm:w-320 mx-auto sm:mx-0">
                <img
                  className="w-48 mx-auto"
                  src="assets/images/logo/Logo.png"
                  alt="logo"
                />

                <Typography className="mt-32 text-4xl font-extrabold tracking-tight leading-tight text-center">
                  You have signed out!
                </Typography>
              </div>
            </Paper>
          </div>
        </>
      }
    />

  );
}

export default SignOutPage;
