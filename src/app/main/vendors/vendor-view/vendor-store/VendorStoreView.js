import FuseAnimate from "@fuse/core/FuseAnimate/FuseAnimate";
import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Icon, Typography, useTheme } from "@mui/material";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function VendorStoreView() {
  const theme = useTheme();
  const navigate = useNavigate();
  const { store_id } = useParams();
  const [loading, setLoading] = useState(false);

  const handleNavigateBack = () => {
    navigate(-1);
  };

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
            <div className="p-16 sm:p-24">Vendor Store View</div>
          </>
        )
      }
    />
  );
}

export default VendorStoreView;
