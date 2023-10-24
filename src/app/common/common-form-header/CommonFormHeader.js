import FuseAnimate from "@fuse/core/FuseAnimate/FuseAnimate";
import { Typography, Icon, useTheme, Button } from "@mui/material";
import { Link } from "react-router-dom";

function CommonFormHeader(props) {
  const theme = useTheme();

  return (
    <div
      className="flex items-center justify-between flex-1 w-full space-y-8 sm:space-y-0 
          py-32 px-24 md:px-32"
    >
      <div className="flex flex-col items-start max-w-full">
        {props?.redirectUrl || props?.navigateBack ? (
          <FuseAnimate animation="transition.slideRightIn" delay={300}>
            <Typography
              className="flex items-center normal-case sm:mb-12"
              role="button"
              color="inherit"
              component={Link}
              to={props?.redirectUrl}
              onClick={props?.navigateBack}
            >
              <Icon className="text-20">
                {theme.direction === "ltr" ? "arrow_back" : "arrow_forward"}
              </Icon>
              <span className="mx-4">Back To List</span>
            </Typography>
          </FuseAnimate>
        ) : null}

        <div className="flex items-center max-w-full">
          <div className="flex flex-col min-w-0 mx-8 sm:mc-16">
            <FuseAnimate animation="transition.slideLeftIn" delay={300}>
              <Typography className="truncate font-medium text-16 sm:text-20">
                {props?.id ? "Update " : "Add "}
                {props?.title}
              </Typography>
            </FuseAnimate>

            {props?.subTitle && (
              <FuseAnimate animation="transition.slideLeftIn" delay={300}>
                <Typography className="truncate mt-5">
                  {props?.subTitle}
                </Typography>
              </FuseAnimate>
            )}
          </div>
        </div>
      </div>

      {!props?.hideSaveButton && (
        <div>
          <Button
            className="whitespace-nowrap mx-4"
            variant="contained"
            color="secondary"
            onClick={props?.handleSubmit}
            type="submit"
            /* disabled={props?.loading ? true : false} */
          >
            Save
          </Button>
        </div>
      )}
    </div>
  );
}

export default CommonFormHeader;
