import { Paper, Typography } from "@mui/material"
import React from "react"
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { dashboard_quick_panel_data } from "./dashboardQuickPanelData";

const container = { show: { transition: { staggerChildren: 0.1, }, }, };
const animate = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 }, };

function DashboardQuickPanel() {
    const navigate = useNavigate()

    return (
        <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 w-full min-w-0 p-24"
            variants={container}
            initial="hidden"
            animate="show"
        >
            {dashboard_quick_panel_data?.map((item, index) => {
                return (
                    <motion.div variants={animate} key={index}>
                        <Paper
                            className="flex flex-col p-20 flex-auto shadow-xl rounded-2xl overflow-hidden cursor-pointer"
                            onClick={() => navigate(item?.path)}
                            style={{ textDecoration: 'none' }}
                        >
                            <div className="my-0 mx-auto">
                                {item?.icon}
                            </div>
                            <div className="text-center mt-7">
                                <Typography
                                    className={`text-xl font-bold tracking-tight leading-none`}
                                >
                                    {item?.title}
                                </Typography>
                            </div>
                        </Paper>
                    </motion.div>
                )
            })}
        </motion.div>
    )
}

export default DashboardQuickPanel