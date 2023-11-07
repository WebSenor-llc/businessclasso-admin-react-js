import FuseAnimate from "@fuse/core/FuseAnimate/FuseAnimate";
import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Create } from "@mui/icons-material";
import {
  Avatar,
  Card,
  CardContent,
  CardHeader,
  Icon,
  IconButton,
  Paper,
  Typography,
  useTheme,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import apiService from "src/app/services/apiService/apiService";
import VendorStoreStatistics from "./VendorStoreStatistics";

function VendorStoreView() {
  const theme = useTheme();
  const navigate = useNavigate();
  const { store_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [storeData, setStoreData] = useState(null);

  const handleNavigateBack = () => {
    navigate(-1);
  };

  const getStoreDetails = () => {
    setLoading(true);
    apiService
      .getVendorStoreByID(store_id)
      .then((res) => {
        if (res.code === 200) {
          setStoreData(res?.data);
        }
      })
      .finally(() => setLoading(false));
  };

  const handleNavigate = (id) => {
    navigate("/apps/partner-store-update/" + id);
  };

  useEffect(() => {
    getStoreDetails();
  }, []);
  console.log(storeData)
  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <div
          className="flex items-center justify-between flex-1 w-full space-y-8 sm:space-y-0 
              py-32 px-24 md:px-32"
        >
          <div className="flex flex-col items-start max-w-full">
            <FuseAnimate animation="transition.slideRightIn" delay={300}>
              <div
                className="flex items-center normal-case sm:mb-12"
                role="button"
                color="inherit"
                onClick={handleNavigateBack}
              >
                <Icon className="text-20">
                  {theme.direction === "ltr" ? "arrow_back" : "arrow_forward"}
                </Icon>
                <span className="mx-4">Back To Partner Overview</span>
              </div>
            </FuseAnimate>

            <div className="flex items-center max-w-full">
              <div className="flex flex-col min-w-0 mx-8 sm:mc-16">
                <FuseAnimate animation="transition.slideLeftIn" delay={300}>
                  <Typography className="truncate font-medium text-16 sm:text-20">
                    Partner Business
                  </Typography>
                </FuseAnimate>
              </div>
            </div>
          </div>
        </div>
      }
      content={
        loading ? (
          <FuseLoading />
        ) : (
          <>
            <div className="bg-[#f1f5f9]">
              <VendorStoreStatistics />

              <Card>
                <CardContent>
                  <div className="grid gap-10 lg:grid-cols-1">
                    <Card>
                      <CardHeader
                        title="Basic Information"
                        className="bg-[#f1f5f9] text-gray-800 font-medium"
                        action={
                          <IconButton
                            onClick={() => handleNavigate(storeData?.id)}
                          >
                            <Create
                              id="edit"
                              className="cursor-pointer text-gray-800"
                            />
                          </IconButton>
                        }
                      />
                      <CardContent>
                        <div className="grid md:grid-cols-3 gap-10">
                          <div className="grid grid-cols-1">
                            {storeData?.business_logo_src ? (
                              <img
                                src={storeData?.business_logo_src}
                                alt=""
                                className="w-full h-full"
                              />
                            ) : (
                              <Avatar
                                variant="rounded"
                                className={"mx-auto h-full w-full"}
                              />
                            )}
                          </div>

                          <div className="col-span-2 grid lg:grid-cols-2 md:grid-cols-2 px-10">
                            <div className="mb-16">
                              <Typography className="font-medium">
                                Business ID
                              </Typography>
                              <Typography>{storeData?.id}</Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Business Name
                              </Typography>
                              <Typography>
                                {storeData?.business_name}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Business Mobile
                              </Typography>
                              <Typography>
                                {storeData?.business_mobile}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Monthly Turnover
                              </Typography>
                              <Typography>
                                {storeData?.monthly_turnover ? storeData?.monthly_turnover.name : ""}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Business Type
                              </Typography>
                              <Typography>
                                {storeData?.business_type ? storeData?.business_type?.name : ""}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Address
                              </Typography>
                              <Typography>
                                {storeData?.address?.city + ' ' +
                                  storeData?.address?.state + ' ' +
                                  storeData?.address?.country}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                GST Number
                              </Typography>
                              <Typography>{storeData?.gst_no}</Typography>
                            </div>



                            <div className="mb-16">
                              <Typography className="font-medium">
                                Account Holder Name
                              </Typography>
                              <Typography>
                                {storeData?.bank?.account_holder_name}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Bank Name
                              </Typography>
                              <Typography>
                                {storeData?.bank?.bank_name}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Account Number
                              </Typography>
                              <Typography>
                                {storeData?.bank?.account_number}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                IFSC
                              </Typography>
                              <Typography>
                                {storeData?.bank?.ifsc_code}
                              </Typography>
                            </div>
                            <div className="mb-16">
                              <Typography className="font-medium">
                                Working Time
                              </Typography>
                              <Typography>{storeData?.working_time}</Typography>
                            </div>

                            <div className="mb-16 col-span-2">
                              <Typography className="font-medium">
                                Working Days
                              </Typography>
                              <div className="grid my-14 gap-24 w-full  grid-cols-3">
                                {storeData?.working_day.map((el) => (
                                  <>
                                    <div >
                                      <Typography className="font-medium">First Shift</Typography>
                                      <div>from: {el?.first_shift?.from}</div>
                                      <div>to: {el?.first_shift?.to}</div>
                                    </div>
                                    <div >
                                      <Typography className="font-medium">Second Shift</Typography>
                                      <div>from: {el?.second_shift?.from}</div>
                                      <div>to: {el?.second_shift?.to}</div>
                                    </div>
                                  </>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )
      }
    />
  );
}

export default VendorStoreView;
