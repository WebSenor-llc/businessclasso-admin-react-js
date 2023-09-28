
import FusePageSimple from "@fuse/core/FusePageSimple";
import { Paper, Typography } from "@mui/material"
import { styled } from "@mui/material/styles";
import { useState, useEffect } from "react";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import { motion } from "framer-motion";
import apiService from "src/app/services/apiService/apiService";
import { useParams } from "react-router-dom";
import FuseLoading from "@fuse/core/FuseLoading";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import generateRandomColor from "src/utils/generateRandomColor";

const Root = styled(FusePageSimple)(({ theme }) => ({
    '& .FusePageSimple-header': {
        backgroundColor: theme.palette.background.paper,
        boxShadow: `inset 0 0 0 1px  ${theme.palette.divider}`,
    },
}));

const container = {
    show: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const animate = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
};

function AdvertisementAnalytics() {
    const { id } = useParams()
    const [loading, setLoading] = useState(false)
    const [analytics, setAnalytics] = useState([])
    const [noDataFound, setNoDataFound] = useState(false)

    const FormattedTitle = (string) => {
        let title
        if (string?.includes("_")) {
            title = string?.split("_").map(el => el?.charAt(0)?.toUpperCase() + el?.slice(1)).join(" ")
        } else {
            title = string?.charAt(0)?.toUpperCase() + string?.slice(1)
        }
        return title
    }

    const GetStatisticsData = () => {
        setLoading(true)
        apiService.getAdStatisticsBydId(id).then(res => {
            if (res?.code == 200) {
                const temp = []
                for (const key in res?.data) {
                    temp.push({ title: FormattedTitle(key), count: res?.data[key] || 0, color: generateRandomColor() })
                }
                setAnalytics(temp)
            }
        }).catch(error => {
            if (error?.code == 404) {
                setNoDataFound(true)
            }
            console.log(error)
        })
            .finally(() => setLoading(false))
    }

    useEffect(() => {
        GetStatisticsData()
    }, [])

    return (
        <Root
            header={<CommonListHeader title="Advertisement Analytics" redirectUrl={'/apps/advertisement/list'} hideSearch />}
            content={
                loading ? (
                    <FuseLoading />
                ) : (
                    noDataFound ? (
                        <FuseNoDataFound title="Data" />
                    ) : (
                        <div className="w-full p-12 pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
                            <motion.div
                                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 w-full min-w-0 p-24"
                                variants={container}
                                initial="hidden"
                                animate="show"
                            >
                                {analytics?.map((item, index) => {
                                    return (
                                        <motion.div variants={animate} key={index}>
                                            <Paper className="p-20 flex flex-col text-center flex-auto shadow rounded-2xl overflow-hidden">
                                                <Typography
                                                    className="text-[20px] font-medium tracking-tight leading-6 truncate"
                                                    color="text.secondary"
                                                >
                                                    {item?.title}
                                                </Typography>
                                                <Typography
                                                    className={`mt-[20px] text-[30px] font-bold tracking-tight leading-none`}
                                                    style={{ color: item?.color }}
                                                >
                                                    {item?.count}
                                                </Typography>
                                            </Paper>
                                        </motion.div>
                                    )
                                })}
                            </motion.div>
                        </div>
                    )
                )
            }
        />
    )
}

export default AdvertisementAnalytics