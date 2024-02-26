import { Autocomplete, TextField } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import ApiService from "src/app/services/apiService";

function DashboardAppHeader() {
  const { t } = useTranslation('dashboard')
  const navigate = useNavigate();
  const [usersLoading, setUsersLoading] = useState(false);
  const [searchOptions, setSearchOptions] = useState([]);
  const [debounceTime, setDebounceTime] = useState(null);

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
              temp.push({ id: item?.id, label: item?.name, role_name: item?.role_name });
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
    if (value?.role_name == "agent") {
      navigate("/apps/promoters/overview/" + value?.id);
    } else if (value?.role_name == "vendor") {
      navigate("/apps/partner-view/" + value?.id);
    } else if (value?.role_name == 'store') {
      navigate("/apps/partner-store/" + value?.id);
    } else {
      navigate("/apps/customer-view/" + value?.id);
    }
  }

  return (
    <div className="flex flex-col w-full px-24 sm:px-12">
      <div className="flex flex-col sm:flex-row flex-auto sm:items-center min-w-0 ">
        <div className="flex-auto"></div>
        <div className="flex items-center mt-10 sm:mt-10 sm:mx-8 space-x-12">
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
                label={t("SEARCHPARTNER")}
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
