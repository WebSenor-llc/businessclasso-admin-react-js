import { Button } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";

const VendorStoreCashback = () => {
  const navigate = useNavigate();
  const {store_id} = useParams();

  return (
    <div className="flex flex-wrap items-center gap-10">
      <Button
        className="primary-color"
        variant="contained"
        onClick={()=>navigate('/apps/partner-all-cashback-list/'+store_id)}
      >
        All CashBack
      </Button>
      <Button
        className="primary-color"
        variant="contained"
        onClick={()=>navigate('/apps/partner-pending-cashback-list/'+store_id)}
      >
        Pending CashBack
      </Button>
      <Button
        className="primary-color"
        variant="contained"
        onClick={()=>navigate('/apps/partner-reviews-list/'+store_id)}
      >
        Reviews
      </Button>
    </div>
  );
};

export default VendorStoreCashback;
