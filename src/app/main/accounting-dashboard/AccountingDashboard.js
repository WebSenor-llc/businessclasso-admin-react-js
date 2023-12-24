import { Paper, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import FusePageSimple from "@fuse/core/FusePageSimple";
import { motion } from "framer-motion";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import FuseLoading from "@fuse/core/FuseLoading"
import store from "app/store/index"
import { useEffect, useState } from "react"
import apiService from "src/app/services/apiService/apiService"
import generateRandomColor from "src/utils/generateRandomColor"
import AccountingQuickPanel from "./AccountingQuickPanel";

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


function AccountingDashboard() {
    const { user } = store.getState()
    const [loading, setLoading] = useState(false)
    const [analyticsData, setAnalyticsData] = useState([])

    function getAnalyticsData() {
        setLoading(true)
        apiService.getDashboardData("accounting-statical-report", user?.data?.selected_store?.id).then(res => {
            if (res?.code == 200) {
                const temp = []
                for (let i = 0; i < res?.data?.length; i++) {
                    temp.push({ ...res?.data?.[i], color: generateRandomColor() })
                }
                setAnalyticsData(temp)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        getAnalyticsData()
    }, [])

    return (
        <Root
            header={<CommonListHeader title={"Accounts & Inventory Analytics"} hideSearch />}
            content={
                loading ? (
                    <FuseLoading />
                ) : (
                    <div className="w-full p-12 pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
                        <motion.div
                            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 w-full min-w-0 p-24"
                            variants={container}
                            initial="hidden"
                            animate="show"
                        >
                            {analyticsData?.length > 0 && analyticsData?.map((item, index) => {
                                return (
                                    <motion.div
                                        variants={animate}
                                        initial="hidden"
                                        animate="show">
                                        <Paper
                                            key={index}
                                            className="cursor-pointer flex flex-col flex-auto shadow rounded-2xl overflow-hidden">
                                            <div className="text-center mt-8">
                                                <Typography className="text-xl mt-20 font-bold tracking-tight leading-none"
                                                    style={{ color: item?.color }}
                                                >
                                                    {item?.title}
                                                </Typography>
                                                <Typography className="text-4xl mt-20 font-medium" style={{ color: item?.color }}>
                                                    {item?.value}
                                                </Typography>
                                            </div>
                                            <Typography
                                                className="flex flex-col items-baseline justify-center w-full mt-20 mb-20"
                                                color="text.secondary"
                                            >
                                                {item?.sub?.length > 0 && item?.sub?.map((sub, key) => (
                                                    <span className="truncate my-2 mx-auto" key={key}>
                                                        {sub?.title}: <span className="ml-3">{sub?.value}</span>
                                                    </span>
                                                ))}
                                            </Typography>
                                        </Paper>
                                    </motion.div>
                                )
                            })}
                        </motion.div>

                        <AccountingQuickPanel />
                    </div>
                )
            }
        />
    )
}

export default AccountingDashboard