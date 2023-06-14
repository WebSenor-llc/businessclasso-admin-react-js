import {
  Avatar,
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Typography,
} from "@mui/material";
import { Create } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import moment from "moment";

function VendorInfo({ vendorData }) {
  const navigate = useNavigate();

  const handleNavigate = (id) => {
    navigate("/apps/update-vendor/" + id);
  };

  return (
    <div>
      <Card>
        <CardContent>
          <Typography sx={{ mb: 1.5 }} variant="h5" component="div">
            Vendor Information
          </Typography>

          <div className="grid gap-10 lg:grid-cols-3">
            <div className="grid grid-cols-1 border">
              {vendorData?.profile_image ? (
                <img
                  src={vendorData?.profile_image}
                  alt=""
                  className="w-full h-full"
                />
              ) : (
                <Avatar variant="rounded" className={"mx-auto h-full w-full"} />
              )}
            </div>
            <div className="lg:col-span-2">
              <Card>
                <CardHeader
                  title="Basic Information"
                  className="bg-[#f1f5f9] text-gray-800 font-medium"
                  action={
                    <IconButton onClick={() => handleNavigate(vendorData?.id)}>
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
                      <Typography className="font-medium">Vendor ID</Typography>
                      <Typography>{vendorData?.id}</Typography>
                    </div>

                    <div className="mb-16">
                      <Typography className="font-medium">
                        Vendor Name
                      </Typography>
                      <Typography>{vendorData?.name}</Typography>
                    </div>

                    <div className="mb-16">
                      <Typography className="font-medium">DOB</Typography>
                      <Typography>
                        {vendorData?.dob
                          ? moment(vendorData?.dob).format("DD-MM-YYYY")
                          : ""}
                      </Typography>
                    </div>

                    <div className="mb-16">
                      <Typography className="font-medium">
                        Registration Date
                      </Typography>
                      <Typography>
                        {vendorData?.created_at
                          ? moment(vendorData?.created_at).format("DD-MM-YYYY")
                          : ""}
                      </Typography>
                    </div>

                    <div className="mb-16">
                      <Typography className="font-medium">Email</Typography>
                      <Typography>{vendorData?.email}</Typography>
                    </div>

                    <div className="mb-16">
                      <Typography className="font-medium">Mobile</Typography>
                      <Typography>{vendorData?.mobile}</Typography>
                    </div>

                    <div className="mb-16">
                      <Typography className="font-medium">Address</Typography>
                      <Typography>{vendorData?.address?.city}</Typography>
                    </div>

                    <div className="mb-16">
                      <Typography className="font-medium">Religion</Typography>
                      <Typography>{vendorData?.religion}</Typography>
                    </div>

                    <div className="mb-16">
                      <Typography className="font-medium">
                        Occupation
                      </Typography>
                      <Typography>{vendorData?.occupation}</Typography>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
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
                    <IconButton onClick={() => handleNavigate(vendorData?.id)}>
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
                      <Typography>{vendorData?.aadhar_no}</Typography>
                    </div>

                    <div className="mb-16">
                      <Typography className="font-medium">
                        Aadhar Status
                      </Typography>
                      <Typography>
                        {vendorData?.aadhar_verification_status}
                      </Typography>
                    </div>

                    <div className="mb-16">
                      <Typography className="font-medium">
                        PAN Number
                      </Typography>
                      <Typography>{vendorData?.pancard_no}</Typography>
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
                    <IconButton onClick={() => handleNavigate(vendorData?.id)}>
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
                      <Typography className="font-medium">Bank Name</Typography>
                      <Typography>50</Typography>
                    </div>

                    <div className="mb-16">
                      <Typography className="font-medium">
                        Bank Account
                      </Typography>
                      <Typography>50</Typography>
                    </div>

                    <div className="mb-16">
                      <Typography className="font-medium">IFSC Code</Typography>
                      <Typography>50</Typography>
                    </div>

                    <div className="mb-16">
                      <Typography className="font-medium">
                        Bank Status
                      </Typography>
                      <Typography>50</Typography>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default VendorInfo;
