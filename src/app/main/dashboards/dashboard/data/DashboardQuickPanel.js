import FuseSvgIcon from "@fuse/core/FuseSvgIcon"
import { Input, Paper, Typography } from "@mui/material"
import React, { useState } from "react"
import { motion } from "framer-motion";
import { quick_panel_options } from "./quick-panel-options";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import { Link } from "react-router-dom";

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

function DashboardQuickPanel({ searchText, setSearchText }) {
    const [data, setData] = useState(quick_panel_options)

    const handleSearch = (e) => {
        const query = e.target.value;
        setSearchText(query);

        if (query) {
            const filtered = quick_panel_options?.filter(item => {
                return item?.title?.toUpperCase().includes(query?.toUpperCase())
            })
            setData(filtered)
        } else {
            setData(quick_panel_options)
        }
    }

    return (
        <React.Fragment>
            <div className='flex justify-center'>
                <Paper
                    component={motion.div}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
                    className="flex items-center w-full max-w-[50%] space-x-8 px-16 rounded-full border-1 shadow-0"
                >
                    <FuseSvgIcon color="disabled">heroicons-solid:search</FuseSvgIcon>

                    <Input
                        placeholder="Search"
                        className="flex flex-1"
                        disableUnderline
                        fullWidth
                        value={searchText}
                        onChange={handleSearch}
                        inputProps={{
                            "aria-label": "Search",
                        }}
                    />
                </Paper>
            </div>

            {data?.length > 0 ? (
                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 w-full min-w-0 p-24"
                    variants={container}
                    initial="hidden"
                    animate="show"
                >
                    {data?.map((item, index) => {
                        return (
                            <motion.div variants={animate} key={index}>
                                <Paper
                                    className="flex flex-col p-20 flex-auto shadow rounded-2xl overflow-hidden"
                                    component={Link}
                                    to={item?.path}
                                    style={{ textDecoration: 'none' }}
                                >
                                    <div className="text-center">
                                        <Typography
                                            className={`text-xl font-bold tracking-tight leading-none text-gray-700`}
                                        >
                                            {item?.title}
                                        </Typography>
                                    </div>
                                    <Typography
                                        className="flex items-baseline justify-center w-full mt-5"
                                        color="text.secondary"
                                    >
                                        <span className="truncate">
                                            Dashboard
                                        </span>
                                    </Typography>
                                </Paper>
                            </motion.div>
                        )
                    })}
                </motion.div>
            ) : (
                <div className='mt-10'>
                    <FuseNoDataFound title={"Data"} />
                </div>
            )}
        </React.Fragment>
    )
}

export default DashboardQuickPanel