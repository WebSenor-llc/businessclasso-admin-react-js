import FuseAnimate from "@fuse/core/FuseAnimate/FuseAnimate";
import { Typography, Icon, useTheme, Button } from "@mui/material";
import { Link } from "react-router-dom";
import i18n from "src/i18n";
import en from "../i18n/en"
import hi from "../i18n/hi"
import { useTranslation } from "react-i18next";

i18n.addResourceBundle("en", "common", en)
i18n.addResourceBundle("tr", "common", hi)

function CommonFormHeader(props) {
  const { t } = useTranslation("common")
  const theme = useTheme();

  return (
    <div
      className="flex items-center justify-between flex-1 w-full space-y-8 sm:space-y-0 
          py-32 "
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
              <span className="mx-4"> {t("BACKTOLIST")} </span>
            </Typography>
          </FuseAnimate>
        ) : null}

        <div className="flex items-center max-w-full">
          <div className="flex flex-col min-w-0 mx-8 sm:mc-16">
            <FuseAnimate animation="transition.slideLeftIn" delay={300}>
              <Typography className="truncate font-medium text-16 sm:text-20">
                <span className="mr-2">{props?.id ? t("UPDATE") : t("ADD")}</span>
                <span className="ml-2">{props?.title}</span>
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
            className="whitespace-nowrap mx-4 primary-color"
            variant="contained"
            onClick={props?.handleSubmit}
            type="submit"
            disabled={(props?.disabled || props?.loading) ? true : false}
          >
            {props?.id ? t("UPDATE") : t("SUBMIT")}
          </Button>
        </div>
      )}
    </div>
  );
}

export default CommonFormHeader;
