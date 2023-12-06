import _ from "@lodash";
import { Avatar, FormControl, FormHelperText, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import clsx from "clsx";
import React from "react";
import { useDispatch } from "react-redux";

const useStyles = makeStyles((theme) => ({
  productImageUpload: {
    transitionProperty: "box-shadow",
    transitionDuration: theme.transitions.duration.short,
    transitionTimingFunction: theme.transitions.easing.easeInOut,
  },
  orange: {
    color: " white",
    // width: theme.spacing(30),
    // height: theme.spacing(30)
  },
}));

function FuseUploadAvatar(props) {
  const classes = useStyles(props);
  const dispatch = useDispatch();
  let imgEl = React.createRef();
  const importedProps = _.pick(props, [
    "onChange",
    "placeholder",
    "required",
    "options",
    "errorMessage",
    "variant",
  ]);
  const { errorMessage, value } = props;

  function onChildChange(e) {
    props.onFileChange(
      URL.createObjectURL(e.target.files[0]),
      e.target.files[0],
      props.name
    );
  }

  const removeImage = () => {
    props.removeImg("");
  };

  return (
    <FormControl
      error={Boolean((!props.isPristine && props.showRequired) || errorMessage)}
      className={clsx(
        props.className,
        "z-10",
        props.showRequired ? "required" : "",
        props.showError ? "error" : null
      )}
      variant={importedProps.variant}
      enter={{
        animation: "transition.slideUpBigIn",
      }}
    >
      {typeof props.offer !== "undefined" && props.offer === true ? (
        <React.Fragment>
          {typeof props.label !== "undefined" && props.label && (
            <Typography>{props?.label}</Typography>
          )}
          {typeof props.type !== "undefined" ? (
            props.type === "banner" ? (
              <label
                htmlFor="button-file"
                className={clsx(
                  classes.productImageUpload,
                  " items-center mt-16 lg:mt-0 justify-center  mx-20 lg:mx-0 w-300   relative rounded-8 mb-16 overflow-hidden cursor-pointer shadow-1 hover:shadow-5"
                )}
                style={{ height: "350px" }}
              >
                <input
                  accept="image/*"
                  className="hidden"
                  id="button-file"
                  type="file"
                  onChange={onChildChange}
                />
                <div className="h-full float-center ">
                  <Avatar
                    src={props.src}
                    variant="rounded"
                    className={clsx(classes.orange, " mx-auto  h-full w-full")}
                  />
                </div>
              </label>
            ) : (
              <label
                htmlFor="button-file"
                className={clsx(
                  classes.productImageUpload,
                  " items-center mt-16 lg:mt-0 justify-center  mx-20 lg:mx-0 w-300   relative rounded-8 mb-16 overflow-hidden cursor-pointer shadow-1 hover:shadow-5"
                )}
              >
                <input
                  accept="image/*"
                  className="hidden"
                  id="button-file"
                  type="file"
                  onChange={onChildChange}
                />
                <div className="h-full float-center w-300 ">
                  <Avatar
                    src={props.src}
                    variant="rounded"
                    className={clsx(classes.orange, " w-full mx-auto  h-320")}
                  />
                </div>
              </label>
            )
          ) : (
            <label
              htmlFor="button-file"
              className={clsx(
                classes.productImageUpload,
                " items-center mt-16 lg:mt-0 justify-center  mx-20 lg:mx-0 w-300 h-full  relative rounded-8 mb-16 overflow-hidden cursor-pointer shadow-1 hover:shadow-5"
              )}
            >
              <input
                accept="image/*"
                className="hidden"
                id="button-file"
                type="file"
                onChange={onChildChange}
              />
              <div className="h-full float-center  ">
                <img
                  src={props.src}
                  variant="rounded"
                  style={{ width: "140px", height: "150px" }}
                  className={clsx(classes.orange, " h-full")}
                />
              </div>
            </label>
          )}
        </React.Fragment>
      ) : (
        <label
          htmlFor="button-file"
          className={clsx(
            classes.productImageUpload,
            " items-center mt-16 lg:mt-0 justify-center  mx-20 lg:mx-0 w-300 h-320  relative rounded-8 mb-16 overflow-hidden cursor-pointer shadow-1 hover:shadow-5"
          )}
        >
          <input
            accept="image/*"
            className="hidden"
            id="button-file"
            type="file"
            onChange={onChildChange}
            ref={(el) => (imgEl = el)}
          />
          <div className="float-center w-300 h-320 ">
            <Avatar
              src={props.src}
              variant="rounded"
              className={clsx(classes.orange, " w-full mx-auto  h-320")}
            />
          </div>
        </label>
      )}
      {props.serverError && (
        <FormHelperText className="text-red-700">
          {props.serverError}
        </FormHelperText>
      )}
    </FormControl>
  );
}
export default FuseUploadAvatar;
