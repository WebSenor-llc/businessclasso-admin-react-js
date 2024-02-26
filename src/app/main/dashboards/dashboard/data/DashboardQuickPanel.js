import { Paper, Typography } from "@mui/material"
import React from "react"
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { dashboard_quick_panel_data } from "./dashboardQuickPanelData";
import { useTranslation } from "react-i18next";

const container = { show: { transition: { staggerChildren: 0.1, }, }, };
const animate = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 }, };

function DashboardQuickPanel() {
    const { t } = useTranslation("dashboard")
    const navigate = useNavigate()

    return (
        <div className="p-24">
            <Typography variant="h5" className="mb-10">
                {t("QUICKLINKS")}
            </Typography>
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-32 w-full min-w-0 "
                variants={container}
                initial="hidden"
                animate="show"
            >
                {dashboard_quick_panel_data?.map((item, index) => {
                    return (
                        <motion.div variants={animate} key={index}>
                            <Paper
                                className={`flex flex-col p-20 justify-center flex-auto ${item.path !== "" && "hover:border"} min-h-144 hover-border  shadow-xl bg-primary-new rounded-2xl overflow-hidden cursor-pointer`}
                                onClick={() => navigate(item?.path)}
                                style={{ textDecoration: 'none' }}
                            >
                                <div className={`my-0 mx-auto ${index % 2 == 0 ? "text-primary-new" : "text-secondary-new"}  `}>
                                    {item?.icon}
                                </div>
                                <div className="text-center mt-7">
                                    <Typography
                                        className={`text-lg mt-10 font-600 tracking-tight  ${index % 2 !== 0 ? "text-primary-new" : "text-secondary-new"}`}
                                    >
                                        {t(item?.title)}
                                    </Typography>
                                </div>
                            </Paper>
                        </motion.div>
                    )
                })}
            </motion.div>
        </div>
    )
}

export default DashboardQuickPanel