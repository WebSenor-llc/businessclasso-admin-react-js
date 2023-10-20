import { motion } from 'framer-motion';
import React from 'react';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import FuseNoDataFound from '@fuse/core/FuseNoDataFound/FuseNoDataFound';
import {
  Card,
  CardActions,
  CardContent,
  Button,
  Input,
  Paper,
  Typography,
  Tooltip,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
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

function DashboardStatistics({
  dashboardData,
  filteredData,
  setDashboardData,
  setSearchText,
  searchText,
}) {
  const navigate=useNavigate();
  const handleSearch = (e) => {
    const query = e.target.value;
   
    setSearchText(query);
    if (query) {
      const filtered = filteredData?.filter((item) => {
        return item?.title?.toUpperCase().includes(query?.toUpperCase());
      });
      setDashboardData(filtered);
    } else {
      setDashboardData(filteredData);
    }
  };

  return (
    <>
      <div className="flex justify-center mt-10 md:mt-0">
        <Paper
          component={motion.div}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
          className="flex items-center w-full md:max-w-[50%] space-x-8 px-16 rounded-full border-1 shadow-0"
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
              'aria-label': 'Search',
            }}
          />
        </Paper>
      </div>

      {dashboardData?.length > 0 ? (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 w-full min-w-0 p-24"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {dashboardData?.map((item, index) => {
            return (
              <motion.div variants={animate} key={index} className="col-span-1">
                <Card className="cursor-pointer" sx={{ height: 130 }} onClick={()=>{
                  if(item.href!==""){
                    navigate(item.href)
                  }
                }}>
                  <CardContent className="flex justify-center items-center p-10 m-10 flex-col">
                    <Typography
                      className="text-5xl font-bold tracking-tight leading-none p-10 "
                      variant="body2"
                      style={{ color: generateRandomColor() }}
                    >
                      {item?.value}
                    </Typography>
                    <Tooltip title={item?.title} placement="top">
                      <Typography
                        className="text-md font-medium tracking-tight  flex-wrap mt-5 text-center"
                        color="text.secondary"
                      >
                        {item?.title}
                      </Typography>
                    </Tooltip>
                  </CardContent>
                </Card>
                {/* <Paper className="flex flex-col flex-auto shadow rounded-2xl overflow-hidden">
                  {/* <div className="flex items-center justify-between px-8 pt-12">
                    <Typography
                      className="px-16 text-lg font-medium tracking-tight leading-6 truncate"
                      color="text.secondary"
                    >
                      {item?.title}
                    </Typography>
                  </div> */}
                {/* <div className="text-center mt-8">
                    <Typography
                      className="text-7xl sm:text-8xl font-bold tracking-tight leading-none"
                      style={{ color: item?.color }}
                    >
                      {item?.count}
                    </Typography>
                  </div> */}
                {/* <Typography
                    className="flex items-baseline justify-center w-full mt-20 mb-24"
                    color="text.secondary"
                  >
                    <span className="truncate">{item?.title}</span>:
                    <b className="px-8">{item?.count}</b>
                  </Typography> */}
                {/* </Paper> */}
              </motion.div>
            );
          })}
        </motion.div>
      ) : (
        <div className="mt-10">
          <FuseNoDataFound title="Data" />
        </div>
      )}
    </>
  );
}

export default DashboardStatistics;
