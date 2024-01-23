import { Visibility, VisibilityOff } from "@mui/icons-material";
import { IconButton, Typography } from "@mui/material";
import React, { useState } from "react";

const MaskInfo = ({data}) => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="flex gap-10 items-center">
      <Typography>
        {showInfo
          ? data
          : data?.slice(0, data.length - 4)?.replace(/[0-9a-zA-z]/g, "x") +
            data?.slice(-4)}
        {/* {storeData?.vendor?.aadhar_no} */}
      </Typography>
      <IconButton onClick={() => setShowInfo(!showInfo)}>
        {showInfo ? <Visibility className="" style={{width:16,height:16}}/> : <VisibilityOff className="" style={{width:16,height:16}}/>}
      </IconButton>
    </div>
  );
};

export default MaskInfo;
