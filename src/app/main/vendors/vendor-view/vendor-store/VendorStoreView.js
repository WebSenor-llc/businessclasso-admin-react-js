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
  Typography,
  useTheme,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import apiService from "src/app/services/apiService/apiService";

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
      .getVendorStorebByID(store_id)
      .then((res) => {
        if (res.code === 200) {
          setStoreData(res?.data);
        }
      })
      .finally(() => setLoading(false));
  };

  const handleNavigate = (id) => {
    navigate("/apps/vendor-store-update/" + id);
  };

  useEffect(() => {
    getStoreDetails();
  }, []);

  console.log(storeData);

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
                <span className="mx-4">Back To Vendor Overview</span>
              </div>
            </FuseAnimate>

            <div className="flex items-center max-w-full">
              <div className="flex flex-col min-w-0 mx-8 sm:mc-16">
                <FuseAnimate animation="transition.slideLeftIn" delay={300}>
                  <Typography className="truncate font-medium text-16 sm:text-20">
                    Vendor Store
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
            <div>
              <Card>
                <CardContent>
                  <Typography sx={{ mb: 1.5 }} variant="h5" component="div">
                    Vendor Store Information
                  </Typography>

                  <div className="grid gap-10 lg:grid-cols-3">
                    <div className="grid grid-cols-1 border">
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
                    <div className="lg:col-span-2">
                      <Card>
                        <CardHeader
                          title="Basic Information"
                          className="bg-[#f1f5f9] text-gray-800 font-medium"
                          action={
                            <IconButton onClick={() => handleNavigate(2)}>
                              <Create
                                id="edit"
                                className="cursor-pointer text-gray-800"
                              />
                            </IconButton>
                          }
                        />
                        <CardContent>
                          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-2">
                            <div className="mb-16">
                              <Typography className="font-medium">
                                Store ID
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
                                {storeData?.monthly_turnover}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Business Type
                              </Typography>
                              <Typography>
                                {storeData?.business_type}
                              </Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Address
                              </Typography>
                              <Typography>
                                {storeData?.address?.city +
                                  storeData?.address?.state +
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
                                Working Time
                              </Typography>
                              <Typography>{storeData?.working_time}</Typography>
                            </div>

                            <div className="mb-16">
                              <Typography className="font-medium">
                                Working Days
                              </Typography>
                              <Typography>{storeData?.working_days}</Typography>
                            </div>
                          </div>

                          <Typography variant="h6">Bank Details</Typography>

                          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-2 mt-6">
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
                          </div>
                        </CardContent>
                      </Card>
                    </div>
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
