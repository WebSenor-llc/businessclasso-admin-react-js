import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import FuseAnimate from "@fuse/core/FuseAnimate/FuseAnimate";
import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import { Icon, Typography, useTheme } from "@mui/material";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import VendorInfo from "./vendo-info/VendorInfo";
import VendorStoreList from "./vendor-store/VendorStoreList";
import apiService from "src/app/services/apiService/apiService";
import { useParams } from "react-router-dom";
import PartnerPromoterDetails from "./PartnerPromoterDetails";

function VendorView() {
  const theme = useTheme();
  const { vendor_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [vendorData, setVendorData] = useState(null);

  const getVendorDetails = () => {
    setLoading(true);
    apiService
      .getVendorByID(vendor_id)
      .then((res) => {
        if (res) {
          setVendorData(res);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getVendorDetails();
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
                to={"/apps/partner/list"}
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
                    Partner Overview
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
          <div className="bg-[#f1f5f9]">
            {/* <VendorStatistics /> */}

            <div className="p-16 sm:p-24 bg-white">
              <VendorInfo vendorData={vendorData} />
              <VendorStoreList />
              <PartnerPromoterDetails />
            </div>
          </div>
        )
      }
    />
  );
}

export default VendorView;
