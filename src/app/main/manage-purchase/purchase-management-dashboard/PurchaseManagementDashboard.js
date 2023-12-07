import FuseSvgIcon from "@fuse/core/FuseSvgIcon"
import { Input, Paper, Typography } from "@mui/material"
import { useState } from "react"
import { motion } from "framer-motion";
import FusePageSimple from '@fuse/core/FusePageSimple';
import { styled } from '@mui/material/styles';
import CommonListHeader from 'src/app/common/common-list-header/CommonListHeader';
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import { Link } from "react-router-dom";
import { purchase_manage_options } from "./purchase-manage-options";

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

function PurchaseManagementDashboard() {
    const [searchText, setSearchText] = useState('')
    const [data, setData] = useState(purchase_manage_options)

    const handleSearch = (e) => {
        const query = e.target.value;
        setSearchText(query);
        if (query) {
            const filtered = purchase_manage_options?.filter(item => {
                return item?.title?.toUpperCase().includes(query?.toUpperCase())
            })
            setData(filtered)
        } else {
            setData(purchase_manage_options)
        }
    }

    return (
        <Root
            header={<CommonListHeader title="Purchase Management" hideSearch />}
            content={
                <div className="w-full p-12 pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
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
                    )}
                </div>
            }
        />
    )
}

export default PurchaseManagementDashboard