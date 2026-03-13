import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import store from "app/store/index";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";

const cols = [
  "Action",
  "Rate",
  "Viewers",
  "Budget",
  "No of View Per User Per day",
  "Number of days",
];

function Preview({ t, watch, setValue }) {
  const { user, userConfig } = store.getState();
  const [banners, setBanners] = useState(watch("banners"));
  const [postpaidData, setePostPadData] = useState([]);
  const [subTotal, setSubTotal] = useState(0);
  const [total, setTotal] = useState(0);
  const [taxAmount, setTaxAmount] = useState(0);

  useEffect(() => {
    const temp = [
      watch("action_one"),
      watch("action_two"),
      watch("action_three"),
    ];

    const postpaid_amount = watch("view_ad.amount")
      ? Number(watch("view_ad.amount"))
      : 0;
    const share_amount = watch("share_ad.amount")
      ? Number(watch("share_ad.amount"))
      : 0;
    let total_budget = watch("total_budget")
      ? Number(watch("total_budget"))
      : 0;

    temp?.forEach((item) => {
      total_budget += item?.amount ? Number(item?.amount) : 0;
    });

    const sub_total = total_budget + postpaid_amount + share_amount;
    setSubTotal(sub_total);

    const tax_amount = userConfig?.data?.services_tax
      ? (sub_total * userConfig?.data?.services_tax) / 100
      : 0;
    setTaxAmount(tax_amount);
    setValue("gst_amount", tax_amount);

    const total_amount = Number(sub_total) + Number(tax_amount);
    setTotal(total_amount);

    setePostPadData(temp);
  }, [watch("action_one"), watch("action_two"), watch("action_three")]);

  return (
    <React.Fragment>
      <Card className="py-16">
        <CardContent>
          <div className="grid sm:flex gap-10">
            <div className="rounded-md">
              {watch("ad_type")?.id == "Video" ? (
                <video
                  src={
                    banners?.[0]?.primary_key
                      ? banners?.[0]?.url
                      : URL.createObjectURL(banners?.[0]?.url)
                  }
                  controls
                  className="h-auto max-h-[300px] md:max-h-[500px] rounded-md"
                ></video>
              ) : watch("ad_type")?.id == "Banner" ? (
                <img
                  src={
                    banners?.[0]?.primary_key
                      ? banners?.[0]?.url
                      : URL.createObjectURL(banners?.[0]?.url)
                  }
                  className="h-auto max-h-[300px] md:max-h-[500px] rounded-md"
                  alt=""
                />
              ) : (
                banners?.map((item, index) => {
                  return (
                    <img
                      key={index}
                      src={
                        item?.primary_key
                          ? item?.url
                          : URL.createObjectURL(item?.url)
                      }
                      className="h-auto max-h-[300px] md:max-h-[500px] rounded-md"
                      alt=""
                    />
                  );
                })
              )}
            </div>
          </div>

          <div className="flex gap-5 mt-10">
            <Typography className="font-medium">
              {t("CAMPAIGNNAME")} : {watch("campaign_name")}
            </Typography>
          </div>

          {watch("captions") && (
            <div className="flex gap-5 mt-10">
              <Typography className="font-medium">
                {t("CAPTION")} : {watch("captions")}
              </Typography>
            </div>
          )}

          {watch("campaign_description") && (
            <div className="flex gap-5 mt-10">
              <Typography className="font-medium">
                {t("DESCRIPTION")} : {watch("campaign_description")}
              </Typography>
            </div>
          )}

          {watch("ad_type")?.id == "Video" && (
            <div className="text-gray-800 mx-4 mt-10">
              <Typography className="font-medium">
                {t("VIDEODURATION")}: {watch("video_duration")} seconds
              </Typography>
              <Typography className="font-medium mt-2">
                {t("RATE")}: {user?.data?.selected_store?.currency_data?.symbol}
                {parseFloat(watch("commission"))?.toFixed(2)}
                per view @ {user?.data?.selected_store?.currency_data?.symbol}
                {parseFloat(watch("view_ad_amount"))?.toFixed(2)} per second.
              </Typography>
            </div>
          )}

          <div className="mt-5 max-w-3xl">
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  {cols.map((item) => {
                    if (
                      watch("advertisement_screen")?.id === "DigitalScreen" &&
                      (item === "No of View Per User Per day" ||
                        item === "Number of days")
                    ) {
                      return null;
                    }

                    return (
                      <TableCell key={item} sx={{ borderBottom: 1 }}>
                        {watch("advertisement_screen")?.id ===
                          "DigitalScreen" && item === "Viewers"
                          ? "Digital Screens"
                          : item}
                      </TableCell>
                    );
                  })}
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow
                  hover
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {t("VIEWPREPAID")}
                  </TableCell>
                  <TableCell align="left">{watch("commission")}</TableCell>
                  <TableCell align="left">
                    {watch("advertisement_screen")?.id === "DigitalScreen"
                      ? watch("selected_screens")?.length || 0
                      : watch("user_view_limit") != 0 &&
                        watch("user_view_limit") != ""
                      ? watch("user_view_limit")
                      : watch("viewers")}
                  </TableCell>
                  <TableCell align="left">
                    {watch("user_view_limit") != 0 &&
                    watch("user_view_limit") != ""
                      ? parseFloat(watch("user_budget"))?.toFixed(2)
                      : parseFloat(watch("total_budget"))?.toFixed(2)}
                  </TableCell>
                  {watch("showEarnCommission") && (
                    <TableCell align="left">{watch("view_limit")}</TableCell>
                  )}
                  {watch("showEarnCommission") && (
                    <TableCell align="left">
                      {watch("ads_view_per_day")
                        ? watch("ads_view_per_day")
                        : watch("end_date")
                        ? dayjs(watch("end_date"), "DD-MM-YYYY").diff(
                            dayjs(watch("start_date"), "DD-MM-YYYY"),
                            "day",
                          ) + 2
                        : ""}
                    </TableCell>
                  )}
                </TableRow>

                {postpaidData?.length > 0 &&
                  postpaidData?.map((item, index) => {
                    const mapTypeToTitle = (type) => {
                      switch (type) {
                        case "install_app":
                          return "Install App";
                        case "subscribe":
                          return "Subscribe to Youtube";
                        case "visit_website":
                          return "Visit Website";
                        case "buy_now":
                          return "Buy Now";
                        case "follow_twitter":
                          return "Follow on X";
                        case "follow_linkedin":
                          return "Follow on LinkedIn";
                        case "follow_fb":
                          return "Follow on Facebook";
                        case "follow_insta":
                          return "Follow on Instagram";
                        default:
                          return type;
                      }
                    };

                    return (
                      item?.type && (
                        <TableRow
                          hover
                          sx={{
                            "&:last-child td, &:last-child th": { border: 0 },
                          }}
                          key={index}
                        >
                          <TableCell
                            component="th"
                            scope="row"
                            className="capitalize"
                          >
                            {t(mapTypeToTitle(item?.type))}
                          </TableCell>
                          <TableCell align="left" className="capitalize">
                            {item?.rate}
                          </TableCell>
                          <TableCell align="left" className="capitalize">
                            {item?.qty}
                          </TableCell>
                          <TableCell align="left" className="capitalize">
                            {item?.amount || 0}
                          </TableCell>
                        </TableRow>
                      )
                    );
                  })}

                {watch("share_ad.qty") > 0 && (
                  <TableRow
                    hover
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      {t("SHARE")}
                    </TableCell>
                    <TableCell align="left">
                      {parseFloat(watch("share_ad.rate")).toFixed(2) || 0}
                    </TableCell>
                    <TableCell align="left">{watch("share_ad.qty")}</TableCell>
                    <TableCell align="left">
                      {parseFloat(watch("share_ad.amount")).toFixed(2) || 0}
                    </TableCell>
                  </TableRow>
                )}

                {watch("view_ad.qty") > 0 && (
                  <TableRow
                    hover
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      {t("VIEWPOSTPAID")}
                    </TableCell>
                    <TableCell align="left">
                      {parseFloat(watch("commission")).toFixed(2)}
                    </TableCell>
                    <TableCell align="left">{watch("view_ad.qty")}</TableCell>
                    <TableCell align="left">
                      {parseFloat(watch("view_ad.amount")).toFixed(2) || 0}
                    </TableCell>
                  </TableRow>
                )}

                <TableRow
                  hover
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell
                    component="th"
                    scope="row"
                    className="font-semibold"
                  >
                    {t("SUBTOTAL")}
                  </TableCell>
                  <TableCell align="left"></TableCell>
                  <TableCell align="left"></TableCell>
                  <TableCell align="left"></TableCell>
                  <TableCell align="left" className="font-semibold">
                    {user?.data?.selected_store?.currency_data?.symbol}
                    {parseFloat(subTotal)?.toFixed(2)}
                  </TableCell>
                </TableRow>

                <TableRow
                  hover
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell
                    component="th"
                    scope="row"
                    className="font-semibold"
                  >
                    {userConfig?.data?.services_tax} % {t("GST")}
                  </TableCell>
                  <TableCell align="left"></TableCell>
                  <TableCell align="left"></TableCell>
                  <TableCell align="left"></TableCell>
                  <TableCell align="left" className="font-semibold">
                    {user?.data?.selected_store?.currency_data?.symbol}{" "}
                    {taxAmount?.toFixed(2)}
                  </TableCell>
                </TableRow>

                <TableRow
                  hover
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell
                    component="th"
                    scope="row"
                    className="font-semibold"
                  >
                    {t("TOTAL")}
                  </TableCell>
                  <TableCell align="left"></TableCell>
                  <TableCell align="left"></TableCell>
                  <TableCell align="left"></TableCell>
                  <TableCell align="left" className="font-semibold">
                    {user?.data?.selected_store?.currency_data?.symbol}{" "}
                    {total?.toFixed(2)}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </React.Fragment>
  );
}

export default Preview;
