import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Paper, Typography } from "@mui/material";
import { adv_dashboard_options } from "./adv_dashboard_options";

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

function AdQuickPanel() {
    return (
        adv_dashboard_options?.length > 0 ? (
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 w-full min-w-0 p-24"
                variants={container}
                initial="hidden"
                animate="show"
            >
                {adv_dashboard_options?.map((item, index) => {
                    return (
                        <motion.div variants={animate} key={index}>
                            <Paper
                                className="flex flex-col p-20 flex-auto shadow rounded-2xl overflow-hidden"
                                component={Link}
                                to={item?.path}
                                style={{ textDecoration: 'none' }}
                            >
                                <div className="my-0 mx-auto text-gray-700">
                                    {item?.icon}
                                </div>
                                <div className="text-center mt-7">
                                    <Typography
                                        className={`text-xl font-bold tracking-tight leading-none text-gray-700`}
                                    >
                                        {item?.title}
                                    </Typography>
                                </div>
                            </Paper>
                        </motion.div>
                    )
                })}
            </motion.div>
        ) : (
            <div className='mt-10'>
                <FuseNoDataFound title={"Data"} />
            </div>
        )
    )
}

export default AdQuickPanel