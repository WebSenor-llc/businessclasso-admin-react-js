import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { Card, CardContent, CardHeader, Typography } from "@mui/material";
import moment from "moment";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";
import AgentAnalytics from "./agent-analytics/AgentAnalytics";
import AgentCommissionList from "./agent-commission-list/AgentCommissionList";
import AgentReferralList from "./agent-referral-list/AgentReferralList";

function AgentOverview() {
  const navigate = useNavigate();
  const { promter_id } = useParams();

  const [loading, setLoading] = useState(false);
  const [promoterData, setPromoterData] = useState(null);

  const getPromoterDetails = () => {
    setLoading(true);
    apiService
      .getVendorByID(promter_id)
      .then((res) => {
        if (res) {
            setPromoterData(res);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getPromoterDetails();
  }, []);

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <CommonListHeader
          title={"Promoter Overview"}
          navigateBack={() => {
            navigate(-1);
          }}
        />
      }
      content={
        loading ? (
          <FuseLoading />
        ) : (
          <>
            <div className="flex gap-20 my-20">
              <div className="w-[50%]">
                <Card>
                  <CardHeader
                    title="Promoter Information"
                    className="bg-primary-color text-white font-medium"
                  />
                  <CardContent>
                    <div className="col-span-2 grid lg:grid-cols-3 md:grid-cols-3 px-10">
                      <div className="mb-16">
                        <Typography className="font-medium">
                          Name
                        </Typography>
                        <Typography className="font-bold text-[20px]">{promoterData?.name}</Typography>
                      </div>

                      <div className="mb-16">
                        <Typography className="font-medium">
                          Mobile
                        </Typography>
                        <Typography>{promoterData?.mobile}</Typography>
                      </div>

                      <div className="mb-16">
                        <Typography className="font-medium">
                          Email
                        </Typography>
                        <Typography className="break-all">{promoterData?.email}</Typography>
                      </div>

                      <div className="mb-16">
                        <Typography className="font-medium">
                          DOB
                        </Typography>
                        <Typography>{promoterData?.dob}</Typography>
                      </div>

                      <div className="mb-16">
                        <Typography className="font-medium">
                          Registration Date
                        </Typography>
                        <Typography>{moment(promoterData?.created_at).format('DD-MM-YYYY')}</Typography>
                      </div>

                      <div className="mb-16">
                        <Typography className="font-medium">
                          Address
                        </Typography>
                        <Typography>{promoterData?.address?.city}</Typography>
                      </div>

                      <div className="mb-16">
                        <Typography className="font-medium">
                          Promo Code
                        </Typography>
                        <Typography>{promoterData?.promo_code}</Typography>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="w-[50%]">
                <AgentAnalytics promter_id={promter_id} />
              </div>
            </div>
            <AgentCommissionList promter_id={promter_id} />
            <AgentReferralList promter_id={promter_id} />
          </>
        )
      }
      innerScroll
    />
  );
}

export default AgentOverview;
