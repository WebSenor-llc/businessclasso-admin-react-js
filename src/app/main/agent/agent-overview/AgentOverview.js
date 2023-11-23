import FusePageCarded from "@fuse/core/FusePageCarded";
import { useNavigate, useParams } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import AgentCommissionList from "./agent-commission-list/AgentCommissionList";
import AgentReferralList from "./agent-referral-list/AgentReferralList";
import AgentAnalytics from "./agent-analytics/AgentAnalytics";

function AgentOverview() {
    const navigate = useNavigate()
    const { promter_id } = useParams()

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
                    navigateBack={() => { navigate(-1) }}
                />
            }
            content={
                <>
                    <AgentAnalytics promter_id={promter_id} />
                    <AgentCommissionList promter_id={promter_id} />
                    <AgentReferralList promter_id={promter_id} />
                </>
            }
            innerScroll
        />
    )
}

export default AgentOverview