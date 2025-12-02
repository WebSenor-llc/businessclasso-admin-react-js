import FuseAnimate from "@fuse/core/FuseAnimate/FuseAnimate";
import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Create } from "@mui/icons-material";
import {
  Card,
  CardContent,
  CardHeader,
  Icon,
  IconButton,
  Typography,
  useTheme,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import apiService from "src/app/services/apiService/apiService";
import VendorStoreCashback from "./VendorStoreCashback";
import VendorStoreSensitiveInfo from "./VendorStoreSensitiveInfo";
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

  return (
    <div className="relative">
      <div className="mb-10 px-10 z-999 absolute right-32 top-40">
        <VendorStoreCashback />
      </div>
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
                <div className="flex flex-col md:flex-row gap-20">
                  <div className="md:w-[60%]">
                    <VendorStoreStatistics />
                    <div className="grid gap-10 mx-14 mb-14 lg:grid-cols-1">
                      <Card>
                        <CardHeader
                          title="Business Information"
                          className="bg-primary-color font-medium"
                          action={
                            <IconButton
                              onClick={() => handleNavigate(storeData?.id)}
                            >
                              <Create
                                id="edit"
                                className="cursor-pointer text-white"
                              />
                            </IconButton>
                          }
                        />
                        <CardContent>
                          <div className="flex flex-col md:flex-row items-start gap-10">
                            <div className="md:w-[30%] flex flex-col items-center gap-10 justify-center">
                              {storeData?.business_logo_src ? (
                                <img
                                  src={storeData?.business_logo_src}
                                  alt=""
                                  className="w-full h-full"
                                />
                              ) : (
                                <Typography className="text-[32px] flex items-center justify-center bg-[#949494] text-white rounded-[10px] w-[150px] h-[150px]">
                                  {storeData?.business_name?.split(" ")
                                    ?.length == 2
                                    ? storeData?.business_name
                                        ?.split(" ")?.[0]
                                        ?.slice(0, 1)
                                        ?.toUpperCase() +
                                      storeData?.business_name
                                        ?.split(" ")?.[1]
                                        ?.slice(0, 1)
                                        ?.toUpperCase()
                                    : storeData?.business_name
                                        ?.split(" ")?.[0]
                                        ?.slice(0, 1)
                                        ?.toUpperCase()}
                                </Typography>
                              )}
                            </div>

                            <div className="col-span-2 grid sm:grid-cols-2 lg:grid-cols-2 px-10 gap-10 md:w-[70%]">
                              {/* <div className="mb-16">
                              <Typography className="font-medium">
                                Business ID
                              </Typography>
                              <Typography>{storeData?.id}</Typography>
                            </div> */}

                              <div className="mb-16">
                                <Typography className="font-medium">
                                  Business Name
                                </Typography>
                                <Typography className="font-bold text-[20px] break-words">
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
                                  Partner User Name
                                </Typography>
                                <Typography>
                                  {storeData?.is_default == 1
                                    ? storeData?.vendor?.username
                                    : storeData?.user?.username}
                                </Typography>
                              </div>

                              <div className="mb-16">
                                <Typography className="font-medium">
                                  Email
                                </Typography>
                                <Typography className="break-words">
                                  {storeData?.user?.email}
                                </Typography>
                              </div>

                              <div className="mb-16">
                                <Typography className="font-medium">
                                  Address
                                </Typography>
                                {storeData?.address && (
                                  <Typography className="break-words flex flex-col">
                                    {storeData?.address?.area +
                                      ", " +
                                      storeData?.address?.city +
                                      ", " +
                                      storeData?.address?.state +
                                      ", " +
                                      storeData?.address?.country}
                                    <span>{storeData?.address?.pincode}</span>
                                  </Typography>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="grid gap-10 mx-14 mb-14 lg:grid-cols-1 mt-20">
                      <Card>
                        <CardHeader
                          title="Other Information"
                          className="bg-primary-color font-medium"
                          action={
                            <IconButton
                              onClick={() => handleNavigate(storeData?.id)}
                            >
                              <Create
                                id="edit"
                                className="cursor-pointer text-white"
                              />
                            </IconButton>
                          }
                        />
                        <CardContent>
                          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            <div className="mb-16">
                              <Typography className="font-medium">
                                Business Type
                              </Typography>
                              <Typography>
                                {storeData?.business_type
                                  ? storeData?.business_type?.name
                                  : ""}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Type of Ownership
                              </Typography>
                              <Typography>
                                {storeData?.type_of_ownership
                                  ? storeData?.type_of_ownership?.name
                                  : ""}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Type of Registration Ownership
                              </Typography>
                              <Typography>
                                {storeData?.type_of_registered_ownership
                                  ? storeData?.type_of_registered_ownership
                                      ?.name
                                  : ""}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Business Nature
                              </Typography>
                              <Typography>
                                {storeData?.business_nature
                                  ? storeData?.business_nature?.name
                                  : ""}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Business Category
                              </Typography>
                              <Typography>
                                {storeData?.business_type?.name ||
                                  storeData?.business_category?.name ||
                                  ""}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Business Work Category
                              </Typography>
                              <Typography>
                                {storeData?.business_work_category?.[0]
                                  ?.business_work_category_meta?.name || ""}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Monthly Turnover
                              </Typography>
                              <Typography>
                                {storeData?.monthly_turnover
                                  ? storeData?.monthly_turnover?.name
                                  : ""}
                              </Typography>
                            </div>

                            <div className="mb-16 col-span-1 sm:col-span-2">
                              <Typography className="font-medium">
                                Working Days
                              </Typography>
                              <div className="grid my-14 gap-24 w-full  grid-cols-3">
                                {storeData?.working_day.map((el) => (
                                  <>
                                    <div>
                                      <Typography className="font-medium">
                                        {el?.working_days}
                                      </Typography>
                                    </div>
                                    <div>
                                      <Typography className="font-medium">
                                        First Shift
                                      </Typography>
                                      <div>
                                        from:{" "}
                                        {
                                          JSON.parse(
                                            storeData?.first_shift_working_time
                                          )?.from
                                        }
                                      </div>
                                      <div>
                                        to:{" "}
                                        {
                                          JSON.parse(
                                            storeData?.first_shift_working_time
                                          )?.to
                                        }
                                      </div>
                                    </div>
                                    <div>
                                      <Typography className="font-medium">
                                        Second Shift
                                      </Typography>
                                      <div>
                                        from:{" "}
                                        {
                                          JSON.parse(
                                            storeData?.second_shift_working_time
                                          )?.from
                                        }
                                      </div>
                                      <div>
                                        to:{" "}
                                        {
                                          JSON.parse(
                                            storeData?.second_shift_working_time
                                          )?.to
                                        }
                                      </div>
                                    </div>
                                  </>
                                ))}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                  <div className="md:w-[40%] mb-20 mr-14 mt-24">
                    {storeData?.quotation_qr_src && (
                      <Card className="mb-20">
                        <CardHeader
                          title="Business QR"
                          className="bg-primary-color font-medium"
                        />
                        <CardContent className="pb-0">
                          <div className="flex justify-center">
                            <div className="mb-16">
                              <img
                                src={storeData?.quotation_qr_src}
                                alt=""
                                className="w-[12rem] h-[12rem] object-contain"
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                    <VendorStoreSensitiveInfo storeData={storeData} />
                  </div>
                </div>
                {/* <div className="mt-20">
                <VendorStoreCashback />
              </div> */}
              </div>
            </>
          )
        }
      />
    </div>
  );
}

export default VendorStoreView;
