import { Create } from "@mui/icons-material";
import {
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import MaskInfo from "src/app/common/mask-info/MaskInfo";

const VendorStoreSensitiveInfo = ({ storeData }) => {
  const navigate = useNavigate();
  const code = "7894 5466 1321";

  const handleNavigate = (id) => {
    navigate("/apps/partner-store-update/" + id);
  };

  return (
    <div className="grid gap-20">
      <div>
        <Card>
          <CardHeader
            title="KYC Information"
            className="bg-primary-color font-medium"
            action={
              <IconButton onClick={() => handleNavigate(storeData?.id)}>
                <Create id="edit" className="cursor-pointer text-white" />
              </IconButton>
            }
          />
          <CardContent>
            <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-2">
              <div className="mb-16">
                <Typography className="font-medium">
                  Aadhar Number{" "}
                  {storeData?.vendor?.aadhar_verification_status == 1 ? (
                    <span className=" border-[#36a72e] bg-[#36a72e] text-white text-[12px] py-4 px-8 rounded-md">
                      verified
                    </span>
                  ) : (
                    <span className=" border-[#f44336] bg-[#f44336] text-white text-[12px] py-4 px-8 rounded-md">
                      Not verified
                    </span>
                  )}
                </Typography>
                {storeData?.vendor?.aadhar_no && (
                  <MaskInfo data={storeData?.vendor?.aadhar_no} />
                )}
              </div>

              <div className="mb-16">
                <Typography className="font-medium">
                  PAN Number{" "}
                  {storeData?.vendor?.pancard_verification_status == 1 ? (
                    <span className=" border-[#36a72e] bg-[#36a72e] text-white text-[12px] py-4 px-8 rounded-md">
                      verified
                    </span>
                  ) : (
                    <span className=" border-[#f44336] bg-[#f44336] text-white text-[12px] py-4 px-8 rounded-md">
                      Not verified
                    </span>
                  )}
                </Typography>
                {storeData?.vendor?.pancard_no && (
                  <MaskInfo data={storeData?.vendor?.pancard_no} />
                )}
              </div>

              <div className="mb-16">
                <Typography className="font-medium">
                  GST Number{" "}
                  {storeData?.gst_verification_status == 1 ? (
                    <span className=" border-[#36a72e] bg-[#36a72e] text-white text-[12px] py-4 px-8 rounded-md">
                      verified
                    </span>
                  ) : (
                    <span className=" border-[#f44336] bg-[#f44336] text-white text-[12px] py-4 px-8 rounded-md">
                      Not verified
                    </span>
                  )}
                </Typography>
                {storeData?.gst_no && <MaskInfo data={storeData?.gst_no} />}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className='mt-10'>
        <Card>
          <CardHeader
            title="Bank Information"
            className="bg-primary-color font-medium"
            action={
              <IconButton onClick={() => handleNavigate(storeData?.id)}>
                <Create id="edit" className="cursor-pointer text-white" />
              </IconButton>
            }
          />
          <CardContent>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-2">
              <div className="mb-16">
                <Typography className="font-medium">Bank Name</Typography>
                <Typography>
                  {storeData?.bank?.bank_name}
                </Typography>
              </div>

              <div className="mb-16">
                <Typography className="font-medium">Bank Account</Typography>
                <Typography>
                  {storeData?.bank?.account_number}
                </Typography>
              </div>

              <div className="mb-16">
                <Typography className="font-medium">IFSC Code</Typography>
                <Typography>
                  {storeData?.bank?.ifsc_code}
                </Typography>
              </div>

              <div className="mb-16">
                <Typography className="font-medium">
                  Account Holder Name
                </Typography>
                <Typography>
                  {storeData?.bank?.account_holder_name}
                </Typography>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VendorStoreSensitiveInfo;
