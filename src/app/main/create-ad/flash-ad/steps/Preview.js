import {
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  Table,
} from "@mui/material";
import React from "react";

const cols = ["Action", "Budget", "Rate", "Viewers"];

function Preview({
  media,
  form,
  // dataOne,
  // dataTwo,
  // dataThree,
  // dataFour,
  // dataFive,
}) {
  // const postpaidData = [dataOne, dataTwo, dataThree, dataFour, dataFive];
  console.log('manja');
  return (
    <React.Fragment>
      <div className="my-7">
        {form?.caption ? (
          <div className="flex gap-5">
            <Typography className="font-semibold min-w-[80px]">
              Caption :
            </Typography>
            <Typography className="max-w-[50%]">{form?.caption}</Typography>
          </div>
        ) : null}

        <div className="grid sm:flex gap-10 mt-20">
          {media?.length > 0 &&
            media?.map((item, index) => {
              return (
                <div className="rounded-full" key={index}>
                  {form?.ad_type?.id === "Video" ? (
                    <video
                      src={URL.createObjectURL(item)}
                      controls
                      className="h-auto max-h-[300px] md:max-h-[500px] rounded-md"
                    ></video>
                  ) : (
                    <img
                      src={URL?.createObjectURL(item)}
                      className="h-[200px] min-w-[250px] w-[250px] md:h-[300px] md:min-[350px] 
                      md:w-[350px] rounded-md"
                      alt=""
                    />
                  )}
                </div>
              );
            })}
        </div>

        <div className="mt-20">
          <div className="flex gap-5">
            <Typography className="font-medium">Campaign Name :</Typography>
            <Typography>{form?.campaign_name}</Typography>
          </div>

          {form?.caption && (
            <div className="flex gap-5 mt-5">
              <Typography className="font-medium">Caption :</Typography>
              <Typography>{form?.caption}</Typography>
            </div>
          )}
        </div>

        <div className="mt-20 max-w-3xl">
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
                <TableCell align="left">{form?.total_budget}</TableCell>
                <TableCell align="left">{form?.commission}</TableCell>
                <TableCell align="left">{form?.viewers}</TableCell>
              </TableRow>

              {/* {postpaidData?.length > 0 &&
                postpaidData?.map((item, index) => {
                  return (
                    item?.action && (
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
                          {item?.action}
                        </TableCell>
                        <TableCell align="left" className="capitalize">
                          {item?.amount}
                        </TableCell>
                        <TableCell align="left" className="capitalize">
                          {item?.commission}
                        </TableCell>
                        <TableCell align="left" className="capitalize">
                          {item?.quantity}
                        </TableCell>
                      </TableRow>
                    )
                  );
                })} */}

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
                  {form?.total_budget + (form?.postpaid_budget || 0)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>
    </React.Fragment>
  );
}

export default Preview;
