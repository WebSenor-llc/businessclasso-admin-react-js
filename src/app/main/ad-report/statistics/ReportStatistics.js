import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import { IconButton, Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";

const container = {
    show: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const motion_item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
};

function ReportStatistics({ data }) {
    return (
        <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 w-full min-w-0"
            variants={container}
            initial="hidden"
            animate="show"
        >
            {data?.map((item, index) => {
                return (
                    <motion.div variants={motion_item} key={index}>
                        <Paper className="flex flex-col flex-auto shadow rounded-2xl overflow-hidden">
                            <div className="flex items-center justify-between px-8 pt-12">
                                <Typography
                                    className="px-16 text-lg font-medium tracking-tight leading-6 truncate"
                                    color="text.secondary"
                                >
                                    {item?.title}
                                </Typography>
                                <IconButton aria-label="more" size="large">
                                    <FuseSvgIcon>heroicons-outline:dots-vertical</FuseSvgIcon>
                                </IconButton>
                            </div>
                            <div className="text-center mt-8">
                                <Typography className={`text-7xl sm:text-8xl font-bold tracking-tight leading-none`} style={{ color: item?.color }}>
                                    {item?.count}
                                </Typography>
                                <Typography className={`text-lg font-medium`} style={{ color: item?.color }}>
                                    {item?.title}
                                </Typography>
                            </div>
                            <Typography
                                className="flex items-baseline justify-center w-full mt-20 mb-24"
                                color="text.secondary"
                            >
                                <span className="truncate">
                                    Total {item?.title}
                                </span>:
                                <b className="px-8">{item?.count}</b>
                            </Typography>
                        </Paper>
                    </motion.div>
                )
            })}
        </motion.div>
    )
}

export default ReportStatistics