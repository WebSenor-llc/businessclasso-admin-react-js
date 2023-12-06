import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import FuseAnimate from "@fuse/core/FuseAnimate/FuseAnimate";
import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import {
  Icon,
  Typography,
  useTheme,
  Avatar,
  Card,
  CardContent,
  CardHeader,
  IconButton,
} from "@mui/material";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Create } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import moment from "moment";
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
            <Card>
              <CardContent>
                <div className="grid gap-10 lg:grid-cols-1">
                  <Card>
                    <CardHeader
                      title="Basic Information"
                      className="bg-[#f1f5f9] text-gray-800 font-medium"
                      action={
                        <IconButton
                          onClick={() => handleNavigate(customerData?.id)}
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
                        </div>

                        <div className="col-span-2 grid lg:grid-cols-2 md:grid-cols-2 px-10">
                          <div className="mb-16">
                            <Typography className="font-medium">
                              Customer ID
                            </Typography>
                            <Typography>{customerData?.id}</Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              Customer Name
                            </Typography>
                            <Typography>{customerData?.name}</Typography>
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
                            <Typography className="font-medium">
                              Email
                            </Typography>
                            <Typography>{customerData?.email}</Typography>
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
                            <Typography>
                              {customerData?.address?.city}
                            </Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              Religion
                            </Typography>
                            <Typography>{customerData?.religion}</Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              Occupation
                            </Typography>
                            <Typography>{customerData?.occupation}</Typography>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div
                  className="grid grid-cols-1 gap-16 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 
                  mt-20"
                >
                  <div>
                    <Card>
                      <CardHeader
                        title="KYC Information"
                        className="bg-[#f1f5f9] text-gray-800 font-medium"
                        action={
                          <IconButton
                            onClick={() => handleNavigate(customerData?.id)}
                          >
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
                              Aadhar Number
                            </Typography>
                            <Typography>{customerData?.aadhar_no}</Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              PAN Number
                            </Typography>
                            <Typography>{customerData?.pancard_no}</Typography>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div>
                    <Card>
                      <CardHeader
                        title="Bank Information"
                        className="bg-[#f1f5f9] text-gray-800 font-medium"
                        action={
                          <IconButton
                            onClick={() => handleNavigate(customerData?.id)}
                          >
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
                              Bank Name
                            </Typography>
                            <Typography>
                              {customerData?.bank_detail?.bank_name}
                            </Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              Bank Account
                            </Typography>
                            <Typography>
                              {customerData?.bank_detail?.account_number}
                            </Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              IFSC Code
                            </Typography>
                            <Typography>
                              {customerData?.bank_detail?.ifsc_code}
                            </Typography>
                          </div>

                          <div className="mb-16">
                            <Typography className="font-medium">
                              Account Holder Name
                            </Typography>
                            <Typography>
                              {customerData?.bank_detail?.account_holder_name}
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
        )
      }
    />
  );
}

export default CustomerView;
