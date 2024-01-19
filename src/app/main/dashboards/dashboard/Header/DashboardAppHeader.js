import { Autocomplete, TextField } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import { selectUser } from "app/store/userSlice";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import ApiService from "src/app/services/apiService";

function DashboardAppHeader(props) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const { t } = useTranslation("dashboard");
  const [usersLoading, setUsersLoading] = useState(false);
  const [searchOptions, setSearchOptions] = useState([]);
  const [debounceTime, setDebounceTime] = useState(null);
  const allPermissions = useSelector(({ auth }) => auth?.permissions);

  function searchUsers(searchedText) {
    if (debounceTime) {
      clearTimeout(debounceTime);
    };
    if (!searchedText) {
      setSearchOptions([]);
      setUsersLoading(false);
      return;
    } else {
      setDebounceTime(setTimeout(() => {
        ApiService.getPartnerPromoter(searchedText)
          .then((response) => {
            const temp = [];
            response?.data?.data?.map((item) => {
              let user_type
              if (item?.is_vendor == 1 && item?.is_store == 1) {
                user_type = "vendor";
              } else if (item?.is_agent == 1) {
                user_type = "agent";
              } else if (item?.is_store == 1 && item?.is_vendor == null) {
                user_type = 'store'
              } else {
                user_type = 'customer'
              }
              temp.push({ id: item?.id, label: item?.name, user_type });
            });
            setSearchOptions(temp);
          })
          .catch((error) => {
            console.log(error);
          })
          .finally(() => {
            setUsersLoading(false);
          });
      }, 1000));
    }
  }

  function handleUserNavigation(value) {
    if (value?.user_type == "agent") {
      navigate("/apps/promoters/overview/" + value?.id);
    } else if (value?.user_type == "vendor") {
      navigate("/apps/partner-view/" + value?.id);
    } else if (value?.user_type == 'store') {
      navigate("/apps/partner-store/" + value?.id);
    } else {
      navigate("/apps/customer-view/" + value?.id);
    }
  }

  return (
    <div className="flex flex-col w-full px-24 sm:px-32">
      <div className="flex flex-col sm:flex-row flex-auto sm:items-center min-w-0 my-32 sm:my-48">
        <div className="flex flex-auto items-center min-w-0">
          <Avatar
            className="flex-0 w-64 h-64 uppercase"
            alt="user photo"
            src={user?.data?.photoURL}
          >
            {user?.data?.displayName[0]}
          </Avatar>
          <div className="flex flex-col min-w-0 mx-16">
            <Typography className="text-2xl md:text-5xl block font-400 tracking-tight leading-7 md:leading-snug truncate capitalize">
              {`${t("WELCOME")},`}
              <br />
              <span className="font-600">
                {user?.data?.displayName}
              </span>
            </Typography>
          </div>
        </div>
        <div className="flex items-center mt-24 sm:mt-0 sm:mx-8 space-x-12">
          <Autocomplete
            id="dashboard-search"
            className="w-[380px]"
            loading={usersLoading}
            options={searchOptions}
            onChange={(event, item) => handleUserNavigation(item)}
            onInputChange={(event, inputValue) => {
              if (event.target?.value == inputValue) {
                setUsersLoading(true);
                searchUsers(inputValue);
              }
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Search Partner/Business/Promoter/Customer"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "50px",
                  },
                }}
              />
            )}
          />
        </div>
      </div>
    </div>
  );
}

export default DashboardAppHeader;
