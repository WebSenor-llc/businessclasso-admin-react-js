import { motion } from 'framer-motion';
import { Paper, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import apiService from 'src/app/services/apiService/apiService';
import generateRandomColor from 'src/utils/generateRandomColor';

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

function AgentAnalytics({ promter_id }) {
    const [data, setData] = useState([])

    const getAnalyticsData = () => {
        apiService.getAgentStatastics(promter_id).then(res => {
            if (res?.code == 200) {
                const temp = []
                for (let i = 0; i < res?.data?.length; i++) {
                    temp.push({ ...res?.data[i], color: generateRandomColor() })
                }
                setData(temp)
            }
        }).catch(error => console.log(error))
    }

    useEffect(() => {
        getAnalyticsData()
    }, [])

    return data?.length > 0 && (
        <div className="mb-20 flex items-center h-full">
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-24 w-full min-w-0"
                variants={container}
                initial="hidden"
                animate="show"
            >
                {data?.map((item, index) => (
                    <motion.div
                        variants={animate}
                        initial="hidden"
                        animate="show">
                        <Paper
                            key={index}
                            className="cursor-pointer flex flex-col flex-auto shadow rounded-2xl overflow-hidden">
                            <div className="text-center mt-8">
                                <Typography className="text-4xl mt-20 font-medium text-icon-secondary-new">
                                    {item?.value}
                                </Typography>
                                <Typography className="text-lg mt-20 font-medium tracking-tight leading-none text-primary-new"
                                >
                                    {item?.title}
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
                ))}
            </motion.div>
        </div>
    )
}

export default AgentAnalytics