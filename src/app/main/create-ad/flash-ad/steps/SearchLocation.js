import { Typography, CircularProgress } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import apiService from "src/app/services/apiService/apiService";
import { useEffect, useState } from "react";

function SearchLocation({
  selectedLocations,
  setSelectedLocations,
  setLocationFilterQueries,
  locationFilterQueries,
}) {
  const [query, setQuery] = useState("");
  const [locationData, setLocationData] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSelectValue = (data) => {
    const temp = [...selectedLocations];
    temp.push(data);
    setSelectedLocations(temp);
    setLocationFilterQueries((prev) => [...prev, data]);
    setLocationData([]);
    setQuery("");
  };

  const handleSearch = (e) => {
    setSearchLoading(true);
    setQuery(e.target.value);
  };

  useEffect(() => {
    const getData = setTimeout(() => {
      if (query) {
        apiService
          .getLocations(query)
          .then((res) => {
            if (res?.data?.code == 200) {
              if (res?.data?.data?.length > 0) {
                setLocationData(res?.data?.data);
                setMessage("");
              } else {
                setMessage("No Data Found.");
              }
            }
          })
          .catch((error) => console.log(error))
          .finally(() => setSearchLoading(false));
      } else {
        setLocationData([]);
        setSearchLoading(false);
      }
    }, 1500);

    return () => clearTimeout(getData);
  }, [query]);

  const handleRemoveLocation = (clicked) => {
    const updated = selectedLocations?.filter(
      (item, index) => index !== clicked && item
    );
    setSelectedLocations(updated);

    const updatedQry = locationFilterQueries?.filter(
      (item, index) => index !== clicked && item
    );
    setLocationFilterQueries(updatedQry);
  };

  return (
    <>
      <Typography className="font-medium mt-5" variant="h6">
        Location
      </Typography>
      <div className="mt-5 mb-16">
        <div className="grid grid-cols-2 mb-5">
          <div
            className="flex items-center gap-3 w-full bg-white border border-[rgb(189,189,189)] 
            rounded-md py-10 px-5"
          >
            <SearchIcon className="text-gray-600" />
            <div className="w-full">
              <input
                type="text"
                placeholder="Search Location"
                className="w-full"
                value={query}
                onChange={handleSearch}
              />
            </div>

            {searchLoading ? (
              <div className="w-fit px-2">
                <CircularProgress size={17} />
              </div>
            ) : null}
          </div>
        </div>

        {locationData?.length > 0 && (
          <div className="grid grid-cols-2 mb-5">
            <div className="mt-4 px-5 py-3 z-10 h-auto border-2 max-h-[150px] overflow-y-auto">
              {locationData?.map((item, index) => {
                return (
                  <div
                    className="mt-5 hover:bg-gray-100 flex gap-6 cursor-pointer"
                    key={index}
                    onClick={() => handleSelectValue(item)}
                  >
                    <div className="flex items-center gap-6">
                      {item?.area !== null ? (
                        <Typography>{item?.area}</Typography>
                      ) : null}
                      {item?.city !== null ? (
                        <Typography> {item?.city}</Typography>
                      ) : null}
                      {item?.state !== null ? (
                        <Typography> {item?.state}</Typography>
                      ) : null}
                      {item?.country !== null ? (
                        <Typography>{item?.country}</Typography>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {selectedLocations?.length > 0 &&
          selectedLocations?.map((item, index) => {
            return (
              <div key={index} className="flex gap-3 items-center mt-3">
                {index + 1}.
                <div className="flex gap-4">
                  {item?.area && <Typography> {item?.area} </Typography>}
                  {item?.city && (
                    <Typography className="ml-1"> {item?.city} </Typography>
                  )}
                  {item?.state && (
                    <Typography className="ml-1"> {item?.state} </Typography>
                  )}
                  {item?.country && (
                    <Typography className="ml-1"> {item?.country} </Typography>
                  )}

                  <button
                    className="ml-3"
                    onClick={() => handleRemoveLocation(index)}
                  >
                    x
                  </button>
                </div>
              </div>
            );
          })}

        {message ? (
          <Typography className="text-sm mt-4">{message}</Typography>
        ) : null}
      </div>
    </>
  );
}

export default SearchLocation;
