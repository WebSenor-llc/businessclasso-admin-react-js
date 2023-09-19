import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";

const cols = ["Action", "Budget", "Rate", "Viewers"];

function Preview({ watch }) {
  const [banners, setBanners] = useState(watch("banners"));
  const [postpaidData, setePostPadData] = useState([]);

  useEffect(() => {
    const temp = [
      watch("action_one"),
      watch("action_two"),
      watch("action_three"),
    ];
    setePostPadData(temp);
  }, [watch("action_one"), watch("action_two"), watch("action_three")]);

  return (
    <React.Fragment>
      <div className="grid sm:flex gap-10">
        {banners?.length > 0 &&
          banners?.map((item, index) => {
            return (
              <div className="rounded-full" key={index}>
                {watch("ad_type")?.id === "Video" ? (
                  <video
                    src={
                      item?.banner_id ? item?.url : URL?.createObjectURL(item)
                    }
                    controls={false}
                    className="h-auto max-h-[300px] md:max-h-[500px] rounded-md"
                  ></video>
                ) : (
                  <img
                    src={
                      item?.banner_id ? item?.url : URL?.createObjectURL(item)
                    }
                    className="h-[200px] min-w-[250px] w-[250px] md:h-[300px] md:min-[350px] 
                        md:w-[350px] rounded-md"
                    alt=""
                  />
                )}
              </div>
            );
          })}
      </div>

      <div className="flex gap-5 mt-10">
        <Typography className="font-medium">Campaign Name : {watch("campaign_name")}</Typography>
      </div>

      {watch("captions") && (
        <div className="flex gap-5 mt-10">
          <Typography className="font-medium">Caption : {watch("captions")}</Typography>
        </div>
      )}

      {watch("campaign_description") && (
        <div className="flex gap-5 mt-10">
          <Typography className="font-medium">Description : {watch("campaign_description")}</Typography>
        </div>
      )}

      <div className="mt-5 max-w-3xl">
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              {cols.map((item) => (
                <TableCell key={item} sx={{ borderBottom: 1 }}>
                  {item}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              hover
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                View (Prepaid)
              </TableCell>
              <TableCell align="left">
                {watch("user_view_limit") != 0 &&
                  watch("user_view_limit") != ''
                  ? watch("user_budget")
                  : watch("total_budget")}
              </TableCell>
              <TableCell align="left">{watch("commission")}</TableCell>
              <TableCell align="left">
                {watch("user_view_limit") != 0 &&
                  watch("user_view_limit") != ''
                  ? watch("user_view_limit")
                  : watch("viewers")}
              </TableCell>
            </TableRow>

            {postpaidData?.length > 0 &&
              postpaidData?.map((item, index) => {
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
                        {item?.type}
                      </TableCell>
                      <TableCell align="left" className="capitalize">
                        {item?.amount}
                      </TableCell>
                      <TableCell align="left" className="capitalize">
                        {item?.rate}
                      </TableCell>
                      <TableCell align="left" className="capitalize">
                        {item?.qty}
                      </TableCell>
                    </TableRow>
                  )
                );
              })}

            <TableRow
              hover
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row" className="font-semibold">
                Prepaid Amount
              </TableCell>
              <TableCell align="left"></TableCell>
              <TableCell align="left"></TableCell>
              <TableCell align="left"></TableCell>
              <TableCell align="left" className="font-semibold">
                {watch("user_view_limit") != 0 &&
                  watch("user_view_limit") != ''
                  ? parseInt(watch("user_budget"))
                  : parseFloat(watch("total_budget"))}
              </TableCell>
            </TableRow>

            <TableRow
              hover
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row" className="font-semibold">
                Postpaid Amount
              </TableCell>
              <TableCell align="left"></TableCell>
              <TableCell align="left"></TableCell>
              <TableCell align="left"></TableCell>
              <TableCell align="left" className="font-semibold">
                {parseFloat(watch("postpaid_budget"))}
              </TableCell>
            </TableRow>

            <TableRow
              hover
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row" className="font-semibold">
                Total
              </TableCell>
              <TableCell align="left"></TableCell>
              <TableCell align="left"></TableCell>
              <TableCell align="left"></TableCell>
              <TableCell align="left" className="font-semibold">
                {watch("user_view_limit") != 0 &&
                  watch("user_view_limit") != ''
                  ? watch("user_budget")
                  : parseFloat(watch("total_budget")) +
                  parseFloat(watch("postpaid_budget")) || 0}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </React.Fragment>
  );
}

export default Preview;
