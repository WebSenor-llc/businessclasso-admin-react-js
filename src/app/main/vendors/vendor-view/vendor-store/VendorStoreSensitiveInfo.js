import { Create, Visibility, VisibilityOff } from "@mui/icons-material";
import {
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import MaskInfo from "src/app/common/mask-info/MaskInfo";
import VendorStoreCashback from "./VendorStoreCashback";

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
            className="bg-[#f1f5f9] text-gray-800 font-medium"
            action={
              <IconButton onClick={() => handleNavigate(storeData?.id)}>
                <Create id="edit" className="cursor-pointer text-gray-800" />
              </IconButton>
            }
          />
          <CardContent>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-2">
              <div className="mb-16">
                <Typography className="font-medium">
                  Aadhar Number{" "}
                  {storeData?.vendor?.aadhar_verification_status ? (
                    <span className="border-[1px] border-[#36a72e] bg-[#36a72e] text-white text-[12px] py-2 px-8 rounded-[20px]">
                      verified
                    </span>
                  ) : (
                    <span className="border-[1px] border-[#f44336] bg-[#f44336] text-white text-[12px] py-2 px-8 rounded-[20px]">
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
                  {storeData?.vendor?.pan_verification_status ? (
                    <span className="border-[1px] border-[#36a72e] bg-[#36a72e] text-white text-[12px] py-2 px-8 rounded-[20px]">
                      verified
                    </span>
                  ) : (
                    <span className="border-[1px] border-[#f44336] bg-[#f44336] text-white text-[12px] py-2 px-8 rounded-[20px]">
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
                    <span className="border-[1px] border-[#36a72e] bg-[#36a72e] text-white text-[12px] py-2 px-8 rounded-[20px]">
                      verified
                    </span>
                  ) : (
                    <span className="border-[1px] border-[#f44336] bg-[#f44336] text-white text-[12px] py-2 px-8 rounded-[20px]">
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

      <div>
        <Card>
          <CardHeader
            title="Bank Information"
            className="bg-[#f1f5f9] text-gray-800 font-medium"
            action={
              <IconButton onClick={() => handleNavigate(storeData?.id)}>
                <Create id="edit" className="cursor-pointer text-gray-800" />
              </IconButton>
            }
          />
          <CardContent>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-2">
              <div className="mb-16">
                <Typography className="font-medium">Bank Name</Typography>
                <Typography>
                  {storeData?.vendor?.bank_detail?.bank_name}
                </Typography>
              </div>

              <div className="mb-16">
                <Typography className="font-medium">Bank Account</Typography>
                <Typography>
                  {storeData?.vendor?.bank_detail?.account_number}
                </Typography>
              </div>

              <div className="mb-16">
                <Typography className="font-medium">IFSC Code</Typography>
                <Typography>
                  {storeData?.vendor?.bank_detail?.ifsc_code}
                </Typography>
              </div>

              <div className="mb-16">
                <Typography className="font-medium">
                  Account Holder Name
                </Typography>
                <Typography>
                  {storeData?.vendor?.bank_detail?.account_holder_name}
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
