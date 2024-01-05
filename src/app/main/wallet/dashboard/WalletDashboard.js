import { Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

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

function WalletDashboard({ analytics }) {
    const navigate = useNavigate()

    return (
        <div className="w-full p-12 pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 w-full min-w-0 p-24"
                variants={container}
                initial="hidden"
                animate="show"
            >
                {analytics?.length > 0 && analytics?.map((item, index) => {
                    return (
                        <motion.div
                            variants={animate}
                            initial="hidden"
                            animate="show"
                            className="px-4">
                            <Paper
                                key={index}
                                className="cursor-pointer flex flex-col flex-auto shadow rounded-2xl overflow-hidden">
                                <div className="text-center mt-8">
                                    <Typography className="text-xl mt-20 font-bold tracking-tight leading-none text-primary-new"
                                    >
                                        {item?.title}
                                    </Typography>
                                    <Typography className="text-4xl mt-20 font-medium text-icon-secondary-new">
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
        </div>
    )
}

export default WalletDashboard