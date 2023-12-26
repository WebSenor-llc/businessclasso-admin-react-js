import { Button } from "@mui/material";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const VendorStoreCashback = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-10">
      <Button
        className="primary-color"
        variant="contained"
        onClick={()=>navigate('/apps/partner-all-cashback/list')}
      >
        All CashBack
      </Button>
      <Button
        className="primary-color"
        variant="contained"
        onClick={()=>navigate('/apps/partner-pending-cashback/list')}
      >
        Pending CashBack
      </Button>
      <Button
        className="primary-color"
        variant="contained"
        onClick={()=>navigate('/apps/partner-reported-review/list')}
      >
        Reported Review
      </Button>
    </div>
  );
};

export default VendorStoreCashback;
