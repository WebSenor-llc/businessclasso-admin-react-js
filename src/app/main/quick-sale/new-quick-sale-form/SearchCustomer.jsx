import store from "app/store/index";
import { useEffect, useState } from "react";
import { Autocomplete, TextField } from "@mui/material";
import apiService from "src/app/services/apiService/apiService";
import commonUtils from "src/utils/commonUtils";

const SearchCustomer = ({
  isGst,
  selected,
  setValue,
  supplyState,
  setSelected,
  disabledState,
  setSupplyState,
}) => {
  const { user } = store.getState();
  const [states, setStates] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [searching, setSearching] = useState(false);
  const [debounceTime, setDebounceTime] = useState(null);

  useEffect(() => {
    getStates();
  }, []);

  function getStates() {
    apiService
      .getStates(101)
      .then((res) => {
        if (res?.status == 200) {
          const tempStates = [];
          res?.data?.map((item) => {
            tempStates.push({ id: item?.id, label: item?.name });
          });
          setStates(tempStates);
        }
      })
      .catch((error) => console.log(error));
  }

  const searchCustomer = (query) => {
    if (query?.trim() < 10) {
      setCustomers([]);
      return;
    }

    if (debounceTime) {
      clearTimeout(debounceTime);
    }

    setDebounceTime(
      setTimeout(async () => {
        setSearching(true);
        try {
          const res = await apiService.getDropdownDataWithPagination(
            `customer-list?store_id=${user?.data?.selected_store?.id}&`,
            query?.trim()
          );

          if (res?.data) {
            const temp = [];
            for (const item of res?.data) {
              temp.push({
                id: item?.id,
                name: item?.name,
                label: item?.mobile,
                mobile: item?.mobile,
                role_name: item?.role_name,
              });
            }

            if (temp?.length) {
              setCustomers(temp);
            } else {
              setCustomers([]);
              setSelected({
                id: "",
                name: "",
                label: query,
                mobile: query,
              });
              setSupplyState({ id: "", label: "" });
            }
          }
        } catch (error) {
          console.log(error);
        } finally {
          setSearching(false);
        }
      }, 1500)
    );
  };

  const handleSelectCustomer = (item) => {
    if (user?.data?.selected_store?.state === item?.address?.state) {
      setValue("isSameState", true);
    }
    console.log(item);
    setSelected(item);
    setSupplyState({
      id: item?.address?.id ?? "",
      label: item?.address?.state ?? "",
    });
  };

  return (
    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-20 mt-10">
      <Autocomplete
        value={selected}
        options={customers}
        loading={Boolean(searching)}
        filterOptions={(options) => options}
        onInputChange={(event, newInputValue) => {
          if (event?.target.value === newInputValue) {
            searchCustomer(newInputValue);
          }
        }}
        onChange={(_, item) => handleSelectCustomer(item)}
        renderOption={(props, option) => (
          <li {...props} key={option?.id}>
            <div className="flex flex-col w-full">
              <div className="flex items-center gap-10 w-full">
                <p>{option?.name}</p>
                <p clssName="text-gray-600 text-sm">
                  {option?.role_name
                    ? `(${commonUtils.convertKeyToTitle(option?.role_name)})`
                    : ""}
                </p>
              </div>
              <p className="text-gray-600 text-sm">{option?.mobile}</p>
            </div>
          </li>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            type="number"
            label={"Customer mobile number"}
          />
        )}
      />

      {selected?.label && (
        <>
          <TextField
            value={selected?.name}
            label={"Customer name"}
            onChange={(ev) =>
              setSelected({ ...selected, name: ev.target.value })
            }
          />

          {isGst && (
            <>
              <Autocomplete
                disablePortal
                options={states}
                value={supplyState}
                readOnly={disabledState}
                onChange={(_, item) => setSupplyState(item)}
                renderInput={(params) => (
                  <TextField {...params} label={"Supply State"} />
                )}
              />

              <TextField
                value={selected?.address}
                label={"Delivery address"}
                onChange={(ev) =>
                  setSelected({ ...selected, address: ev.target.value })
                }
              />
            </>
          )}
        </>
      )}
    </div>
  );
};

export default SearchCustomer;
