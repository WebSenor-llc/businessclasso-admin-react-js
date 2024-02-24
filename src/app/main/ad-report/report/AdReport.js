import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader"
import ReportStatistics from "../statistics/ReportStatistics"
import styled from "@emotion/styled";
import FusePageSimple from "@fuse/core/FusePageSimple";
import { useEffect, useState } from "react";
import apiService from "src/app/services/apiService/apiService";
import FuseLoading from "@fuse/core/FuseLoading";
import { useParams } from "react-router-dom";
import ReportChart from "./ReportChart";

const Root = styled(FusePageSimple)(({ theme }) => ({
    "& .FusePageSimple-header": {
        backgroundColor: theme.palette.background.paper,
        boxShadow: `inset 0 0 0 1px  ${theme.palette.divider}`,
    },
}));

const statisticsData = [
    {
        title: "View",
        count: 0,
        color: '#2196f3'
    },
    {
        title: "Shared",
        count: 0,
        color: '#66bb67'
    },
    {
        title: "Visit Website",
        count: 0,
        color: '#d81b60'
    },
    {
        title: "Buy",
        count: 0,
        color: '#757575'
    }
]

function AdReport() {
    const [loading, setLoading] = useState(false)
    const [statData, setStatData] = useState([])
    const { id } = useParams()

    const getStatData = () => {
        setLoading(true)
        apiService.getAdvertisementStatistics(id).then(res => {
            if (res?.code == 200) {
                statisticsData?.map((stat) => {
                    switch (stat.title) {
                        case "View":
                            stat.count = res?.data?.total_view;
                            break;
                        case "Shared":
                            stat.count = res?.data?.total_share;
                            break;
                        case "Visit Website":
                            stat.count = res?.data?.total_visit_website;
                            break;
                        case "Buy":
                            stat.count = res?.data?.total_buy;
                            break;
                        default:
                            break;
                    }
                })
                setStatData(statisticsData)
            }
        })
            .catch(error => console.log(error))
            .finally(() => setLoading(false))
    }

    useEffect(() => {
        getStatData()
    }, [])

    return loading ?
        <FuseLoading /> : (
            <Root
                header={
                    <CommonFormHeader
                        // redirectUrl={"/apps/advertisement/list"}
                        title={"Advertisement Report"}
                        hideSaveButton
                    />
                }
                content={
                    <div className="w-full p-24 pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
                        <ReportStatistics data={statData} />

                        <div className="mt-20">
                            <ReportChart />
                        </div>
                    </div>
                }
            />
        )
}

export default AdReport