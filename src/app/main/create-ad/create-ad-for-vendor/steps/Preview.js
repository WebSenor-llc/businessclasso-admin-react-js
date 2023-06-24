import { Typography } from "@mui/material";
import React from "react";

function Preview({ media, form }) {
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

        <div className="grid gap-10 mt-20">
          <div className="flex gap-5">
            <Typography className="font-semibold min-w-[80px]">
              Ad Type :
            </Typography>
            <Typography>{form?.ad_type?.name}</Typography>
          </div>

          <div className="flex gap-5">
            <Typography className="font-semibold min-w-[80px]">
              Ad Rate :
            </Typography>
            <Typography>{form?.commission}</Typography>
          </div>

          <div className="flex gap-5">
            <Typography className="font-semibold min-w-[80px]">
              Budget :
            </Typography>
            <Typography>{form?.total_budget}</Typography>
          </div>

          <div className="flex gap-5">
            <Typography className="font-semibold min-w-[80px]">
              Viewers :
            </Typography>
            <Typography>{form?.viewers}</Typography>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}

export default Preview;
