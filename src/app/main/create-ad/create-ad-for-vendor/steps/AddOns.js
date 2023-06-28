import { TextFieldFormsy } from "@fuse/core/formsy";
import { Button, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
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
import apiService from "src/app/services/apiService/apiService";

const action_one_options = [
  {
    label: "Install App",
    action: "install app",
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

const action_two_option = [
  {
    label: "Follow on",
    action: "follow_twitter",
    icon: <TwitterIcon />,
  },
  {
    label: "Follow on",
    action: "follow_linkedin",
    icon: <LinkedInIcon />,
  },
];

const action_three_option = [
  {
    label: "Follow on",
    action: "follow_fb",
    icon: <FacebookIcon />,
  },
  {
    label: "Follow on",
    action: "follow_insta",
    icon: <InstagramIcon />,
  },
];

function AddOns({
  dataOne,
  setDataOne,
  dataTwo,
  setDataTwo,
  dataThree,
  setDataThree,
  dataFour,
  setDataFour,
  dataFive,
  setDataFive,
  form,
  setForm,
  shareRate,
  setShareRate,
  actionOneRate,
  setActionOneRate,
  actionTwoRate,
  setActionTwoRate,
  actionThreeRate,
  setActionThreeRate,
}) {
  const [isPostpaidView, setIsPostpaidView] = useState(false);

  const getShareRate = async () => {
    await apiService
      .getCommissionRate("Banner")
      .then((res) => {
        if (res?.data.status === 200) {
          const share = res?.data?.data?.find(
            (item) => item?.action_type === "share"
          );

          setShareRate(share?.amount);
        }
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    getShareRate();
  }, []);

  const getActionOneRate = async (type) => {
    await apiService
      .getCommissionRate("Other_platforms")
      .then((res) => {
        if (res?.data.status === 200) {
          const data = res?.data?.data?.find(
            (item) => item?.action_type === type
          );
          setActionOneRate(data?.amount || 0);
        }
      })
      .catch((error) => console.log(error));
  };

  const getActionTwoRate = async (type) => {
    await apiService
      .getCommissionRate("Other_platforms")
      .then((res) => {
        if (res?.data.status === 200) {
          const data = res?.data?.data?.find(
            (item) => item?.action_type === type
          );
          setActionTwoRate(data?.amount || 0);
        }
      })
      .catch((error) => console.log(error));
  };

  const getActionThreeRate = async (type) => {
    await apiService
      .getCommissionRate("Other_platforms")
      .then((res) => {
        if (res?.data.status === 200) {
          const data = res?.data?.data?.find(
            (item) => item?.action_type === type
          );
          setActionThreeRate(data?.amount || 0);
        }
      })
      .catch((error) => console.log(error));
  };

  const handleQtyChangeOne = (e) => {
    setDataOne({
      ...dataOne,
      [e.target.name]: e.target.value,
      ["amount"]: e.target.value * parseInt(shareRate),
      ["platform_name"]: form?.ad_type?.id,
      ["action"]: "share",
      ["commission"]: shareRate,
    });
  };

  const handleQtyChangeTwo = (e) => {
    setDataTwo({
      ...dataTwo,
      [e.target.name]: e.target.value,
      ["amount"]: e.target.value * parseInt(actionOneRate),
      ["commission"]: actionOneRate,
    });
  };

  const handleQtyChangeThree = (e) => {
    setDataThree({
      ...dataThree,
      [e.target.name]: e.target.value,
      ["amount"]: e.target.value * parseInt(actionTwoRate),
      ["commission"]: actionTwoRate,
    });
  };

  const handleQtyChangeFour = (e) => {
    setDataFour({
      ...dataFour,
      [e.target.name]: e.target.value,
      ["amount"]: e.target.value * parseInt(actionThreeRate),
      ["commission"]: actionThreeRate,
    });
  };

  const handleQtyChangeFive = (e) => {
    setDataFive({
      ...dataFive,
      [e.target.name]: e.target.value,
      ["amount"]: e.target.value * parseInt(form?.commission),
      ["platform_name"]: form?.ad_type?.id,
      ["action"]: "view",
      ["commission"]: form?.commission,
    });
  };

  useEffect(() => {
    if (
      dataOne.amount ||
      dataTwo.amount ||
      dataThree.amount ||
      dataFour.amount ||
      dataFive.amount
    ) {
      const total =
        dataOne.amount +
        dataTwo.amount +
        dataThree.amount +
        dataFour.amount +
        dataFive.amount;

      setForm({
        ...form,
        ["postpaid_budget"]: total,
      });
    }
  }, [dataOne, dataTwo, dataThree, dataFour, dataFive]);

  return (
    <React.Fragment>
      <div className="my-7 max-w-3xl">
        <div className="grid gap-10 grid-cols-2">
          <TextFieldFormsy
            className="mx-4 mt-8 mb-16"
            type="number"
            name="postpaid_budget"
            label="Budget Postpaid"
            value={form?.postpaid_budget}
            variant="outlined"
            disabled
          />

          {/* <Typography className="font-medium mt-8">Wallet: ₹0</Typography> */}
        </div>

        <Typography className="font-medium mt-5" variant="h6">
          View Ad
        </Typography>
        <div className="grid gap-10 mt-5">
          <label className="cursor-pointer flex items-center gap-4">
            <input
              type="checkbox"
              value="true"
              onChange={(e) => {
                if (e.target.checked) {
                  setIsPostpaidView(true);
                } else {
                  setIsPostpaidView(false);
                }
              }}
              checked={isPostpaidView || dataFive.quantity ? true : false}
              className="cursor-pointer h-[14px] w-[14px] mr-3"
            />
            <Typography>Enable Postpaid Views</Typography>
          </label>
        </div>

        {(isPostpaidView || dataFive.quantity) && (
          <div className="grid gap-10 md:grid-cols-2">
            <TextFieldFormsy
              className="mx-4 mt-8 mb-16"
              type="number"
              name="quantity"
              label="Quantity"
              value={dataFive.quantity}
              onChange={handleQtyChangeFive}
              variant="outlined"
            />

            <TextFieldFormsy
              className="mx-4 mt-8 mb-16"
              type="number"
              name="amount"
              label="Amount"
              variant="outlined"
              value={dataFive?.amount || 0}
              disabled
            />
          </div>
        )}

        <Typography className="font-medium mt-5" variant="h6">
          Share Ad
        </Typography>
        <Typography className="mt-2">
          Share Rate : ₹{shareRate} rate/share
        </Typography>
        {shareRate > 0 && (
          <div className="grid gap-10 md:grid-cols-2 mt-5">
            <TextFieldFormsy
              className="mx-4 mt-8 mb-16"
              type="number"
              name="quantity"
              label="Quantity"
              variant="outlined"
              value={dataOne?.quantity}
              onChange={handleQtyChangeOne}
            />

            <TextFieldFormsy
              className="mx-4 mt-8 mb-16"
              type="number"
              name="amount"
              label="Amount"
              variant="outlined"
              value={dataOne.amount || 0}
              disabled
            />
          </div>
        )}

        <Typography className="font-medium mt-5" variant="h6">
          Choose any of the 1 action
        </Typography>
        <div className="grid grid-cols-2 gap-10 mt-4 mb-4">
          <div>
            {action_one_options?.map((item, index) => {
              return (
                <label
                  key={index}
                  className="cursor-pointer flex items-center gap-4 mt-4 min-w-[200px]"
                >
                  <input
                    type="radio"
                    name="action"
                    value={item?.action}
                    onChange={(e) =>
                      setDataTwo({
                        ...dataTwo,
                        ["action"]: e.target.value,
                        ["platform_name"]: e.target.value,
                      })
                    }
                    onClick={() => getActionOneRate(item?.action)}
                    checked={item?.action == dataTwo?.action ? true : false}
                    className="cursor-pointer h-[14px] w-[14px] mr-3"
                  />
                  {item.label}
                  {item.icon}
                </label>
              );
            })}
          </div>

          {dataTwo.action && (
            <div>
              <Button
                variant="contained"
                color="secondary"
                size="small"
                onClick={() => {
                  setDataTwo({
                    action: "",
                    platform_name: "",
                    quantity: "",
                    amount: 0,
                  });
                  setActionOneRate('');
                }}
              >
                Clear
              </Button>
            </div>
          )}
        </div>

        {actionOneRate > 0 && (
          <div style={{ marginTop: 20 }}>
            <Typography className="mt-2">
              Share Rate : ₹{actionOneRate} rate/view
            </Typography>
            <div className="mt-3 grid gap-10 md:grid-cols-2">
              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="number"
                name="quantity"
                label="Quantity"
                value={dataTwo?.quantity}
                onChange={handleQtyChangeTwo}
                variant="outlined"
              />

              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="number"
                name="amount"
                label="Amount"
                value={dataTwo?.amount || 0}
                variant="outlined"
                disabled
              />

              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="text"
                name="link_two"
                label="Add Link"
                value={dataTwo?.link}
                onChange={(e) =>
                  setDataTwo({ ...dataTwo, ["link"]: e.target.value })
                }
                variant="outlined"
              />
            </div>
          </div>
        )}

        <Typography className="font-medium mt-5" variant="h6">
          Choose any of the 2 actions
        </Typography>
        <div className="grid gap-10 grid-cols-2">
          <div className="grid md:grid-cols-2 gap-10 mt-4 mb-4">
            {action_two_option?.map((item, index) => {
              return (
                <label
                  key={index}
                  className="cursor-pointer flex items-center gap-4 mt-4 min-w-[200px]"
                >
                  <input
                    type="radio"
                    name="action_three"
                    value={item?.action}
                    onChange={(e) =>
                      setDataThree({
                        ...dataThree,
                        ["action"]: e.target.value,
                        ["platform_name"]: e.target.value,
                      })
                    }
                    checked={item?.action == dataThree?.action ? true : false}
                    onClick={() => getActionTwoRate(item?.action)}
                    className="cursor-pointer h-[14px] w-[14px] mr-3"
                  />
                  {item.label}
                  {item.icon}
                </label>
              );
            })}
          </div>

          {dataThree.action && (
            <div>
              <Button
                variant="contained"
                color="secondary"
                size="small"
                onClick={() => {
                  setDataThree({
                    action: "",
                    platform_name: "",
                    quantity: "",
                    amount: 0,
                  });
                  setActionTwoRate('0');
                }}
              >
                Clear
              </Button>
            </div>
          )}
        </div>

        <div className="grid gap-10 grid-cols-2">
          <div className="grid md:grid-cols-2 gap-10 mt-6 mb-4">
            {action_three_option?.map((item, index) => {
              return (
                <label
                  key={index}
                  className="cursor-pointer flex items-center gap-4 min-w-[200px]"
                >
                  <input
                    type="radio"
                    name="action"
                    value={item?.action}
                    onChange={(e) =>
                      setDataFour({
                        ...dataFour,
                        ["action"]: e.target.value,
                        ["platform_name"]: e.target.value,
                      })
                    }
                    checked={item?.action == dataFour?.action ? true : false}
                    onClick={() => getActionThreeRate(item?.action)}
                    className="cursor-pointer h-[14px] w-[14px] mr-3"
                  />
                  {item.label}
                  {item.icon}
                </label>
              );
            })}
          </div>

          {dataFour.action && (
            <div>
              <Button
                variant="contained"
                color="secondary"
                size="small"
                onClick={() => {
                  setDataFour({
                    action: "",
                    platform_name: "",
                    quantity: "",
                    amount: 0,
                  });
                  setActionThreeRate('');
                }}
              >
                Clear
              </Button>
            </div>
          )}
        </div>

        {actionTwoRate > 0 && (
          <div style={{ marginTop: 20 }}>
            <Typography className="mt-2">
              Rate : ₹{actionTwoRate} view
            </Typography>
            <div className="mt-3 grid gap-10 md:grid-cols-2">
              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="number"
                name="quantity"
                label="Quantity"
                value={dataThree?.quantity}
                onChange={handleQtyChangeThree}
                variant="outlined"
              />

              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="number"
                name="amount"
                label="Amount"
                value={dataThree?.amount || 0}
                variant="outlined"
                disabled
              />

              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="text"
                name="link"
                label="Add Link"
                value={dataThree?.link}
                onChange={(e) =>
                  setDataThree({
                    ...dataThree,
                    ["link"]: e.target.value,
                  })
                }
                variant="outlined"
              />
            </div>
          </div>
        )}

        {actionThreeRate > 0 && (
          <div style={{ marginTop: 20 }}>
            <Typography className="mt-2">
              Rate : ₹{actionThreeRate} view
            </Typography>
            <div className="mt-3 grid gap-10 md:grid-cols-2">
              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="number"
                name="quantity"
                label="Quantity"
                value={dataFour?.quantity}
                onChange={handleQtyChangeFour}
                variant="outlined"
              />

              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="number"
                name="amount"
                label="Amount"
                value={dataFour?.amount || 0}
                variant="outlined"
                disabled
              />

              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="text"
                name="link"
                label="Add Link"
                value={dataFour?.link}
                onChange={(e) =>
                  setDataFour({
                    ...dataFour,
                    ["link"]: e.target.value,
                    ["platform_name"]: e.target.value,
                  })
                }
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
