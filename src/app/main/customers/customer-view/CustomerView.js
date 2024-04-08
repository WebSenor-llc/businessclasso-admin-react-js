import FuseAnimate from "@fuse/core/FuseAnimate/FuseAnimate";
import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Create } from "@mui/icons-material";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Icon,
  IconButton,
  Typography,
  useTheme,
} from "@mui/material";
import moment from "moment";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import MaskInfo from "src/app/common/mask-info/MaskInfo";
import apiService from "src/app/services/apiService/apiService";

function CustomerView(props) {
  const theme = useTheme();
  const { customer_id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [customerData, setCustomerData] = useState(null);

  const handleNavigate = (id) => {
    navigate("/apps/update-customer/" + id);
  };

  const getCustomerDetails = (id) => {
    setLoading(true);

    apiService
      .getCustomerByID(id)
      .then((res) => {
        setCustomerData(res);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getCustomerDetails(customer_id);
  }, []);

  return (
    <div className="relative">
      <div className="mb-10 px-10 z-999 absolute right-32 top-40">
        <div className="flex items-center gap-10 pl-10  mt-20">
          <Button
            className="primary-color rounded-md"
            variant="contained"
            onClick={() =>
              navigate("/apps/customer-cashback-list/" + customer_id)
            }
          >
            CashBack
          </Button>
          <Button
            className="primary-color rounded-md"
            variant="contained"
            onClick={() =>
              navigate("/apps/customer-commission-list/" + customer_id)
            }
          >
            Commission
          </Button>
        </div>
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
                <Typography
                  className="flex items-center normal-case sm:mb-12"
                  role="button"
                  color="inherit"
                  component={Link}
                  to={"/apps/customer/list"}
                >
                  <Icon className="text-20">
                    {theme.direction === "ltr" ? "arrow_back" : "arrow_forward"}
                  </Icon>
                  <span className="mx-4">Back To List</span>
                </Typography>
              </FuseAnimate>

              <div className="flex items-center max-w-full">
                <div className="flex flex-col min-w-0 mx-8 sm:mc-16">
                  <FuseAnimate animation="transition.slideLeftIn" delay={300}>
                    <Typography className="truncate font-medium text-16 sm:text-20">
                      Customer Overview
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
            <div>

              {/* <Card>
              <CardContent> */}
              <div className="flex flex-col md:flex-row gap-20 mt-20">
                <div className="md:w-[60%] grid gap-10 lg:grid-cols-1">
                  <Card>
                    <CardHeader
                      title="Customer Information"
                      className="bg-primary-color  font-medium"
                      action={
                        <IconButton
                          onClick={() => handleNavigate(customerData?.id)}
                        >
                          <Create
                            id="edit"
                            className="cursor-pointer text-white"
                          />
                        </IconButton>
                      }
                    />
                    <CardContent>
                      <div className="">
                        {/* <div className="grid grid-cols-1">
                          {customerData?.profile_src ? (
                            <img
                              src={customerData?.profile_src}
                              alt=""
                              className="w-full h-full"
                            />
                          ) : (
                            <Avatar
                              variant="rounded"
                              className={"mx-auto h-full w-full"}
                            />
                          )}
                        </div> */}
                        <div className="mb-16 px-10">
                          <Typography className="font-medium">
                            Customer Name
                          </Typography>
                          <Typography className="font-bold break-words text-[20px]">{customerData?.name + " " + (customerData?.middle_name || "") + " " + (customerData?.last_name || "")}</Typography>
                        </div>
                        <div className="col-span-2 grid sm:grid-cols-2 lg:grid-cols-3 gap-10 md:grid-cols-3 px-10">

                          <div className="mb-16 ">
                            <Typography className="font-medium">
                              User Name
                            </Typography>
                            <Typography className="">{customerData?.username}</Typography>
                          </div>
                          <div className="mb-16">
                            <Typography className="font-medium">DOB</Typography>
                            <Typography>
                              {customerData?.dob
                                ? moment(customerData?.dob).format("DD-MM-YYYY")
                                : ""}
                            </Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              Registration Date
                            </Typography>
                            <Typography>
                              {customerData?.created_at
                                ? moment(customerData?.created_at).format(
                                  "DD-MM-YYYY"
                                )
                                : ""}
                            </Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">Email</Typography>
                            <Typography className="break-words">{customerData?.email}</Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              Mobile
                            </Typography>
                            <Typography>{customerData?.mobile}</Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              Address
                            </Typography>
                            <div className="flex flex-wrap gap-5">
                              <Typography>{customerData?.address?.area || ""}</Typography>
                              <Typography>{customerData?.address?.city || ""}</Typography>
                              <Typography>{customerData?.address?.state || ""}</Typography>
                              <Typography>{customerData?.address?.country || ""}</Typography>
                            </div>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              Religion
                            </Typography>
                            <Typography>{customerData?.religion?.name}</Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              Occupation
                            </Typography>
                            <Typography className="break-words">{customerData?.occupation?.name}</Typography>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="md:w-[40%] grid gap-16">
                  <div>
                    <Card>
                      <CardHeader
                        title="KYC Information"
                        className="bg-primary-color font-medium"
                        action={
                          <IconButton
                            onClick={() => handleNavigate(customerData?.id)}
                          >
                            <Create
                              id="edit"
                              className="cursor-pointer text-white"
                            />
                          </IconButton>
                        }
                      />
                      <CardContent>
                        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-2">
                          <div className="mb-16">
                            <Typography className="font-medium">
                              Aadhar Number{" "}
                              {customerData?.aadhar_verification_status ? (
                                <span className=" border-[#36a72e] bg-[#36a72e] text-white text-[12px] mx-3 py-4 px-8 rounded-md">
                                  verified
                                </span>
                              ) : (
                                <span className=" border-[#f44336] bg-[#f44336] text-white text-[12px] mx-3 py-4 px-8 rounded-md">
                                  Not verified
                                </span>
                              )}
                            </Typography>
                            {customerData?.aadhar_no && (
                              <MaskInfo data={customerData?.aadhar_no} />
                            )}
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              PAN Number{" "}
                              {customerData?.pancard_verification_status ? (
                                <span className=" border-[#36a72e] bg-[#36a72e] text-white text-[12px] mx-3 py-4 px-8 rounded-md">
                                  verified
                                </span>
                              ) : (
                                <span className=" border-[#f44336] bg-[#f44336] text-white text-[12px] mx-3 py-4 px-8 rounded-md">
                                  Not verified
                                </span>
                              )}
                            </Typography>
                            <Typography>
                              {customerData?.pancard_no && (
                                <MaskInfo data={customerData?.pancard_no} />
                              )}
                            </Typography>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div>
                    <Card>
                      <CardHeader
                        title="Bank Information"
                        className="bg-primary-color font-medium"
                        action={
                          <IconButton
                            onClick={() => handleNavigate(customerData?.id)}
                          >
                            <Create
                              id="edit"
                              className="cursor-pointer text-white"
                            />
                          </IconButton>
                        }
                      />
                      <CardContent>
                        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                          <div className="mb-16">
                            <Typography className="font-medium">
                              Bank Name
                            </Typography>
                            <Typography>
                              {customerData?.bank_detail?.bank_name || ''}
                            </Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              Bank Account
                            </Typography>
                            <Typography>
                              {customerData?.bank_detail?.account_number || ''}
                            </Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              IFSC Code
                            </Typography>
                            <Typography>
                              {customerData?.bank_detail?.ifsc_code || ''}
                            </Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              Account Holder Name
                            </Typography>
                            <Typography>
                              {customerData?.bank_detail?.account_holder_name || ''}
                            </Typography>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
              {/* </CardContent>
            </Card> */}
            </div>
          )
        }
      />
    </div>
  );
}

export default CustomerView;
