import { Paper, Typography } from "@mui/material"
import React from "react"
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { accounting_quickpanel_options } from "./accounting-quick-panel-option";

const container = { show: { transition: { staggerChildren: 0.1, }, }, };
const animate = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 }, };

function AccountingQuickPanel({ t }) {
    const navigate = useNavigate()

    return (
        <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 w-full min-w-0 p-24 bg-white"
            variants={container}
            initial="hidden"
            animate="show"
        >
            {accounting_quickpanel_options?.map((item, index) => {
                return (
                    <motion.div variants={animate} key={index}>
                        <Paper
                            className="flex flex-col p-20 flex-auto shadow-xl bg-primary-new py-28 min-h-144 rounded-2xl overflow-hidden cursor-pointer"
                            onClick={() => navigate(item?.path)}
                            style={{ textDecoration: 'none' }}
                        >
                            <div className="my-0 mb-10 mx-auto text-gray-400">
                                {item?.icon}
                            </div>
                            <div className="text-center mt-7">
                                <Typography
                                    className={`text-xl font-600 text-primary-new tracking-tight `}
                                >
                                    {t(item?.title)}
                                </Typography>
                            </div>
                        </Paper>
                    </motion.div>
                )
            })}
        </motion.div>
    )
}

export default AccountingQuickPanel