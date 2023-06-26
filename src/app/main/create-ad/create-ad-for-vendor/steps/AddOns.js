import { TextFieldFormsy } from "@fuse/core/formsy";
import { Typography } from "@mui/material";
import React, { useState } from "react";
import {
  PhoneIcon,
  YoutubeIcon,
  WebsiteIcon,
  ShoppingIcon,
  TwitterIcon,
  LinkedInIcon,
  FacebookIcon,
  InstagramIcon,
} from "./AddOnIcons";

const action_one_options = [
  {
    label: "Install App",
    action: "install",
    icon: <PhoneIcon />,
  },
  {
    label: "Subscribe to YouTube",
    action: "subscribe",
    icon: <YoutubeIcon />,
  },
  {
    label: "Visit Website",
    action: "visit",
    icon: <WebsiteIcon />,
  },
  {
    label: "Buy Now",
    action: "buy",
    icon: <ShoppingIcon />,
  },
];

function AddOns({ postpaidData, setPostpaidData, form }) {
  const [isPostpaidView, setIsPostpaidView] = useState(false);

  const handleQtyChangeOne = (e) => {
    let tempObj = { ...postpaidData };
    tempObj.quantity_one = e.target.value;
    tempObj.amount_one = e.target.value * 100;
    tempObj.platform_name_one = "share";
    setPostpaidData(tempObj);
  };

  const handleQtyChangeTwo = (e) => {
    let tempObj = { ...postpaidData };
    tempObj.quantity_two = e.target.value;
    tempObj.amount_two = e.target.value * 20;
    setPostpaidData(tempObj);
  };

  const handleQtyChangeThird = (e) => {
    let tempObj = { ...postpaidData };
    tempObj.quantity_third = e.target.value;
    tempObj.amount_third = e.target.value * 20;
    setPostpaidData(tempObj);
  };

  const handleQtyChangeFour = (e) => {
    let tempObj = { ...postpaidData };
    tempObj.viewer_budget = e.target.value;
    tempObj.viewers = parseInt(e.target.value) / parseInt(form?.commission);
    setPostpaidData(tempObj);
  };

  return (
    <React.Fragment>
      <div className="my-7 max-w-3xl">
        <div className="grid gap-10 grid-cols-2">
          <TextFieldFormsy
            className="mx-4 mt-8 mb-16"
            type="number"
            name="budget"
            label="Budget Postpaid"
            value={
              postpaidData?.amount_one +
              postpaidData?.amount_two +
              postpaidData?.amount_third
            }
            variant="outlined"
            disabled
          />

          <Typography className="font-medium mt-8">Wallet: ₹0</Typography>
        </div>

        <Typography className="font-medium mt-5" variant="h6">
          View Ad
        </Typography>
        <div className="grid gap-10 mt-5">
          <label className="cursor-pointer flex items-center gap-4">
            <input
              type="checkbox"
              value="true"
              checked={postpaidData?.viewer_budget ? true : false}
              onChange={(e) => {
                if (e.target.checked) {
                  setIsPostpaidView(true);
                } else {
                  setIsPostpaidView(false);
                }
              }}
              className="cursor-pointer h-[14px] w-[14px] mr-3"
            />
            <Typography>Enable Postpaid Views</Typography>
          </label>
        </div>

        {(isPostpaidView || postpaidData?.viewer_budget) && (
          <div className="grid gap-10 grid-cols-2">
            <TextFieldFormsy
              className="mx-4 mt-8 mb-16"
              type="number"
              name="budget"
              label="Budget"
              value={postpaidData?.viewer_budget}
              onChange={handleQtyChangeFour}
              variant="outlined"
            />

            <Typography className="font-medium mt-8">
              Viewers: {postpaidData?.viewer_budget ? postpaidData?.viewers : 0}
            </Typography>
          </div>
        )}

        <Typography className="font-medium mt-5" variant="h6">
          Share Ad
        </Typography>
        <Typography className="mt-2">Share Rate : ₹100 rate/share</Typography>
        <div className="grid gap-10 md:grid-cols-2 mt-5">
          <TextFieldFormsy
            className="mx-4 mt-8 mb-16"
            type="number"
            name="quantity_one"
            label="Quantity"
            variant="outlined"
            value={postpaidData?.quantity_one}
            onChange={handleQtyChangeOne}
          />

          <TextFieldFormsy
            className="mx-4 mt-8 mb-16"
            type="number"
            name="amount_one"
            label="Amount"
            variant="outlined"
            value={postpaidData?.amount_one}
            disabled
          />
        </div>

        <Typography className="font-medium mt-5" variant="h6">
          Choose any of the 1 action
        </Typography>
        <div className="grid gap-10 mt-4 mb-4">
          {action_one_options?.map((item, index) => {
            return (
              <label
                key={index}
                className="cursor-pointer flex items-center gap-4"
              >
                <input
                  type="radio"
                  name="action_two"
                  value={item?.action}
                  onChange={(e) =>
                    setPostpaidData({
                      ...postpaidData,
                      ["action_two"]: e.target.value,
                    })
                  }
                  checked={
                    item?.action == postpaidData?.action_two ? true : false
                  }
                  className="cursor-pointer h-[14px] w-[14px] mr-3"
                />
                {item.label}
                {item.icon}
              </label>
            );
          })}
        </div>

        {postpaidData?.action_two && (
          <div style={{ marginTop: 20 }}>
            <Typography className="mt-2">
              Share Rate : ₹100 rate/view
            </Typography>
            <div className="mt-3 grid gap-10 md:grid-cols-2">
              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="number"
                name="quantity_two"
                label="Quantity"
                value={postpaidData?.quantity_two}
                onChange={handleQtyChangeTwo}
                variant="outlined"
              />

              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="number"
                name="amount_two"
                label="Amount"
                value={postpaidData?.amount_two}
                variant="outlined"
                disabled
              />

              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="text"
                name="link_two"
                label="Add Link"
                value={postpaidData?.link_two}
                onChange={(e) =>
                  setPostpaidData({
                    ...postpaidData,
                    ["link_two"]: e.target.value,
                  })
                }
                variant="outlined"
              />
            </div>
          </div>
        )}

        <Typography className="font-medium mt-10" variant="h6">
          Choose any of the 2 action
        </Typography>
        <div className="grid gap-10 grid-cols-2 mt-3">
          <label className="cursor-pointer flex items-center gap-4">
            <input
              type="radio"
              name="action_third"
              value={"twitter"}
              onChange={(e) =>
                setPostpaidData({
                  ...postpaidData,
                  ["action_third"]: e.target.value,
                  ["platform_name_two"]: e.target.value,
                })
              }
              className="cursor-pointer h-[14px] w-[14px] mr-3"
            />
            <Typography>Follow On</Typography>
            <TwitterIcon />
          </label>

          <label className="cursor-pointer flex items-center gap-4">
            <input
              type="radio"
              name="action_third"
              value={"linkedin"}
              onChange={(e) =>
                setPostpaidData({
                  ...postpaidData,
                  ["action_third"]: e.target.value,
                  ["platform_name_two"]: e.target.value,
                })
              }
              className="cursor-pointer h-[14px] w-[14px] mr-3"
            />
            <Typography>Follow On</Typography>
            <LinkedInIcon />
          </label>
        </div>

        <div className="grid gap-10 grid-cols-2 pt-5">
          <label className="cursor-pointer flex items-center gap-4">
            <input
              type="radio"
              name="action_four"
              value={"facebook"}
              onChange={(e) =>
                setPostpaidData({
                  ...postpaidData,
                  ["action_four"]: e.target.value,
                  ["platform_name_third"]: e.target.value,
                })
              }
              className="cursor-pointer h-[14px] w-[14px] mr-3"
            />
            <Typography>Follow On</Typography>
            <FacebookIcon />
          </label>

          <label className="cursor-pointer flex items-center gap-4">
            <input
              type="radio"
              name="action_four"
              value={"instagram"}
              onChange={(e) =>
                setPostpaidData({
                  ...postpaidData,
                  ["action_third"]: e.target.value,
                  ["platform_name_third"]: e.target.value,
                })
              }
              className="cursor-pointer h-[14px] w-[14px] mr-3"
            />
            <Typography>Follow On</Typography>
            <InstagramIcon />
          </label>
        </div>

        {postpaidData?.action_third && (
          <div style={{ marginTop: 20 }}>
            <Typography className="mt-2">Share Rate : ₹20 rate</Typography>
            <div className="mt-3 grid gap-10 md:grid-cols-2">
              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="number"
                name="quantity_third"
                value={postpaidData?.quantity_third}
                onChange={handleQtyChangeThird}
                label="Quantity"
                variant="outlined"
              />

              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="number"
                name="amount_third"
                value={postpaidData?.amount_third}
                label="Amount"
                variant="outlined"
                disabled
              />

              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="text"
                name="link_third"
                value={postpaidData?.link_third}
                onChange={(e) =>
                  setPostpaidData({
                    ...postpaidData,
                    ["link_third"]: e.target.value,
                  })
                }
                label="Add Link"
                variant="outlined"
              />
            </div>
          </div>
        )}
      </div>
    </React.Fragment>
  );
}

export default AddOns;
