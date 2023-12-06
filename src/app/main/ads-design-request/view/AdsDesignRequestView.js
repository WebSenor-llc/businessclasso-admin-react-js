import FuseAnimate from '@fuse/core/FuseAnimate/FuseAnimate';
import FuseLoading from '@fuse/core/FuseLoading/FuseLoading';
import FusePageCarded from '@fuse/core/FusePageCarded/FusePageCarded';
import { SelectFormsy, TextFieldFormsy } from '@fuse/core/formsy';
import { useForm } from '@fuse/hooks';
import { Create } from '@mui/icons-material';
import { Avatar, Card, CardContent, CardHeader, Icon, IconButton, MenuItem, Typography } from '@mui/material';
import Formsy from 'formsy-react';
import React, { useEffect, useState } from 'react';
import { Link,useParams } from 'react-router-dom';
import CommonFormHeader from 'src/app/common/common-form-header/CommonFormHeader';
import apiService from 'src/app/services/apiService/apiService';
import { useTheme } from 'styled-components';

function AdsDesignRequestView() {
  const theme = useTheme;
  const [loading, setLoading] = useState(false);
  const { request_id } = useParams();
  const [RequestData, setPrintingRequestData] = useState(null);
  const { form, setForm } = useForm({
    status: "",
  });

  const printingRequestData = (id) => {
    apiService
      .getPrintingRequestById(request_id)
      .then((res) => {
        setPrintingRequestData(res);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    printingRequestData(request_id);
  }, []);

  const handleSubmit = async () => {
    
    const _form = new FormData();

    for (const value in form) {

      _form.append(value, form[value]);

    }

    if (request_id) {
      // _form.append("_method", "PUT");

      await apiService
        .updatePrintingRequest(request_id, _form)
        .then((res) => {
          if (res.code === 200) {
            navigate("/apps/printing-request/list");
            dispatch(
              showMessage({
                message: "Printing request updated successfully",
                variant: "success",
              })
            );
          }
        })
        .catch((error) => {
          if (error.code === 422) {
            setErrors(error.errors);
          }
        })
        .finally(() => setLoading(false));
    }
  };

  return (
    <React.Fragment>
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
                  to={"/apps/printing-request/list"}
                >
                  <Icon className="text-20">
                    arrow_back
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
                        // action={
                        //   <IconButton
                        //   //onClick={() => handleNavigate(customerData?.id)}
                        //   >
                        //     <Create
                        //       id="edit"
                        //       className="cursor-pointer text-gray-800"
                        //     />
                        //   </IconButton>
                        // }
                      />
                      <CardContent>
                        <div className="grid md:grid-cols-3 gap-10">
                          <div className="grid grid-cols-1">
                            {RequestData?.data?.file_src ? (
                              <img
                                src={RequestData?.data?.file_src}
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
                            {<> <div className="mb-16">
                              <Typography className="font-medium">
                                Printing Reques ID
                              </Typography>
                              <Typography>{RequestData?.data?.id}</Typography>
                            </div>

                              <div className="mb-16">
                                <Typography className="font-medium">
                                  Title
                                </Typography>
                                <Typography>{RequestData?.data?.master_printing?.title}</Typography>
                              </div>

                              <div className="mb-16">
                                <Typography className="font-medium">
                                  User Name
                                </Typography>
                                <Typography>{RequestData?.data?.user?.name}</Typography>
                              </div>

                              <div className="mb-16">
                                <Typography className="font-medium">
                                  Quantity
                                </Typography>
                                <Typography>{RequestData?.data?.quantity}</Typography>
                              </div>

                              <div className="mb-16">
                                <Typography className="font-medium">
                                  Price
                                </Typography>
                                <Typography>{RequestData?.data?.price}</Typography>
                              </div>

                              <div className="mb-16">
                                <Typography className="font-medium">
                                  Description
                                </Typography>
                                <Typography>{RequestData?.data?.description}</Typography>
                              </div>

                              <div className="mb-16">
                                <Typography className="font-medium">
                                  Status
                                </Typography>
                                <Typography>{RequestData?.data?.status}</Typography>
                              </div>
                            </>
                            }
                          </div>
                        </div>
                      </CardContent>

                    </Card>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <div className="grid gap-10 lg:grid-cols-1">

                    <CardHeader
                      title="Status Update"
                      className="bg-[#f1f5f9] text-gray-800 font-medium"

                    />
                    <CardContent>
                      <div className="p-2 sm:p-24 max-w-3xl">
                        <Formsy
                          //onValidSubmit={handleSubmit}
                          className="flex flex-col justify-center w-full"
                        >
                          <div className="grid gap-10 lg:grid-cols-2 items-baseline">

                            <SelectFormsy
                              className="mx-4 mt-8 mb-20"
                              name="status"
                              label="Status"
                              variant="outlined"
                              required
                              onChange={(e) =>
                                setForm({ ...form, ["status"]: e.target.value })
                              }
                              value={form?.status}
                            //serverError={errors?.status}
                            >
                              <MenuItem value="Inprogress">Inprogress</MenuItem>
                              <MenuItem value="Complete">Complete</MenuItem>
                            </SelectFormsy>

                            <button class="bg-purple-900 hover:bg-blue-700 text-white font-bold py-[10px] px-[20px] rounded-full w-max h-max" onClick={handleSubmit}>
                              Save
                            </button>
                          </div>
                        </Formsy>
                      </div>
                    </CardContent>
                  </div>
                </CardContent>
              </Card>
            </div>


          )
        }
      />
    </React.Fragment>
  );
};

export default AdsDesignRequestView;